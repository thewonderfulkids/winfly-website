import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/about","/services","/investments","/loans","/insurance","/ai-solutions","/business-solutions","/ecosystem","/contact","/privacy","/terms",...["growthos","viora","windocs","socioledger","vision-ai","winflo"].map(s=>"/ecosystem/"+s)].map(p=>({url:"https://winflyindia.in"+p}))}
