"use server";
import {cookies,headers} from "next/headers";
import {redirect} from "next/navigation";
import {createHash,randomBytes,timingSafeEqual} from "node:crypto";
import {mkdir,writeFile,readFile,unlink} from "node:fs/promises";
import path from "node:path";
import {dataDir,readContent,storeContent} from "./content";
import {appendFile} from "node:fs/promises";
const hash=(s:string)=>createHash("sha256").update(s).digest("hex");
const cookie="__Host-winfly-admin";
const directory=dataDir;
async function originOK(){const h=await headers();return ["https://preview.winflyindia.in","https://winflyindia.in","https://www.winflyindia.in"].includes(h.get("origin")||"")}
export async function authenticated(){const dir=directory(),secret=process.env.WINFLY_ADMIN_ACCESS_TOKEN;const token=(await cookies()).get(cookie)?.value;if(!dir||!secret||secret.length<32||!token||!/^[a-f0-9]{64}$/.test(token))return false;try{const s=JSON.parse(await readFile(path.join(dir,hash(token)+".session"),"utf8"));return s.expires>Date.now()&&s.key===hash(secret)}catch{return false}}
export async function login(form:FormData){const dir=directory(),secret=process.env.WINFLY_ADMIN_ACCESS_TOKEN;const value=form.get("password");if(!await originOK()||!dir||!secret||secret.length<32||typeof value!=="string"||value.length>256||!timingSafeEqual(Buffer.from(hash(value)),Buffer.from(hash(secret))))redirect("/admin?error=1");const token=randomBytes(32).toString("hex");await mkdir(dir,{recursive:true,mode:0o700});await writeFile(path.join(dir,hash(token)+".session"),JSON.stringify({expires:Date.now()+3600000,key:hash(secret)}),{mode:0o600,flag:"wx"});(await cookies()).set(cookie,token,{httpOnly:true,secure:true,sameSite:"strict",path:"/",maxAge:3600});redirect("/admin")}
export async function logout(){if(!await originOK())return;const dir=directory(),jar=await cookies(),token=jar.get(cookie)?.value;if(dir&&token&&/^[a-f0-9]{64}$/.test(token))await unlink(path.join(dir,hash(token)+".session")).catch(()=>{});jar.delete(cookie);redirect("/admin")}

export async function editHome(form:FormData){if(!await originOK()||!await authenticated())redirect("/admin");const dir=directory();if(!dir)redirect("/admin?error=1");const action=form.get("intent");if(action==="restore"){await storeContent("published",await readContent("backup"))}else if(action==="publish"){await storeContent("backup",await readContent("published"));await storeContent("published",await readContent("draft"))}else if(action==="draft"){const heading=String(form.get("heading")||"").trim(),accent=String(form.get("accent")||"").trim(),description=String(form.get("description")||"").trim();if(!heading||!accent||!description||heading.length>80||accent.length>80||description.length>400)redirect("/admin?error=1");await storeContent("draft",{heading,accent,description})}else redirect("/admin?error=1");await appendFile(path.join(dir,"audit.jsonl"),JSON.stringify({action,at:new Date().toISOString()})+"\n",{mode:0o600});redirect("/admin?updated=1")}
