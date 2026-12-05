import Link from "next/link";
import type {Metadata} from "next";
import {headers} from "next/headers";
import {createHash,timingSafeEqual} from "node:crypto";
export const metadata:Metadata={title:"Administration | WinFly",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
function equal(a:string,b:string){return timingSafeEqual(createHash("sha256").update(a).digest(),createHash("sha256").update(b).digest())}
export default async function Admin(){const h=await headers();const expected=process.env.WINFLY_ADMIN_ACCESS_TOKEN;const provided=h.get("authorization")||"";const authorized=Boolean(expected&&expected.length>=32&&equal(provided,"Bearer "+expected));if(!authorized)return <main className="section"><h1>Administration unavailable.</h1><Link href="/">Return to website ↗</Link></main>;return <main className="section"><p className="eyebrow">WINFLY / ADMINISTRATION</p><h1>Website operations</h1><p className="intro">Read-only directory. Content editing is not enabled.</p><div className="products">{[["Homepage","/"],["Financial services","/services"],["AI solutions","/ai-solutions"],["Contact","/contact"]].map(([name,url])=><article key={url}><h3>{name}</h3><Link href={url}>View page ↗</Link></article>)}</div></main>}
