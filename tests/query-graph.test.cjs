const {test}=require('node:test');
const assert=require('node:assert/strict');
const {queryDocument}=require('../query.cjs');
const nodes=[{id:'root',parent:null,label:'Root'},{id:'people',parent:'root',label:'People'},
  ...Array.from({length:17},(_,i)=>({id:'p'+i,parent:'people',label:'Person '+i})),
  {id:'countries',parent:'root',label:'Countries'},{id:'europe',parent:'countries',label:'European'},
  {id:'region',parent:'europe',label:'Subregion'},{id:'italy',parent:'region',label:'Italy'},
  {id:'other',parent:'countries',label:'Elsewhere'}];
const snapshot={nodes,connectors:[...Array.from({length:5},(_,i)=>['italy','p'+i,'sekolah']),
  ...Array.from({length:17},(_,i)=>['p'+i,'other','sekolah']),['p5','italy','friend']]};
const relation=(negate=false)=>({endpointIds:['europe'],includeDescendants:true,negate,captions:['sekolah']});
async function execute(t,{relations=[relation()],hierarchy=[],target={category:'People',depth:2,groupRoots:['people']},complete=true,listed=[],snap=snapshot}={}) {
  const original=global.fetch;t.after(()=>{global.fetch=original;});let calls=0;const progress=[];
  global.fetch=async(_url,options)=>{
    const body=JSON.parse(options.body);let output;
    if(calls++===0){assert.equal(body.text.format.name,'query_steps');assert.ok(body.text.format.schema.properties.relationConditions.items.required.includes('negate'));
      output={intent:'select',reply:'',target,numericOnly:false,numericConditions:[],graphConditionsComplete:complete,
        relationConditions:relations,hierarchyConditions:hierarchy,steps:[{instruction:'Resolve matching nodes',inputs:[]}]};
    }else output={ids:listed,summary:'AI step output'};
    return{ok:true,json:async()=>({status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(output)}]}]})};
  };
  const result=await queryDocument('offline-test',snap,'','select matching people',false,event=>progress.push(event));
  return{result,calls,progress,ids:result.operations[0].ids};
}
test('negative European relationship selects all 12 people without a recorded match',async t=>{
  const {ids,calls,result,progress}=await execute(t,{relations:[relation(true)]});
  assert.deepEqual(ids,Array.from({length:12},(_,i)=>'p'+(i+5)));assert.equal(calls,1);
  assert.match(result.message,/no such relationship is recorded/);assert.ok(progress.some(event=>event.count===12));
});
test('positive European relationship selects five and respects captions and nested membership',async t=>{
  const {ids,calls}=await execute(t);assert.deepEqual(ids,['p0','p1','p2','p3','p4']);assert.equal(calls,1);
});
test('mixed positive and negative predicates are an intersection',async t=>{
  const {ids}=await execute(t,{relations:[{endpointIds:['other'],includeDescendants:false,negate:false,captions:['sekolah']},relation(true)]});assert.equal(ids.length,12);
});
test('negation excludes matches in either connector direction',async t=>{
  const {ids}=await execute(t,{relations:[relation(true)],snap:{...snapshot,connectors:snapshot.connectors.map(([a,b,c])=>[b,a,c])}});assert.equal(ids.length,12);
});
test('direct hierarchy scope corrects a container-depth mistake',async t=>{
  const {ids}=await execute(t,{relations:[],hierarchy:[{ancestorIds:['region'],direct:true}],target:{category:'Countries',depth:2,groupRoots:['countries']}});assert.deepEqual(ids,['italy']);
});
test('unsupported conditions retain the dependent AI step path',async t=>{
  const {ids,calls}=await execute(t,{relations:[],complete:false,listed:['p0','p2']});assert.deepEqual(ids,['p0','p2']);assert.equal(calls,2);
});
