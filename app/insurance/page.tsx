"use client";
import SiteNavigation from "../site-navigation";

import Link from "next/link";

export default function Page(){

return <main className="premium-service finance-v2"><SiteNavigation/><section className="section service-intro"><p className="eyebrow">WINFLY / FINANCIAL SERVICES</p><h1>Protect what matters.</h1><p className="intro">Explore protection options for your family and finances.</p><div className="products service-options"><article><h3>Health insurance</h3><Link href="/contact">Enquire</Link></article><article><h3>Term insurance</h3><Link href="/contact">Enquire</Link></article><article><h3>Personal accident cover</h3><Link href="/contact">Enquire</Link></article></div></section><section className="section closing"><h2>Discuss your requirements.</h2><p className="intro">WinFly is not an insurer. Coverage is subject to insurer terms, exclusions and underwriting.</p><Link href="/contact" className="primary">Contact WinFly</Link></section></main>}
