const fs=require("node:fs");
const file=process.argv[2];
if(!file) throw Error("Missing standalone server path");
const prefix="const envFile = require('node:path').join(__dirname, '.env.local');\nif (require('node:fs').existsSync(envFile)) process.loadEnvFile(envFile);\n";
const source=fs.readFileSync(file,"utf8");
if(!source.startsWith(prefix)) fs.writeFileSync(file,prefix+source);
