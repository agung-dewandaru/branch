const arithmeticNames = ['maximum', 'minimum', 'average'];
const arithmeticParameters = {
  type:'object',properties:{
    entityGroupIds:{type:'array',items:{type:'string'}},
    entityDepth:{type:'integer'},
    valueSource:{type:'string',enum:['self','ancestor','relation']},
    valueGroupIds:{type:'array',items:{type:'string'}},
    relationLabels:{type:'array',items:{type:'string'}},
    metric:{type:'string'}
  },required:['entityGroupIds','entityDepth','valueSource','valueGroupIds','relationLabels','metric'],additionalProperties:false
};
const arithmeticTools=arithmeticNames.map(name=>({
  type:'function',name,strict:true,
  description:`Calculate the ${name} of numeric node values read from the current graph. Enumerates every entity in the requested category locally; do not supply a hand-picked list of numbers. Values come from each entity's label, numeric ancestors, or numeric connected nodes. Max/min return every tied entity; average weights each entity once. Reports missing or ambiguous values.`,
  parameters:arithmeticParameters
}));
const arithmeticPrompt = ' For numeric extrema or averages you MUST call the maximum, minimum, or average tool; never estimate or compute these mentally. Resolve the requested entities and numeric evidence from the current graph. entityGroupIds and entityDepth describe the entire requested category; the tool enumerates all members. valueSource self reads numeric entity labels, ancestor reads numeric ancestors, relation follows the specified relationLabels to numeric nodes under valueGroupIds. For bachelor entry years attached by masuk, choose relation, relationLabels [masuk], valueGroupIds [Bachelor Entry Year ID], and entityGroupIds [People ID] at its actual depth. If years instead contain the people, choose ancestor. Tools parse only numeric node labels, not arbitrary prose. For actual age, youngest uses minimum age; for birth year, youngest uses maximum birth year. If no age or birth data exists but bachelor entry years do, use maximum bachelor entry year as an explicitly stated proxy for youngest, and minimum for oldest. Do not claim this proves actual age. For average bachelor entry year, average per person, not per distinct year/cohort. Do not guess missing data. If a person has multiple distinct candidate values, ask which metric to use. Describe the metric, result, all tied winners, and any missing data based on tool output. If a query also requires filtering to a subset that the tool cannot express, ask for clarification rather than computing the wrong population. Questions using these tools remain intent answer and do not edit/select unless explicitly requested. For a select maximum/minimum request, use tool result entity IDs; for average, give an answer rather than selecting arbitrary people.';
function runArithmetic(name,args,snapshot) {
  if(!arithmeticNames.includes(name))throw Error('Unknown arithmetic tool.');
  const byId=new Map(snapshot.nodes.map(node=>[node.id,node]));
  if(!args||!Array.isArray(args.entityGroupIds)||!args.entityGroupIds.length||args.entityGroupIds.some(id=>!byId.has(id))||
    !Number.isInteger(args.entityDepth)||args.entityDepth<0||!['self','ancestor','relation'].includes(args.valueSource)||
    !Array.isArray(args.valueGroupIds)||args.valueGroupIds.some(id=>!byId.has(id))||!Array.isArray(args.relationLabels)||
    args.relationLabels.some(label=>typeof label!=='string'||label.length>120)||typeof args.metric!=='string'||args.metric.length>200)throw Error('Invalid arithmetic graph scope.');
  function ancestors(id) {
    const chain=[];let item=byId.get(id);
    while(item){if(chain.includes(item.id))throw Error('The document has a hierarchy loop.');chain.push(item.id);item=byId.get(item.parent);}
    return chain;
  }
  const inGroups=(id,groups)=>!groups.length||ancestors(id).some(ancestor=>groups.includes(ancestor));
  const entities=snapshot.nodes.filter(node=>ancestors(node.id).length-1===args.entityDepth&&inGroups(node.id,args.entityGroupIds));
  const missingIds=[],ambiguousIds=[],observations=[];
  for(const entity of entities) {
    let ids;
    if(args.valueSource==='self')ids=[entity.id];
    else if(args.valueSource==='ancestor')ids=ancestors(entity.id).slice(1);
    else ids=(snapshot.connectors??[]).filter(([a,b,label])=>(a===entity.id||b===entity.id)&&
      (!args.relationLabels.length||args.relationLabels.some(expected=>expected.trim().toLocaleLowerCase()===(label??'').trim().toLocaleLowerCase())))
      .map(([a,b])=>a===entity.id?b:a);
    const values=[...new Set(ids)].filter(id=>byId.has(id)&&inGroups(id,args.valueGroupIds))
      .map(id=>({id,text:byId.get(id).label.trim()})).filter(item=>/^[+-]?\d+(?:\.\d+)?$/.test(item.text))
      .map(item=>({id:item.id,value:Number(item.text)})).filter(item=>Number.isFinite(item.value));
    if(!values.length){missingIds.push(entity.id);continue;}
    if(new Set(values.map(item=>item.value)).size>1){ambiguousIds.push(entity.id);continue;}
    observations.push({id:entity.id,label:entity.label,value:values[0].value,evidenceIds:values.map(item=>item.id)});
  }
  if(ambiguousIds.length)return{error:'Multiple distinct numeric values exist for some entities. Clarify which value to use.',ambiguousIds,metric:args.metric};
  if(!observations.length)return{error:'No numeric values found for this category and metric.',missingIds,metric:args.metric};
  const values=observations.map(item=>item.value);
  const value=name==='maximum'?Math.max(...values):name==='minimum'?Math.min(...values):values.reduce((sum,item)=>sum+item/values.length,0);
  if(!Number.isFinite(value))throw Error('The arithmetic result is outside the supported numeric range.');
  return{operation:name,metric:args.metric,value,entityCount:entities.length,sampleCount:observations.length,missingIds,
    matches:name==='average'?[]:observations.filter(item=>item.value===value),observations};
}
module.exports={arithmeticTools,arithmeticPrompt,runArithmetic};
