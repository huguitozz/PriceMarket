const fs=require("fs"),assert=require("node:assert/strict"),src=fs.readFileSync("public/app.js","utf8");
const {catalog,badge}=Function(src.slice(src.indexOf('const cats ='),src.indexOf('const defaults ='))+src.slice(src.indexOf('const providerSymbols ='),src.indexOf('const fmt ='))+';return {catalog,badge}')();
const symbols=catalog.map(a=>a.symbol);
assert.equal(new Set(symbols).size,symbols.length);
for (let s of symbols) assert(!badge(s).includes("background:"),s);
for (let [s,id] of Object.entries({"ONDO-USD":"ondo",ONDOUSDT:"ondo","SUI-USD":"sui","SUI20947-USD":"sui","BTC-USD":"btc"}))assert(badge(s).includes('/logos/'+id+'.svg'),s);
assert(!badge('ONDO.L').includes('ondo.svg'));assert(!badge("SUI").includes('sui.svg'));
for (const [s,id] of [["TON11419-USD","ton"],["UNI7083-USD","uni"]]) assert(badge(s).includes("/logos/"+id+".svg"));
console.log(symbols.length,"catalog entries with assigned badges");
