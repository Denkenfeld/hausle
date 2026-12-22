const cors = {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Authorization, Content-Type'};
const json = (body,status=200) => Response.json(body,{status,headers:{...cors,'Cache-Control':'no-store'}});
export default {async fetch(req,env){
  if(new URL(req.url).pathname !== '/transcribe') return json({service:'raumbike-transcribe'});
  if(req.method === 'OPTIONS') return new Response(null,{status:204,headers:cors});
  if(req.method !== 'POST') return json({error:'POST erforderlich.'},405);
  if(!env.TEST_CODE || !env.AI) return json({error:'AI-Binding oder TEST_CODE fehlt.'},503);
  if(req.headers.get('Authorization') !== `Bearer ${env.TEST_CODE}`) return json({error:'Testcode falsch.'},401);
  const limit=2*1024*1024;
  if(Number(req.headers.get('Content-Length'))>limit) return json({error:'Aufnahme zu groß.'},413);
  const reader=req.body?.getReader();
  if(!reader) return json({error:'Keine Audiodaten.'},400);
  const chunks=[]; let size=0;
  try {
    for(;;){ const {value,done}=await reader.read(); if(done) break; size+=value.length;
      if(size>limit){ await reader.cancel(); return json({error:'Aufnahme zu groß.'},413); } chunks.push(value); }
    if(!size) return json({error:'Keine Audiodaten.'},400);
    const bytes=new Uint8Array(size); let off=0;
    for(const chunk of chunks){bytes.set(chunk,off);off+=chunk.length;}
    let binary=''; for(let i=0;i<size;i+=8192) binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
    const result=await env.AI.run('@cf/openai/whisper-large-v3-turbo',{audio:btoa(binary),language:'de',task:'transcribe'});
    return json({text:typeof result.text==='string'?result.text.trim():''});
  } catch(e){ return json({error:'Whisper konnte die Aufnahme nicht verarbeiten (Audioformat, Dienst oder Kontingent).'},502); }
}};
