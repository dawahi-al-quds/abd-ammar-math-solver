// Cloudflare Worker: keeps the API key on the server.
// Secrets: ANTHROPIC_API_KEY , CLASS_CODE
const cors={"access-control-allow-origin":"*","access-control-allow-headers":"content-type,x-class-code","access-control-allow-methods":"POST,OPTIONS"};
export default{async fetch(req,env){
  if(req.method==="OPTIONS")return new Response(null,{headers:cors});
  if(req.method!=="POST"||!env.CLASS_CODE||req.headers.get("x-class-code")!==env.CLASS_CODE)
    return new Response("forbidden",{status:403,headers:cors});
  let b;try{b=await req.json()}catch{return new Response("bad request",{status:400,headers:cors})}
  const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",
    headers:{"content-type":"application/json","x-api-key":env.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01"},
    body:JSON.stringify({model:"claude-sonnet-5-6",max_tokens:16000,messages:b.messages})});
  return new Response(r.body,{status:r.status,headers:{...cors,"content-type":"application/json"}});
}};
