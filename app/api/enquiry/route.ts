import {NextResponse} from "next/server";
import {createHash} from "node:crypto";
import {mkdir,writeFile,readdir,unlink,stat} from "node:fs/promises";
import path from "node:path";
import {dataDir} from "../../admin/content";
const categories=new Set(["Mutual funds / SIP","Personal loan","Home loan","Loan against property","Business loan","Insurance","GrowthOS","Viora","WinDocs","SocioLedger","Vision AI","WinFlo","Other"]);
const recent=new Map<string,number>();
function reserveLocal(key:string){const now=Date.now();for(const [k,t] of recent)if(now-t>60000)recent.delete(k);if(recent.has(key)||recent.size>=2000)return false;recent.set(key,now);return true}
async function reserve(key:string){const root=dataDir();if(!root)return reserveLocal(key);const dir=path.join(root,"enquiry-rate");await mkdir(dir,{recursive:true,mode:0o700});const now=Date.now();const files=await readdir(dir);for(const file of files){if(!/^[a-f0-9]{64}$/.test(file))continue;const p=path.join(dir,file);const info=await stat(p).catch(()=>null);if(info&&now-info.mtimeMs>60000)await unlink(p).catch(()=>{})}if(files.length>=2000)return false;try{await writeFile(path.join(dir,key),"1",{flag:"wx",mode:0o600});return true}catch(e){if((e as NodeJS.ErrnoException).code==="EEXIST")return false;throw e}}
export async function POST(req:Request){
const fail=(message:string,status:number)=>NextResponse.json({ok:false,message},{status,headers:{"Cache-Control":"no-store"}});
try{if(!["https://preview.winflyindia.in","https://winflyindia.in","https://www.winflyindia.in"].includes(req.headers.get("origin")||""))return fail("Invalid request origin.",403);
if(Number(req.headers.get("content-length")||0)>8192)return fail("Request too large.",413);
if(!req.headers.get("content-type")?.toLowerCase().split(";")[0].trim().match(/^application\/json$/))return fail("Invalid content type.",415);
const reader=req.body?.getReader();if(!reader)return fail("Invalid request.",400);const decoder=new TextDecoder();let raw="",size=0;while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>8192){await reader.cancel();return fail("Request too large.",413)}raw+=decoder.decode(value,{stream:true})}raw+=decoder.decode();
let d;try{d=JSON.parse(raw)}catch{return fail("Invalid JSON.",400)}if(!d||typeof d!=="object"||Array.isArray(d))return fail("Invalid request.",400);
const get=(k:string)=>typeof d[k]==="string"?d[k].trim():"";
const name=get("name").replace(/[<>&]/g,"").trim(),mobile=get("mobile"),email=get("email"),category=get("category"),message=get("message");
if(get("website")||get("consent")!=="yes"||!name||name.length>100||! /^[6-9][0-9]{9}$/.test(mobile)||!categories.has(category)||message.length>500||email.length>254||(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))return fail("Please check your enquiry details.",400);
const endpoint=process.env.GROWTHOS_LEAD_ENDPOINT;const workspaceId=process.env.GROWTHOS_WORKSPACE_ID;if(!endpoint||!workspaceId)return fail("Online enquiry is temporarily unavailable. Please contact us directly.",503);
let url:URL;try{url=new URL(endpoint)}catch{return fail("Online enquiry is temporarily unavailable.",503)}if(url.protocol!=="https:"||url.username||url.password||url.port||url.search||url.hash||!["growthos.winflyindia.in","winfly-growthos.vercel.app"].includes(url.hostname)||url.pathname!=="/api/public-lead")return fail("Online enquiry is temporarily unavailable.",503);
if(!await reserve(createHash("sha256").update(mobile).digest("hex")))return fail("Please wait before submitting another enquiry.",429);
const response=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,mobile,email,serviceInterested:category,message:message+"\nContact consent: yes",workspaceId,source:"WinFly website"}),signal:AbortSignal.timeout(10000),redirect:"error"});
if(response.status===429)return fail("Please wait before submitting another enquiry.",429);
if(!response.ok)return fail("Unable to submit. Please contact us directly.",502);
const result=await response.json();if(!result||typeof result!=="object"||result.success!==true||typeof result.leadId!=="string"||!result.leadId)return fail("Unable to confirm receipt. Please contact us directly.",502);
return NextResponse.json({ok:true},{headers:{"Cache-Control":"no-store"}});
}catch{return fail("Unable to submit. Please contact us directly.",502)}}
