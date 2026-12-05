import Link from "next/link";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {readContent} from "../../admin/content";
export const dynamic="force-dynamic";
const slugs=["growthos","viora","windocs","socioledger","vision-ai","winflo"];
const products:Record<string,{name:string;description:string;areas:string[]}>={
"growthos":{name:"GrowthOS",description:"Business intelligence and customer relationship management.",areas:["Lead management","Customer relationships","Business workflows"]},
"viora":{name:"Viora",description:"A connected digital wellness experience.",areas:["Wellness routines","Activity tracking","Health insights"]},
"windocs":{name:"WinDocs",description:"Document intelligence for everyday business.",areas:["Document organization","Information discovery","Digital workflows"]},
"socioledger":{name:"SocioLedger",description:"Technology for community management.",areas:["Community operations","Record organization","Collaboration"]},
"vision-ai":{name:"Vision AI",description:"Explore artificial intelligence for practical use cases.",areas:["Intelligent assistance","Information analysis","Business use cases"]},
"winflo":{name:"WinFlo",description:"Explore connected workflow automation.",areas:["Process organization","Task coordination","Automation opportunities"]}};
export function generateStaticParams(){return Object.keys(products).map(slug=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=Object.hasOwn(products,slug)?products[slug]:undefined;return p?{title:p.name+" | WinFly",description:(await readContent("published")).productDetails[slugs.indexOf(slug)]||p.description}:{title:"Product not found"}}
export default async function Product({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=Object.hasOwn(products,slug)?products[slug]:undefined;if(!p)notFound();const content=await readContent("published");return <main><header className="nav"><Link className="brand" href="/">WINFLY<span>.</span></Link><Link className="outline" href="/#ecosystem">Ecosystem ↗</Link></header><section className="section"><p className="eyebrow">WINFLY / PRODUCT ECOSYSTEM</p><h1>{p.name}</h1><p className="intro">{content.productDetails[slugs.indexOf(slug)]||p.description}</p><div className="products">{p.areas.map((area,i)=><article key={area}><svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="3" y="3" width="26" height="26" rx="7" stroke="currentColor"/><path d="M9 16h14M16 9v14" stroke="currentColor"/></svg><small>0{i+1} / FOCUS AREA</small><h3>{area}</h3></article>)}</div><p className="intro">Contact WinFly for current feature availability and access details.</p><Link className="primary" href="/contact">Enquire ↗</Link></section><footer>© WinFly India Services Pvt. Ltd.</footer></main>}
