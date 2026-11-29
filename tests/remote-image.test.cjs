const {test}=require('node:test');const assert=require('node:assert/strict');
const {isPublicAddress,readRemote,extractImages,fetchImage}=require('../remote-image.cjs');
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jL1kAAAAASUVORK5CYII=','base64');
test('public IPv4 and IPv6 work while private and special-use addresses stay blocked',()=>{
  for(const address of ['8.8.8.8','1.1.1.1','2606:4700:4700::1111','2001:4860:4860::8888'])assert.equal(isPublicAddress(address),true,address);
  for(const address of ['127.0.0.1','10.0.0.1','192.168.0.1','169.254.169.254','100.64.0.1','0.0.0.0','198.18.0.1','192.0.2.1','::1','::','fc00::1','fe80::1','2001:db8::1','::ffff:127.0.0.1','2002:7f00:1::'])assert.equal(isPublicAddress(address),false,address);
});
test('validated addresses are pinned and a public dual-stack host is accepted',async()=>{
  const result=await readRemote('https://images.archive.org/photo.jpg',{lookup:async()=>[{address:'2001:4860:4860::8888',family:6},{address:'8.8.8.8',family:4}],transport:async(url,address)=>{assert.equal(address.address,'8.8.8.8');return{status:200,headers:{'content-type':'image/png'},bytes:png};}});assert.equal(result.type,'image/png');
});
test('IPv6-only hosts are accepted; private redirects are stopped before connection',async()=>{
  await readRemote('https://images.archive.org/photo.jpg',{lookup:async()=>[{address:'2001:4860:4860::8888',family:6}],transport:async(_url,address)=>{assert.equal(address.family,6);return{status:200,headers:{},bytes:png};}});
  let calls=0;await assert.rejects(readRemote('https://images.archive.org/photo.jpg',{lookup:async host=>[{address:host==='127.0.0.1'?'127.0.0.1':'8.8.8.8',family:4}],transport:async()=>{calls++;return{status:302,headers:{location:'https://127.0.0.1/private'},bytes:Buffer.alloc(0)};}}),/public addresses/);assert.equal(calls,1);
});
test('mixed public/private DNS answers and HTTP downgrades are rejected',async()=>{
  await assert.rejects(readRemote('https://images.archive.org/photo.jpg',{lookup:async()=>[{address:'8.8.8.8',family:4},{address:'10.0.0.1',family:4}],transport:async()=>{throw Error('Must not connect');}}),/public addresses/);
  await assert.rejects(readRemote('http://images.archive.org/photo.jpg'),/HTTPS/);
});
test('source-page image discovery handles attribute order and HTML entities',()=>{
  assert.deepEqual(extractImages(`<meta content="/image.jpg?a=1&amp;b=2" property="og:image"><meta name='twitter:image' content='https://photos.archive.org/two.jpg'>`,'https://photos.archive.org/page'),['https://photos.archive.org/image.jpg?a=1&b=2','https://photos.archive.org/two.jpg']);
});
test('a placeholder media URL falls back to a real source page and its image',async()=>{
  const calls=[];const result=await fetchImage('https://example.com/fake.jpg',['https://photos.archive.org/page'],{read:async url=>{calls.push(url);if(url.endsWith('/page'))return{bytes:Buffer.from('<meta property="og:image" content="/real.png">'),type:'text/html',url};return{bytes:png,type:'image/png',url};}});
  assert.equal(result.type,'image/png');assert.deepEqual(calls,['https://photos.archive.org/page','https://photos.archive.org/real.png']);
});
