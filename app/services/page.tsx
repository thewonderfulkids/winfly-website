import SiteNavigation from "../site-navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {readContent} from "../admin/content";
export const dynamic="force-dynamic";
export const metadata: Metadata={title:"Financial services | WinFly",description:"Explore financial guidance suited to your needs."};
export default async function Page(){const content=await readContent("published");return <main><SiteNavigation/><section className="section"><p className="eyebrow">WINFLY / CORPORATE</p><h1>Financial services</h1><p className="intro">Explore financial guidance suited to your needs.</p><div className="products corporate-options"><article><h3>Mutual funds</h3><p>{content.serviceDescriptions[0]}</p><Link href="/investments">Explore investments</Link></article><article><h3>Loans</h3><p>{content.serviceDescriptions[1]}</p><Link href="/loans">Explore loans</Link></article><article><h3>Insurance</h3><p>{content.serviceDescriptions[2]}</p><Link href="/insurance">Explore insurance</Link></article></div><p className="intro">Mutual fund investments are subject to market risks. Read all scheme related documents carefully. Loan and insurance availability is subject to provider terms.</p></section><footer>© WinFly India Services Pvt. Ltd. <Link href="/contact">Contact us</Link></footer></main>}
