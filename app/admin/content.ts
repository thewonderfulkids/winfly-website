import {readFile,writeFile,rename,mkdir} from "node:fs/promises";
import {randomUUID} from "node:crypto";
import path from "node:path";
export const defaults={heading:"Build smarter.",accent:"Grow beyond.",description:"Financial guidance, intelligent technology and digital wellness. One connected ecosystem for people and businesses."};
export type HomeContent=typeof defaults;
export function dataDir(){const raw=process.env.WINFLY_ADMIN_DATA_DIR;if(!raw||!path.isAbsolute(raw))return null;const dir=path.resolve(raw);return dir===process.cwd()||dir.startsWith(process.cwd()+path.sep)?null:dir}
export async function readContent(kind:"draft"|"published"|"backup"):Promise<HomeContent>{const dir=dataDir();if(!dir)return defaults;try{const d=JSON.parse(await readFile(path.join(dir,kind+".json"),"utf8"));if(typeof d.heading==="string"&&typeof d.accent==="string"&&typeof d.description==="string")return d}catch{}return defaults}
export async function storeContent(kind:"draft"|"published"|"backup",value:HomeContent){const dir=dataDir();if(!dir)throw new Error("Storage unavailable");await mkdir(dir,{recursive:true,mode:0o700});const tmp=path.join(dir,randomUUID()+".tmp");await writeFile(tmp,JSON.stringify(value),{mode:0o600,flag:"wx"});await rename(tmp,path.join(dir,kind+".json"))}
