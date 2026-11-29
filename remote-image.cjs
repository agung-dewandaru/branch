const { selectImageSources, rankImageCandidates, isImageURL } = require('./media-selection.cjs');
const https=require('node:https');
const {lookup}=require('node:dns/promises');
const {isIP,BlockList}=require('node:net');
const publicV6=new BlockList();publicV6.addSubnet('2000::',3,'ipv6');
const blocked=new BlockList();
for(const [ip,bits] of [['0.0.0.0',8],['10.0.0.0',8],['100.64.0.0',10],['127.0.0.0',8],['169.254.0.0',16],['172.16.0.0',12],['192.0.0.0',24],['192.0.2.0',24],['192.88.99.0',24],['192.168.0.0',16],['198.18.0.0',15],['198.51.100.0',24],['203.0.113.0',24],['224.0.0.0',3]])blocked.addSubnet(ip,bits,'ipv4');
for(const [ip,bits] of [['2001::',23],['2001:db8::',32],['2002::',16],['3fff::',20]])blocked.addSubnet(ip,bits,'ipv6');
function isPublicAddress(address) {
  const family=isIP(address);
  return family===4?!blocked.check(address,'ipv4'):family===6&&publicV6.check(address,'ipv6')&&!blocked.check(address,'ipv6');
}
function checkedURL(value) {
  const url=new URL(value);
  if(url.protocol!=='https:'||url.username||url.password)throw Error('Use a public HTTPS image or source URL.');
  if(/(^|\.)(example\.(com|org|net)|invalid|test|localhost)$/.test(url.hostname))throw Error('The image URL is a placeholder, not a source image.');
  return url;
}
function transport(url,address,signal) {
  return new Promise((resolve,reject)=>{
    const req=https.request(url,{signal,family:address.family,autoSelectFamily:false,
      lookup:(_host,_options,callback)=>callback(null,address.address,address.family),
      headers:{'User-Agent':'Branch3/1.0 (desktop image import)','Accept':'image/*,text/html;q=0.9,*/*;q=0.1'}},response=>{
      const result={status:response.statusCode,headers:response.headers};
      if(response.statusCode<200||response.statusCode>=300){response.destroy();resolve({...result,bytes:Buffer.alloc(0)});return;}
      const chunks=[];let size=0;
      response.on('data',chunk=>{size+=chunk.length;if(size>10000000){response.destroy(Error('The source image exceeds 10 MB.'));return;}chunks.push(chunk);});
      response.once('end',()=>resolve({...result,bytes:Buffer.concat(chunks)}));response.once('error',reject);
    });req.once('error',reject);req.end();
  });
}
async function readRemote(value,options={}) {
  let url=checkedURL(value);
  for(let redirect=0;redirect<5;redirect++) {
    options.signal?.throwIfAborted();
    const host=url.hostname.replace(/^\[|\]$/g,'');
    const addresses=await (options.lookup??lookup)(host,{all:true});
    if(!addresses.length||addresses.some(item=>!isPublicAddress(item.address)))throw Error('Image URL must resolve only to public addresses.');
    let response,lastError;
    for(const item of addresses.sort((a,b)=>a.family-b.family)) {
      try {response=await (options.transport??transport)(url,{address:item.address,family:isIP(item.address)},options.signal);break;}
      catch(error){lastError=error;options.signal?.throwIfAborted();}
    }
    if(!response)throw lastError;
    if([301,302,303,307,308].includes(response.status)) {
      if(!response.headers.location)throw Error('The image redirect has no destination.');
      url=checkedURL(new URL(response.headers.location,url));continue;
    }
    if(response.status<200||response.status>=300)throw Error('The image source returned HTTP '+response.status+'.');
    return{...response,url:url.href,type:(response.headers['content-type']??'').split(';')[0].trim().toLowerCase()};
  }
  throw Error('Too many image redirects.');
}
function decodeHTML(value) {
  return value.replace(/&amp;/gi,'&').replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'")
    .replace(/&#(x[0-9a-f]+|\d+);/gi,(_all,n)=>{const code=n[0].toLowerCase()==='x'?parseInt(n.slice(1),16):Number(n);return code>0&&code<=0x10ffff?String.fromCodePoint(code):'';});
}
function extractImages(html,base) {
  const images=[];
  for(const tag of html.match(/<(?:meta|link)\b[^>]*>/gi)??[]) {
    const attrs={};for(const match of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g))attrs[match[1].toLowerCase()]=decodeHTML(match[2]??match[3]??match[4]);
    const key=(attrs.property??attrs.name??'').toLowerCase();
    const value=['og:image','og:image:url','twitter:image','twitter:image:src'].includes(key)?attrs.content:attrs.rel?.toLowerCase()==='image_src'?attrs.href:null;
    if(value){try{images.push(checkedURL(new URL(value,base)).href);}catch{}}
  }
  return [...new Set(images)].slice(0,4);
}
function captionImages(html,base,hint,allowPreview=false) {
  if(!hint||/\/wiki\/File(?::|%3a)/i.test(new URL(base).pathname))return extractImages(html,base);
  const candidates=[];
  for(const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const attrs={};for(const item of match[0].matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g))attrs[item[1].toLowerCase()]=decodeHTML(item[2]??item[3]??item[4]);
    const src=attrs['data-src']??attrs['data-original']??attrs['data-lazy-src']??attrs.src;
    if(!src||/logo|spacer|avatar|icon|banner|\.svg(?:\?|$)/i.test(src))continue;
    try {
      const url=checkedURL(new URL(src,base)).href;
      const tail=html.slice(match.index+match[0].length,match.index+match[0].length+2000);
      const caption=/^\s*(?:<\/[^>]+>\s*)?<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i.exec(tail)?.[1]??'';
      candidates.push({url,description:[attrs.alt,attrs.title,decodeHTML(caption.replace(/<[^>]+>/g,' '))].filter(Boolean).join(' ')});
    }catch{}
    if(candidates.length>=100)break;
  }
  const ranked=rankImageCandidates(candidates,hint);
  if(ranked.length)return [...new Set(ranked.map(item=>item.url))].slice(0,4);
  if(candidates.length>1&&!allowPreview)return[];
  return extractImages(html,base);
}
function imageType(bytes) {
  if(bytes.length>=8&&bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return'image/png';
  if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return'image/jpeg';
  if(/^GIF8[79]a/.test(bytes.subarray(0,6).toString()))return'image/gif';
  if(bytes.subarray(0,4).toString()==='RIFF'&&bytes.subarray(8,12).toString()==='WEBP')return'image/webp';
  if(bytes.subarray(0,2).toString()==='BM')return'image/bmp';
  return null;
}
async function fetchImage(value,sources=[],options={}) {
  if(typeof value!=='string'||!Array.isArray(sources)||sources.length>10)throw Error('Invalid image sources.');
  const signal=options.signal??AbortSignal.timeout(25000);
  const read=options.read??(url=>readRemote(url,{...options,signal}));
  let lastError;
  for(const candidate of selectImageSources(value,sources,options.label??'').slice(0,5)) {
    try {
      checkedURL(candidate);const response=await read(candidate);
      const type=imageType(response.bytes);if(type)return{bytes:response.bytes,type,url:response.url??candidate,source:candidate};
      if(['text/html','application/xhtml+xml'].includes(response.type)) {
        const images=captionImages(response.bytes.toString('utf8'),response.url??candidate,options.label??'',!isImageURL(candidate));
        for(const image of images){try{const remote=await read(image);const type=imageType(remote.bytes);if(type)return{bytes:remote.bytes,type,url:remote.url??image,source:candidate};}catch(error){lastError=error;}}
      }
      lastError??=Error('The image source did not provide a supported image.');
    }catch(error){lastError=error;}
    if(signal.aborted)break;
  }
  throw Error('Could not load this image from its sources. '+(lastError?.message??''));
}
module.exports={fetchImage,readRemote,isPublicAddress,extractImages,captionImages,imageType};
