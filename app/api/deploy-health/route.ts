import {readFile} from "node:fs/promises";
import path from "node:path";
export const dynamic="force-dynamic";
export async function GET(){try{return new Response((await readFile(path.join(process.cwd(),".next","BUILD_ID"),"utf8")).trim(),{headers:{"Cache-Control":"no-store","Content-Type":"text/plain"}})}catch{return new Response("Unavailable",{status:503})}}
