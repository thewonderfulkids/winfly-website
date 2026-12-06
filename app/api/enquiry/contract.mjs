export function growthEndpoint(endpoint,workspaceId){
 if(typeof endpoint!=="string"||typeof workspaceId!=="string"||!workspaceId.trim()||workspaceId.length>256)return null;
 try{const url=new URL(endpoint);return url.protocol==="https:"&&!url.username&&!url.password&&!url.port&&!url.search&&!url.hash&&["growthos.winflyindia.in","winfly-growthos.vercel.app"].includes(url.hostname)&&url.pathname==="/api/public-lead"?url:null}catch{return null}
}
export function confirmedLead(result){return !!result&&typeof result==="object"&&!Array.isArray(result)&&result.success===true&&typeof result.leadId==="string"&&result.leadId.trim().length>0}
