const {test}=require('node:test');const assert=require('node:assert/strict');
const {selectImageSources}=require('../media-selection.cjs');const {fetchImage,captionImages}=require('../remote-image.cjs');
const base='https://commons.wikimedia.org/wiki/File:';
const portrait=base+'BJ_Habibie_1998.jpg',family=base+'Habibie_family_portrait.jpg',vice=base+'B_J_Habibie_Vice_President.jpg',funeral=base+'Habibie_State_Funeral_2019.jpg';
test('a shared citation list resolves each caption to its own source',()=>{
  const all=[portrait,family,vice,funeral];
  assert.deepEqual(selectImageSources(portrait,all,'Family Portrait (1998)'),[family]);
  assert.deepEqual(selectImageSources(portrait,all,'Vice Presidency (1998)'),[vice]);
  assert.deepEqual(selectImageSources(portrait,all,'State Funeral (2019)'),[funeral]);
});
test('unavailable matching photo never falls back to an unrelated working first image',async()=>{
  const calls=[];await assert.rejects(fetchImage(portrait,[portrait,family,funeral],{label:'Family Portrait',read:async url=>{calls.push(url);throw Error('HTTP 404');}}),/Could not load/);assert.deepEqual(calls,[family]);
});
test('gallery resolution matches alt text and captions instead of always using og:image',()=>{
  const html='<meta property="og:image" content="/official.jpg"><figure><img src="/official.jpg" alt="Habibie official portrait"></figure><figure><img src="/family.jpg" alt="Habibie family portrait"><figcaption>Family in 1998</figcaption></figure>';
  assert.deepEqual(captionImages(html,'https://photos.archive.org/gallery','Family Portrait (1998)'),['https://photos.archive.org/family.jpg']);
});
test('ambiguous multi-image galleries do not silently return the first photo',()=>{
  const html='<meta property="og:image" content="/first.jpg"><img src="/first.jpg" alt="Habibie"><img src="/second.jpg" alt="Habibie">';
  assert.deepEqual(captionImages(html,'https://photos.archive.org/gallery','State Funeral (2019)'),[]);
});

test('an explicit conflicting year cannot win because it shares President',()=>{
  const official=base+'Habibie_President_official_portrait.jpg';
  assert.deepEqual(selectImageSources(funeral,[funeral,official,vice],'Presidency (1998-1999)'),[official]);
});

test('distinct per-node article pages override a recycled direct photo URL',()=>{
  const reused='https://cdn.idntimes.com/young-habibie.jpg';
  for(const page of ['https://news.detik.com/personal-moments','https://antaranews.com/professional-achievements','https://liputan6.com/final-moments'])assert.deepEqual(selectImageSources(reused,[reused,page],'Personal Moments'),[page]);
});
test('a node-specific article is loaded before the recycled direct image',async()=>{
  const calls=[];const page='https://news.detik.com/foto-news/senyum-khas-habibie';
  const old='https://cdn.idntimes.com/young-habibie.jpg';
  const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jL1kAAAAASUVORK5CYII=','base64');
  const result=await fetchImage(old,[old,page],{label:'Personal Moments',read:async url=>{
    calls.push(url);if(url===old)throw Error('Recycled image must not be requested');
    if(url===page)return{url,type:'text/html',bytes:Buffer.from('<meta property="og:image" content="/personal.jpg"><img src="/other1.jpg" alt="Habibie"><img src="/other2.jpg" alt="Habibie">')};
    return{url,type:'image/png',bytes:png};
  }});
  assert.equal(result.source,page);assert.equal(result.url,'https://news.detik.com/personal.jpg');assert.deepEqual(calls,[page,'https://news.detik.com/personal.jpg']);
});
