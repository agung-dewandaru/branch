const {test}=require('node:test');
const assert=require('node:assert/strict');
const {runArithmetic}=require('../query-math.cjs');
const {queryDocument}=require('../query.cjs');
const snapshot={nodes:[{id:'root',parent:null,label:'Root'},{id:'people',parent:'root',label:'People'},
  ...['a','b','c','missing'].map(id=>({id,parent:'people',label:'Person '+id})),
  {id:'years',parent:'root',label:'Entry Year'},...['1990','2020'].map(id=>({id,parent:'years',label:id}))],
  connectors:[['a','2020','masuk'],['2020','b','masuk'],['c','1990','masuk'],['a','1990','other']]};
const args={entityGroupIds:['people'],entityDepth:2,valueSource:'relation',valueGroupIds:['years'],relationLabels:['masuk'],metric:'Bachelor entry year'};
test('maximum/minimum enumerate every entity, preserve ties, and report missing values',()=>{
  const maximum=runArithmetic('maximum',args,snapshot);assert.equal(maximum.value,2020);assert.deepEqual(maximum.matches.map(n=>n.id),['a','b']);assert.deepEqual(maximum.missingIds,['missing']);assert.equal(maximum.entityCount,4);
  assert.equal(runArithmetic('minimum',args,snapshot).value,1990);
});
test('average weights people rather than distinct years',()=>{
  const result=runArithmetic('average',args,snapshot);assert.equal(result.value,2010);assert.equal(result.sampleCount,3);assert.deepEqual(result.matches,[]);
});
test('numeric ancestors and signed decimal labels are supported',()=>{
  const data={nodes:[{id:'r',parent:null,label:'Root'},{id:'n',parent:'r',label:'Numbers'},{id:'v',parent:'n',label:'-3.5'},{id:'p',parent:'v',label:'Person'}],connectors:[]};
  const result=runArithmetic('minimum',{...args,entityGroupIds:['n'],entityDepth:3,valueSource:'ancestor',valueGroupIds:['n']},data);assert.equal(result.value,-3.5);
});
test('ambiguous and empty metrics return errors, rather than guessed values',()=>{
  const result=runArithmetic('maximum',args,{...snapshot,connectors:[...snapshot.connectors,['a','1990','masuk']]});assert.ok(result.error);assert.deepEqual(result.ambiguousIds,['a']);
  assert.ok(runArithmetic('average',{...args,relationLabels:['missing']},snapshot).error);
  assert.throws(()=>runArithmetic('eval',args,snapshot),/Unknown/);
});
for(const select of [false,true])test('Responses tool-call round trip '+(select?'selects every tied maximum':'answers with the calculated result'),async t=>{
  const original=global.fetch;t.after(()=>{global.fetch=original;});let calls=0;
  global.fetch=async(_url,options)=>{
    const body=JSON.parse(options.body);assert.equal(body.tools.length,3);let output;
    if(calls++===0){assert.equal(body.tool_choice,'required');output=[{type:'function_call',name:'maximum',call_id:'math1',arguments:JSON.stringify(args)}];}
    else{
      const result=JSON.parse(body.input.find(item=>item.type==='function_call_output').output);assert.equal(result.value,2020);assert.equal(result.sampleCount,3);
      output=[{type:'message',content:[{type:'output_text',text:JSON.stringify({intent:select?'select':'answer',reply:select?'':'Person a and Person b have latest entry year 2020 (a proxy for youngest).',target:{category:'People',depth:2,groupRoots:['people']},numericOnly:false,numericConditions:[],hierarchyConditions:[],relationConditions:[],graphConditionsComplete:false,steps:select?[{instruction:'Select maximum entities',inputs:[]}]:[]})}]}];
    }
    return{ok:true,json:async()=>({status:'completed',output})};
  };
  const result=await queryDocument('offline',snapshot,'',select?'select the youngest people':'who are the youngest people?');
  assert.equal(calls,2);assert.equal(result.calculations[0].value,2020);
  if(select)assert.deepEqual(result.operations[0].ids,['a','b']);else{assert.match(result.message,/2020/);assert.deepEqual(result.operations,[]);}
});
test('tool-call loops stop after the allowed limit',async t=>{
  const original=global.fetch;t.after(()=>{global.fetch=original;});global.fetch=async()=>({ok:true,json:async()=>({status:'completed',output:[{type:'function_call',name:'maximum',call_id:'loop',arguments:JSON.stringify(args)}]})});
  await assert.rejects(queryDocument('offline',snapshot,'','maximum entry year'),/too many tool calls/);
});
