"use client";
import Link from "next/link";

export default function Page(){

return <main><header className="nav"><Link href="/" className="brand">WINFLY<span>.</span></Link><Link href="/services" className="outline">Services ↗</Link></header><section className="section"><p className="eyebrow">WINFLY / FINANCIAL SERVICES</p><h1>Protect what matters.</h1><p className="intro">Explore protection options for your family and finances.</p><div className="products"><article><small>01 / EXPLORE</small><h3>Health insurance</h3><Link href="/contact">Enquire ↗</Link></article><article><small>02 / EXPLORE</small><h3>Term insurance</h3><Link href="/contact">Enquire ↗</Link></article><article><small>03 / EXPLORE</small><h3>Personal accident cover</h3><Link href="/contact">Enquire ↗</Link></article></div></section><section className="section closing"><h2>Discuss your requirements.</h2><p className="intro">WinFly is not an insurer. Coverage is subject to insurer terms, exclusions and underwriting.</p><Link href="/contact" className="primary">Contact WinFly ↗</Link></section><footer>© WinFly India Services Pvt. Ltd. <Link href="/privacy">Privacy</Link></footer></main>}
