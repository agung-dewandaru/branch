function validSource(value) {
  try {const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password&&!/(^|\.)(example\.(com|org|net)|invalid|test|localhost)$/.test(url.hostname);}catch{return false;}
}
function words(value) {
  try{value=decodeURIComponent(value);}catch{}
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/\d{2,5}x\d{2,5}/g,'').replace(/presidency|presidential/g,'president').replace(/soeharto/g,'suharto')
    .split(/[^a-z0-9]+/).filter(word=>word.length>1&&!new Set(['the','and','with','from','for','of','in','at','by','file','wiki','jpg','jpeg','png','webp','html','bj']).has(word));
}
function rankImageCandidates(candidates,hint) {
  if(!candidates.length||!hint.trim())return[];
  const tokens=candidates.map(item=>new Set(words(new URL(item.url).pathname+' '+(item.description??''))));
  const keys=[...new Set(words(hint))].filter(word=>candidates.length<2||tokens.filter(set=>set.has(word)).length/candidates.length<0.8);
  const ranked=candidates.map((item,index)=>{
    const set=tokens[index];let score=keys.reduce((sum,word)=>sum+(set.has(word)?/^\d{4}$/.test(word)?2:4:0),0);
    const years=keys.filter(word=>/^(?:18|19|20)\d{2}$/.test(word));
    const candidateYears=[...set].filter(word=>/^(?:18|19|20)\d{2}$/.test(word));
    if(years.length&&candidateYears.length&&!candidateYears.some(year=>years.includes(year)))score-=100;
    if(!keys.includes('funeral')&&set.has('funeral'))score-=12;
    if(!keys.includes('vice')&&set.has('vice')&&keys.includes('president'))score-=6;
    return{...item,score};
  });
  const best=Math.max(...ranked.map(item=>item.score));
  return best>0?ranked.filter(item=>item.score===best):[];
}
function isImageURL(value) {
  try{if(/\/wiki\/(?:File|Category)(?::|%3a)/i.test(new URL(value).pathname))return false;return /\.(?:jpe?g|png|webp|gif|bmp|avif)(?:$|\/)/i.test(new URL(value).pathname);}catch{return false;}
}
function selectImageSources(primary,sources=[],hint='') {
  const candidates=[...new Set([primary,...sources])].filter(validSource);
  const pages=candidates.filter(url=>!isImageURL(url));
  // A node's single explicit article is better evidence than a recycled direct URL.
  if(pages.length===1&&sources.includes(pages[0]))return pages;
  if(candidates.length<2||!hint.trim())return candidates.length===1?candidates:validSource(primary)?[primary]:[];
  const ranked=rankImageCandidates(candidates.map(url=>({url})),hint);
  if(ranked.length)return ranked.map(item=>item.url);
  // No evidence links another source to the requested photo: don't substitute it.
  return validSource(primary)?[primary]:[];
}
module.exports={selectImageSources,rankImageCandidates,isImageURL};
