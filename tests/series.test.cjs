const assert = require("node:assert/strict");
const test = require("node:test");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "../public/app.js"),"utf8");
const ctx = vm.createContext({});
vm.runInContext(source.slice(source.indexOf("function trimPeriod("),source.indexOf("// End of numeric helpers.")),ctx);
const {commonCloses,periodStats,normalSeries,trimPeriod,simpleGrid}=ctx;
const bars=(...entries)=>entries.map(([time,close])=>({time,close}));
test("common intervals skip missing sessions and keep the latest quote in each bucket",()=>{
  const a=bars([0,5],[120,6],[3600,9],[7200,10],[10800,8]);
  const b=bars([90,122],[7400,108],[10900,0]);
  const pairs=commonCloses(a,b,3600);
  assert.deepEqual(Array.from(pairs,p=>[p.time,p.close,p.peer]),[[120,6,122],[7200,10,108]]);
  assert.equal(commonCloses(a,bars([18000,10]),3600).length,0);
});
test("daily calendar buckets align closes in the same UTC day",()=>{
  assert.equal(commonCloses(bars([86400,7]),bars([140400,4]),86400).length,1);
});
test("equal returns have equal scale despite different prices",()=>{
  assert.deepEqual(normalSeries([1,1.2,0.8]),normalSeries([200,240,160]));
  const s=periodStats([100,110,88,120]);
  assert.ok(Math.abs(s.drop+20)<1e-8);
  assert.equal(s.net,20);
  assert.equal(periodStats([4,4,4]).drop,0);
  assert.ok(simpleGrid(4,4,4).every(Number.isFinite));
});
test("leap day and month-end cutoffs do not overflow",()=>{
  const series=(...dates)=>dates.map(d=>({time:Date.parse(d)/1000}));
  assert.equal(trimPeriod(series("2024-02-28","2024-02-29","2024-03-31"),"month").length,2);
  assert.equal(trimPeriod(series("2023-02-27","2023-02-28","2024-02-29"),"year").length,2);
});
test("historical headline, live updates, drag selection, Escape and comparison",()=>{
  const elements={};
  const get=id=>elements[id]??={clientWidth:375,clientHeight:250,
    setAttribute(k,v){this[k]=v},replaceChildren(){},append(){},style:{},
    getBoundingClientRect:()=>({left:0}),setPointerCapture(){}};
  const data=bars([0,100],[3600,125],[7200,90],[10800,110]);
  const env=vm.createContext({$:get,document:{createElement:()=>({})},marketFmt:(s,n)=>String(n),
    stamp:String,esc:String,short:String,name:String,pct:String,mainFeed:{currency:"USD"},
    state:{symbol:"A"},simple:"day",windowsPM:{day:"Día"},lastPaint:null,inspectedTime:null,bars:data});
  vm.runInContext(source.slice(source.indexOf("function trimPeriod("),source.indexOf("new ResizeObserver(")),env);
  env.simpleDraw(110);
  const el=get("pmLine"), price=()=>get("price").innerHTML;
  const event=clientX=>({clientX,isPrimary:true,pointerId:1,button:0,pointerType:"mouse"});
  el.onpointermove(event(106));
  assert.match(price(),/<b>125<\/b>/);
  env.simpleDraw(113);
  assert.match(price(),/<b>125<\/b>/);
  el.onpointerleave();
  assert.match(price(),/<b>113<\/b>/);
  el.onpointerdown(event(6));el.onpointermove(event(106));el.onpointerup(event(106));el.onpointerleave();
  assert.match(price(),/Tramo/);
  assert.ok(get("pmShade").width>0);
  env.simpleDraw(118);
  assert.match(price(),/Tramo/);
  el.onkeydown({key:"Escape",stopPropagation(){}});
  assert.match(price(),/<b>118<\/b>/);
  vm.runInContext('paired={symbol:"B",resolution:"1h",rows:bars.map(b=>({...b,peer:2*b.close}))}',env);
  env.simpleDraw(142);
  assert.match(get("pmRead").innerHTML,/0,00 pp/);
  assert.match(price(),/<b>110<\/b>/);
});
test("alert form uses the displayed price precision",()=>{
  vm.runInContext(source.slice(source.indexOf("function alertLevel("),source.indexOf("const pct =")),ctx);
  assert.equal(ctx.alertLevel("ETH-USD",1541.8900146484375),1541.89);
  assert.equal(ctx.alertLevel("EURUSD=X",1.046729),1.04673);
  assert.equal(ctx.alertLevel("JPY=X",150.42123),150.421);
  assert.equal(ctx.alertLevel("TEST",0.000000012),0.00000001);
});
