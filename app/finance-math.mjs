export function sipValue(p,r,n){return r===0?p*n:p*Math.expm1(n*Math.log1p(r))/r*(1+r)}
export function emiValue(p,r,n){return r===0?p/n:p*r/(-Math.expm1(-n*Math.log1p(r)))}
