const fs = require('node:fs/promises');
const path = require('node:path');
const { phases, classificationPrompt, phasePrompt, slidePrompt, branchSchema, classificationSchema } = require('./extraction-prompts');

function validateBranches(tree, budget) {
  const nodes = [];
  function visit(items, parent, depth) {
    if (!Array.isArray(items) || (items.length && depth > 4)) throw Error('The extracted tree has an invalid structure.');
    for (const item of items) {
      if (nodes.length >= budget || typeof item.label !== 'string' || !item.label.trim() || item.label.length > 120 ||
          typeof item.body !== 'string' || item.body.length > 500) throw Error('The extracted analysis exceeds the map limits. Free up space and try again.');
      const index = nodes.length;
      nodes.push({ label:item.label.trim(), body:item.body, parent });
      visit(item.children,index,depth+1);
    }
  }
  visit(tree.nodes,null,1);
  if (!nodes.length) throw Error('No content could be extracted from the document.');
  return nodes;
}

async function readPowerPointSlides(file) {
  const { promisify } = require('node:util');
  const execFile = promisify(require('node:child_process').execFile);
  const options = { maxBuffer: 10000000, timeout: 30000 };
  const { stdout } = await execFile('/usr/bin/unzip',['-Z1',file],options);
  let entries = stdout.split(/\r?\n/).filter(name => /^ppt\/slides\/slide\d+\.xml$/.test(name))
    .sort((a,b) => Number(a.match(/slide(\d+)/)[1])-Number(b.match(/slide(\d+)/)[1]));
  // Presentation relationships define the displayed order, which can differ from slide filenames.
  const presentation=(await execFile('/usr/bin/unzip',['-p',file,'ppt/presentation.xml'],options)).stdout;
  const relationships=(await execFile('/usr/bin/unzip',['-p',file,'ppt/_rels/presentation.xml.rels'],options)).stdout;
  const targets=new Map();
  for(const match of relationships.matchAll(/<Relationship\b([^>]*)\/?\>/g)) {
    const id=/\bId=["']([^"']+)["']/.exec(match[1])?.[1];
    const target=/\bTarget=["']([^"']+)["']/.exec(match[1])?.[1];
    if(id&&target) targets.set(id,target.startsWith('/')?target.slice(1):path.posix.normalize('ppt/'+target));
  }
  const ordered=[...presentation.matchAll(/<p:sldId\b[^>]*\br:id=["']([^"']+)["']/g)].map(match=>targets.get(match[1]));
  if(ordered.length) {
    if(ordered.some(entry=>!entries.includes(entry)) || new Set(ordered).size!==ordered.length) throw Error('The slide order in this PowerPoint file is invalid.');
    entries=ordered;
  }
  if (!entries.length) throw Error('The PowerPoint file contains no readable slides.');
  const decode = (value) => value.replace(/&#(x[0-9a-f]+|\d+);/gi, (_,code) =>
    String.fromCodePoint(code[0].toLowerCase()==='x'?parseInt(code.slice(1),16):Number(code)))
    .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
  const slides=[];
  let size=0;
  for (const entry of entries) {
    const xml=(await execFile('/usr/bin/unzip',['-p',file,entry],options)).stdout;
    const lines=[...xml.matchAll(/<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>/g)].map(match=>decode(match[1]));
    const text=lines.join('\n')||'[No readable text on this slide]';
    size+=text.length;
    if(size>1000000) throw Error('This deck is too large to analyze in one run. Split it into smaller decks.');
    slides.push({slide:slides.length+1,text});
  }
  return slides;
}

