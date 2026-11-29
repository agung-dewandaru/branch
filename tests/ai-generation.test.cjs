const {test}=require('node:test');
const assert=require('node:assert/strict');
const {generateTree,validateTree}=require('../ai.cjs');
const {responseFormat,maxNoteLength,treeResponseFormat}=require('../prompts.js');
const node=(fields={})=>({id:null,label:'Habibie timeline',type:'rich',tag:null,sources:[],mediaUrl:null,body:'A concise caption.',symbol:null,children:[],...fields});
test('the generation schema enforces note and label limits before output',()=>{
  const properties=responseFormat.json_schema.schema.$defs.node.properties;
  assert.equal(properties.body.maxLength,maxNoteLength);assert.equal(maxNoteLength,500);assert.equal(properties.label.maxLength,120);
});
test('oversized notes are rejected, rather than silently truncated',()=>{
  assert.throws(()=>validateTree({nodes:[node({body:'x'.repeat(3220)})]},60),/invalid note text/);
  const body='x'.repeat(500);assert.equal(validateTree({nodes:[node({body})]},60)[0].body,body);
});
test('Unicode note length follows the schema character limit',()=>{
  const body='🌳'.repeat(500);assert.equal(validateTree({nodes:[node({body})]},60)[0].body,body);
  assert.throws(()=>validateTree({nodes:[node({body:body+'🌳'})]},60),/invalid note text/);
});
test('the Habibie topic requests bounded rich notes in default Medium mode',async t=>{
  const original=global.fetch;t.after(()=>{global.fetch=original;});
  global.fetch=async(_url,options)=>{const request=JSON.parse(options.body);assert.equal(request.text.format.schema.$defs.node.properties.body.maxLength,500);
    assert.ok(request.input[0].content.includes('Split timelines'));assert.ok(request.input[1].content.includes('Pictures of Habibie over times'));
    assert.deepEqual(request.tools,[{type:'web_search'}]);return{ok:true,status:200,json:async()=>({status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify({nodes:[node({label:'Early life'}),node({label:'Presidency'})]})}]}]})};};
  const nodes=await generateTree('offline','Pictures of Habibie over times',60,undefined,'generator','medium');assert.equal(nodes.length,2);assert.ok(nodes.every(node=>node.type==='rich'&&node.parent===null));
});
test('In-depth media trees retain image nodes and their source URLs',async t=>{
  const original=global.fetch;t.after(()=>{global.fetch=original;});
  const image=node({label:'Habibie portrait',type:'image',body:null,mediaUrl:'https://photos.archive.org/habibie.jpg',sources:['https://photos.archive.org/archive']});
  global.fetch=async()=>({ok:true,status:200,json:async()=>({status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify({nodes:[node({children:[image]})]})}]}]})});
  const nodes=await generateTree('offline','Pictures of Habibie over times',60,undefined,'generator','in-depth');assert.equal(nodes[1].type,'image');assert.equal(nodes[1].parent,0);assert.equal(nodes[1].mediaUrl,image.sources[0]);assert.ok(nodes[1].sources.includes(image.sources[0]));
});

test('Shallow and Medium enforce their shape even for picture topics',()=>{
  const shallow=treeResponseFormat('shallow').schema.$defs.node.properties;
  assert.deepEqual(shallow.type.enum,['simple']);assert.equal(shallow.body.type,'null');assert.equal(shallow.mediaUrl.type,'null');assert.equal(shallow.children.maxItems,0);assert.equal(shallow.sources.maxItems,0);
  const medium=treeResponseFormat('medium').schema.$defs.node.properties;assert.deepEqual(medium.type.enum,['rich']);assert.equal(medium.children.maxItems,0);assert.equal(medium.mediaUrl.type,'null');
  assert.ok(treeResponseFormat('in-depth').schema.$defs.node.properties.type.enum.includes('image'));
});
test('wrapped Markdown source URLs remain usable for image resolution',async t=>{
  const original=global.fetch;t.after(()=>{global.fetch=original;});
  global.fetch=async()=>({ok:true,status:200,json:async()=>({status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify({nodes:[node({type:'image',body:null,mediaUrl:'https://photos.archive.org/file.jpg',sources:['([Archive](https://photos.archive.org/page))']})]})}]}]})});
  const nodes=await generateTree('offline','Pictures of Habibie over times',60,undefined,'generator','in-depth');assert.ok(nodes[0].sources.includes('https://photos.archive.org/page'));
});

test('unresolved image citations resolve to caption-specific sources, not all search results',async t=>{
  const original=global.fetch;t.after(()=>{global.fetch=original;});
  const portrait='https://commons.wikimedia.org/wiki/File:BJ_Habibie_1998.jpg';
  const family='https://commons.wikimedia.org/wiki/File:Habibie_family_portrait.jpg';
  const funeral='https://commons.wikimedia.org/wiki/File:Habibie_State_Funeral_2019.jpg';
  global.fetch=async()=>({ok:true,status:200,json:async()=>({status:'completed',output:[{type:'web_search_call',action:{sources:[portrait,family,funeral].map(url=>({url}))}},{type:'message',content:[{type:'output_text',text:JSON.stringify({nodes:[node({label:'Family Portrait (1998)',type:'image',body:null,mediaUrl:portrait,sources:['turn0search0']}),node({label:'State Funeral (2019)',type:'image',body:null,mediaUrl:portrait,sources:['turn0search0']})]})}]}]})});
  const nodes=await generateTree('offline','Habibie pictures over time',60,undefined,'generator','in-depth');assert.equal(nodes[0].mediaUrl,family);assert.deepEqual(nodes[0].sources,[family]);assert.equal(nodes[1].mediaUrl,funeral);assert.deepEqual(nodes[1].sources,[funeral]);
});
