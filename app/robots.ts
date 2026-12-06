import type {MetadataRoute} from "next";
import {headers} from "next/headers";
export const dynamic="force-dynamic";
export default async function robots():Promise<MetadataRoute.Robots>{const host=(await headers()).get("host");return (host==="winflyindia.in"||host==="www.winflyindia.in")&&process.env.WINFLY_PUBLIC_INDEXING==="true"?{rules:{userAgent:"*",allow:"/",disallow:["/admin","/api/"]},sitemap:"https://winflyindia.in/sitemap.xml"}:{rules:{userAgent:"*",disallow:"/"}}}
