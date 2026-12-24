"use strict";
function metrics(spend, revenue, orders, margin) {
  if (![spend,revenue,orders,margin].every(n=>Number.isFinite(n)&&n>=0)
      || !Number.isSafeInteger(orders) || margin>100)
    throw new Error("Kiểm tra số liệu và biên lợi nhuận (0–100%).");
  return {roas:spend ? revenue/spend : null, cpa:orders ? spend/orders : null,
    net:revenue*margin/100-spend, target:margin ? 100/margin : null};
}
function tagged(link, source, medium, campaign) {
  const u = new URL(link);
  if (!["https:","http:"].includes(u.protocol)||u.username||u.password)
    throw new Error("Hãy dùng URL http hoặc https không chứa thông tin đăng nhập.");
  for(const [key,value] of Object.entries({source,medium,campaign})){
    if(!value.trim()) throw new Error("Điền đủ ba trường UTM.");
    u.searchParams.set("utm_"+key,value.trim());
  }
  return u.href;
}
if(typeof module!=="undefined") module.exports={metrics,tagged};
