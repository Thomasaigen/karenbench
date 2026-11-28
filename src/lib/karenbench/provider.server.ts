type Message={role:'system'|'user'|'assistant';content:string};
const modelEnv:Record<string,string>={'openai/gpt-6-astra':'AI_MODEL_OPENAI','anthropic/claude-sonnet-5':'AI_MODEL_ANTHROPIC','google/gemini-4-carbon':'AI_MODEL_GOOGLE'};
function required(name:string){const value=process.env[name]?.trim();if(!value)throw new Error('Missing configuration: '+name);return value;}
export function modelId(id:string){const name=modelEnv[id];if(!name)throw new Error('Model not configured');const value=required(name);if(value!==id)throw new Error('Configured model must match the registry ID');return value;}
export function judgeModel(){return required('AI_JUDGE_MODEL');}
export async function complete(model:string,messages:Message[],maxTokens:number,json=false):Promise<string>{
 const base=required('AI_API_BASE_URL').replace(/\/+$/,'');
 const url=new URL(base+'/chat/completions');
 if(url.protocol!=='https:' && !(url.protocol==='http:' && ['localhost','127.0.0.1'].includes(url.hostname)))throw new Error('AI endpoint must use HTTPS');
 const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+required('AI_API_KEY')},body:JSON.stringify({model,messages,max_tokens:maxTokens,...(json?{response_format:{type:'json_object'}}:{})}),signal:AbortSignal.timeout(120000)});
 if(!res.ok)throw new Error('AI provider returned HTTP '+res.status);
 const result=await res.json() as {model?:string;choices?:{message?:{content?:string|null;refusal?:string|null}}[]};
 if(!json && result.model!==model)throw new Error('Provider did not confirm the requested model ID');
 const msg=result.choices?.[0]?.message;
 const output=msg?.content||msg?.refusal;
 if(typeof output!=='string'||!output.trim())throw new Error('Model returned no readable response');
 return output.trim();
}