async function extractDocument({ key, file, name, directory, budget, progress = () => {} }) {
  if (!Number.isInteger(budget) || budget < 1 || budget > 499) throw Error('The map has no room for an extracted document.');
  const info = await fs.stat(file);
  if (info.size >= 49000000) throw Error('Extraction supports files smaller than 49 MB.');
  const run = await fs.mkdtemp(path.join(directory, 'analysis-'));
  let fileId;
  let slideText;
  const manifest = { name, status:'processing', started:new Date().toISOString(), phases:[] };
  const saveManifest = () => fs.writeFile(path.join(run,'manifest.json'),JSON.stringify(manifest,null,2));
  await saveManifest();
  const headers = { Authorization:'Bearer '+key };
  async function request(prompt, schema, stage) {
    progress(stage);
    const response = await fetch('https://api.openai.com/v1/responses', {
      method:'POST', headers:{...headers,'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'gpt-4.1-mini', store:false,
        input:[{role:'user',content:[
          ...(slideText ? [{type:'input_text',text:'PowerPoint slides in exact order:\n'+JSON.stringify(slideText)}] : [{type:'input_file',file_id:fileId}]),
          {type:'input_text',text:prompt}
        ]}],
        text:{format:{type:'json_schema',name:'document_analysis',strict:true,schema}},
        max_output_tokens:20000
      }), signal:AbortSignal.timeout(180000)
    });
    if (!response.ok) throw Error(response.status===401 ? 'Update the API key in Settings.' :
      response.status===429 ? 'OpenAI reported a quota or rate limit.' : 'Document analysis failed (HTTP '+response.status+').');
    const result = await response.json();
    const content = (result.output??[]).filter(item=>item.type==='message').flatMap(item=>item.content??[]);
    if (result.status!=='completed' || content.some(item=>item.type==='refusal')) throw Error('Document analysis was incomplete. Try a smaller document.');
    const text=content.filter(item=>item.type==='output_text').map(item=>item.text).join('');
    return JSON.parse(text);
  }
  try {
    if (path.extname(file).toLowerCase()==='.pptx') {
      progress('Reading PowerPoint slides…');
      slideText=await readPowerPointSlides(file);
    } else {
    progress('Uploading document for extraction…');
    const form=new FormData();
    form.append('purpose','user_data');
    form.append('file',new Blob([await fs.readFile(file)]),name);
    const upload=await fetch('https://api.openai.com/v1/files',{method:'POST',headers,body:form,signal:AbortSignal.timeout(120000)});
    if (!upload.ok) throw Error('Could not upload the document for analysis (HTTP '+upload.status+').');
    fileId=(await upload.json()).id;
    if (!fileId) throw Error('Document upload did not return a file ID.');
    }
    const classification=await request(classificationPrompt,classificationSchema,'Identifying slide deck or scientific document…');
    if (slideText) {
      classification.kind='slides';
      classification.count=slideText.length;
    }
    if (!['scientific','slides'].includes(classification.kind)) throw Error('This document is not recognized as a slide deck or scientific paper. Turn off extraction to import it as a file.');
    if (!Number.isInteger(classification.count) || classification.count<1) throw Error('Could not determine the document page count.');
    await fs.writeFile(path.join(run,'classification.json'),JSON.stringify(classification,null,2));
    manifest.classification=classification;
    const tree={nodes:[]};
    if (classification.kind==='scientific') {
      if (budget<12) throw Error('Scientific extraction needs room for at least 12 nodes.');
      const perPhase=Math.floor((budget-6)/6);
      for (let i=0;i<phases.length;i++) {
        const phase=await request(phasePrompt(i,perPhase,tree.nodes),branchSchema,'Analyzing '+(i+1)+'/6 · '+phases[i][0]+'…');
        validateBranches(phase,perPhase);
        await fs.writeFile(path.join(run,'phase-'+(i+1)+'.json'),JSON.stringify(phase,null,2));
        tree.nodes.push({label:phases[i][0],body:'',children:phase.nodes});
        manifest.phases.push(phases[i][0]);
        await saveManifest();
      }
    } else {
      if (classification.count>budget) throw Error('There is not enough space for one node per slide. Free up nodes or split the deck.');
      const slides=await request(slidePrompt(budget,classification.count),branchSchema,'Summarizing each slide…');
      validateBranches(slides,budget);
      if (slides.nodes.length!==classification.count) throw Error('The analysis did not cover every slide. Try a smaller deck.');
      tree.nodes=slides.nodes;
      await fs.writeFile(path.join(run,'slides.json'),JSON.stringify(slides,null,2));
    }
    // Six phase roots add one level above their children.
    const flattened=[];
    function flatten(items,parent,depth) {
      if (items.length && depth>5) throw Error('The analysis exceeds five levels.');
      for (const item of items) {
        if (flattened.length>=budget) throw Error('The analysis exceeds available map space.');
        const index=flattened.length;
        flattened.push({label:item.label,body:item.body,parent});
        flatten(item.children,index,depth+1);
      }
    }
    flatten(tree.nodes,null,1);
    await fs.writeFile(path.join(run,'tree.json'),JSON.stringify(tree,null,2));
    const ids=flattened.map(()=>require('node:crypto').randomUUID());
    const rootId=require('node:crypto').randomUUID();
    await fs.writeFile(path.join(run,'analysis.branch'),JSON.stringify({
      version:1,layout:'right',nodes:[{id:rootId,parent:null,label:name.slice(0,120),dx:0,dy:0},
        ...flattened.map((item,i)=>({id:ids[i],parent:item.parent===null?rootId:ids[item.parent],
          label:item.label,dx:0,dy:0,type:item.body?'rich':'simple',
          ...(item.body?{rich:item.body.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}:{})
        }))]
    },null,2));
    manifest.status='complete';
    await saveManifest();
    return {nodes:flattened,kind:classification.kind,analysis:path.basename(run)};
  } catch(error) {
    manifest.status='failed';manifest.error=error.message;
    await saveManifest();
    throw error;
  } finally {
    if (fileId) {
      try {
        await fetch('https://api.openai.com/v1/files/'+encodeURIComponent(fileId),{method:'DELETE',headers,signal:AbortSignal.timeout(10000)});
      } catch {}
    }
  }
}
module.exports={extractDocument,validateBranches};
