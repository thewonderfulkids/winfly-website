export const dynamic="force-dynamic";
const release=process.env.NEXT_PUBLIC_WINFLY_RELEASE||"";
export async function GET(){return new Response(release||"Unavailable",{status:release?200:503,headers:{"Cache-Control":"no-store","Content-Type":"text/plain"}})}
