import test from "node:test";
import assert from "node:assert/strict";
import {mkdtemp,readFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import path from "node:path";
import {execFileSync} from "node:child_process";
test("standalone loader is idempotent and respects existing environment",async()=>{const dir=await mkdtemp(path.join(tmpdir(),"winfly-loader-"));try{const fs=await import("node:fs/promises");const server=path.join(dir,"server.js");await fs.writeFile(server,'console.log(process.env.WINFLY_ADMIN_ACCESS_TOKEN,process.env.WINFLY_ADMIN_DATA_DIR)');await fs.writeFile(path.join(dir,".env.local"),"WINFLY_ADMIN_ACCESS_TOKEN=file-fixture\nWINFLY_ADMIN_DATA_DIR=/tmp/cms-fixture\n");const prepare=()=>execFileSync(process.execPath,["scripts/prepare-standalone.cjs",server]);prepare();const first=await readFile(server,"utf8");prepare();assert.equal(await readFile(server,"utf8"),first);assert.equal(execFileSync(process.execPath,[server],{env:{...process.env,WINFLY_ADMIN_ACCESS_TOKEN:"runtime-fixture"},encoding:"utf8"}).trim(),"runtime-fixture /tmp/cms-fixture")}finally{await rm(dir,{recursive:true,force:true})}});
