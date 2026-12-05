import type {MetadataRoute} from "next";
export const dynamic="force-dynamic";
export default function robots():MetadataRoute.Robots{return process.env.WINFLY_PUBLIC_INDEXING==="true"?{rules:{userAgent:"*",allow:"/",disallow:["/admin","/api/"]},sitemap:"https://winflyindia.in/sitemap.xml"}:{rules:{userAgent:"*",disallow:"/"}}}
