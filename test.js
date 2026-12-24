const {metrics,tagged}=require('./toolkit');
const test=require('node:test'), assert=require('node:assert/strict');
test('sample campaign',()=>assert.deepEqual(metrics(2000000,7000000,50,40),{roas:3.5,cpa:40000,net:800000,target:2.5}));
test('zero denominators',()=>assert.deepEqual(metrics(0,0,0,0),{roas:null,cpa:null,net:0,target:null}));
test('negative contribution',()=>assert.equal(metrics(100,50,1,20).net,-90));
test('invalid inputs',()=>{for(const v of [[-1,0,0,0],[0,0,1.5,10],[0,0,1,101],[0,NaN,1,10]])assert.throws(()=>metrics(...v))});
test('keep query and hash, replace source, encode Unicode',()=>{
 const u=new URL(tagged('https://example.org/?a=1&utm_source=x#top','fb','paid','Tết & hè'));
 assert.equal(u.hash,'#top');
 assert.equal(u.searchParams.get('a'),'1');
 assert.deepEqual(u.searchParams.getAll('utm_source'),['fb']);
 assert.equal(u.searchParams.get('utm_campaign'),'Tết & hè');
});
test('reject unsafe links and missing tags',()=>{
 for(const link of ['javascript:alert(1)','https://a:b@example.com','bad'])assert.throws(()=>tagged(link,'a','b','c'));
 assert.throws(()=>tagged('https://example.org','a',' ','c'));
});
