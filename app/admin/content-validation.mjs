export function validContent(v) {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const field=(x,max)=>typeof x==="string" && x.trim().length>0 && x.length<=max;
  const list=(x,n,max)=>Array.isArray(x)&&x.length===n&&x.every(y=>field(y,max));
  return field(v.heading,80)&&field(v.accent,80)&&field(v.description,400)&&field(v.seoTitle,70)&&field(v.seoDescription,160)&&list(v.productDescriptions,6,180)&&list(v.productDetails,6,400)&&list(v.serviceDescriptions,3,400);
}
