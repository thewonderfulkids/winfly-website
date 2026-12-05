import Link from "next/link";
import type {Metadata} from "next";
export const metadata:Metadata={title:"Administration | WinFly",robots:{index:false,follow:false}};
export default function Admin(){return <main className="section"><p className="eyebrow">WINFLY / ADMINISTRATION</p><h1>Administration unavailable.</h1><p className="intro">The administration portal is not enabled. No management actions are available.</p><Link href="/">Return to website ↗</Link></main>}
