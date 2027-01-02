import { initial, persist, request as api, user } from "./session.js?v=pm191";
import { Chart, indicatorSpecs, formatMadridClock, formatMadridDateTime } from "./chart.js?v=zoom14";
const $ = (id) => document.getElementById(id);
const paths = {
  sort: "M3 5h11M3 11h8M3 17h5M18 4v16m-4-4 4 4 4-4",
  wallet: "M20 8V5H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16V8H5m16 4h-6v4h6",
  bell: "M4 17h16l-2-3V9a6 6 0 0 0-12 0v5zM10 20q2 3 4 0",
  multi: "M3 4h18v16H3zM12 4v16",

  search: "M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0",
  chart: "M6 3v4m0 9v5M3 7h6v9H3zM17 2v3m0 8v6m-3-14h6v8h-6z",
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  settings:
    "M4 7h5m5 0h6M4 17h9m5 0h2M13 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  side: "M3 4h18v16H3zM15 4v16",
  fx: "M4 21q4 1 5-6l2-9q1-5 5-3M5 10h10m-2 4 7 7m0-7-7 7",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  expand: "M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",
  star: "m12 2 3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z",
  minus: "M5 12h14",
  plus: "M5 12h14M12 5v14",
  reset: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
  edit: "M3 21l1-5L17 3l4 4L8 20zM14 6l4 4",
  x: "M5 5l14 14M19 5 5 19",
  text: "M4 8V5h16v3M12 5v15M8 20h8",
  ruler: "M3 16 16 3l5 5L8 21zM6 13l3 3m0-6 2 2m1-5 3 3m0-6 2 2",
  cursor: "M12 2v7m0 6v7M2 12h7m6 0h7",
  trend:
    "M6 18 18 6M6 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0M22 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  horizontal: "M2 12h8m4 0h8M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  undo: "M9 5l-6 6 6 6M4 11h10q7 0 7 8",
  clear: "M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7",
  line: "M2 19l7-9 5 4 8-11",
  area: "M2 19l7-9 5 4 8-11v18H2z",
};
const icon = (k) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[k] +
  '"/></svg>';
document
  .querySelectorAll("[data-i]")
  .forEach((b) => b.insertAdjacentHTML("afterbegin", icon(b.dataset.i)));
const cats = {
  Cripto:
    "BTC-USD Bitcoin|ETH-USD Ethereum|SOL-USD Solana|BNB-USD BNB|XRP-USD XRP|ADA-USD Cardano|DOGE-USD Dogecoin|BTCUSDT Bitcoin / USDT|ETHUSDT Ethereum / USDT|SOLUSDT Solana / USDT",
  Acciones:
    "AAPL Apple|NVDA NVIDIA|TSLA Tesla|MSFT Microsoft|AMZN Amazon|GOOGL Alphabet|META Meta Platforms|NFLX Netflix|AMD AMD|ITX.MC Inditex|SAN.MC Santander|IBE.MC Iberdrola|BBVA.MC BBVA|ASML.AS ASML|SAP.DE SAP",
  Forex:
    "EURUSD=X Euro / Dólar|GBPUSD=X Libra / Dólar|USDJPY=X Dólar / Yen|EURGBP=X Euro / Libra|USDCAD=X Dólar / Dólar canadiense|USDCHF=X Dólar / Franco suizo",
  Índices:
    "^GSPC S&P 500|^IXIC Nasdaq Composite|^DJI Dow Jones|^IBEX IBEX 35|^GDAXI DAX|^N225 Nikkei 225|^VIX VIX",
  ETF: "SPY SPDR S&P 500|QQQ Invesco QQQ|VOO Vanguard S&P 500|VWCE.DE Vanguard FTSE All-World|GLD SPDR Gold Shares",
  Futuros:
    "GC=F Oro|SI=F Plata|CL=F Petróleo WTI|BZ=F Brent|NG=F Gas natural|HG=F Cobre|ES=F E-mini S&P 500|ZC=F Maíz",
};
const additions = {
  "Acciones": "AVGO Broadcom|TSM Taiwan Semiconductor|ORCL Oracle|PLTR Palantir|INTC Intel|MU Micron|ARM Arm Holdings|QCOM Qualcomm|CRM Salesforce|ADBE Adobe|JPM JPMorgan Chase|V Visa|MA Mastercard|BRK-B Berkshire Hathaway B|BAC Bank of America|GS Goldman Sachs|KO Coca-Cola|PEP PepsiCo|WMT Walmart|COST Costco|MCD McDonald's|DIS Disney|NKE Nike|XOM Exxon Mobil|CVX Chevron|LLY Eli Lilly|JNJ Johnson & Johnson|PFE Pfizer|COIN Coinbase|MSTR Strategy|BABA Alibaba|REP.MC Repsol|TEF.MC Telefónica|CABK.MC CaixaBank|SAB.MC Banco Sabadell|IAG.MC IAG|ACS.MC ACS|AENA.MC Aena|ELE.MC Endesa|FER.MC Ferrovial|AMS.MC Amadeus|MC.PA LVMH|AIR.PA Airbus|SIE.DE Siemens|ALV.DE Allianz|BMW.DE BMW",
  "Cripto": "TRX-USD TRON|LINK-USD Chainlink|AVAX-USD Avalanche|LTC-USD Litecoin|BCH-USD Bitcoin Cash|DOT-USD Polkadot|XLM-USD Stellar|XMR-USD Monero|ZEC-USD Zcash|UNI-USD Uniswap|SUI-USD Sui|ONDO-USD Ondo|TON-USD Toncoin|USDT-USD Tether|USDC-USD USD Coin|XAUT-USD Tether Gold|PAXG-USD Pax Gold|BNBUSDT BNB USDT|XRPUSDT XRP USDT|DOGEUSDT Dogecoin USDT|ADAUSDT Cardano USDT|LINKUSDT Chainlink USDT|AVAXUSDT Avalanche USDT",
  "Índices": "^NDX Nasdaq 100|^RUT Russell 2000|^STOXX50E Euro Stoxx 50|^STOXX STOXX Europe 600|^FTSE FTSE 100|^FCHI CAC 40|^HSI Hang Seng|000001.SS Shanghai Composite|DX-Y.NYB Índice dólar DXY|^TNX Rentabilidad Tesoro EEUU 10 años|^TYX Rentabilidad Tesoro EEUU 30 años|^AXJO S&P ASX 200",
  "ETF": "IVV iShares Core S&P 500|VTI Vanguard Total Stock Market|VT Vanguard Total World|IWM iShares Russell 2000|DIA SPDR Dow Jones|EEM iShares Emerging Markets|TLT Bonos Tesoro EEUU 20+ años|SLV iShares Silver|IBIT iShares Bitcoin Trust|ETHA iShares Ethereum Trust|CSPX.L iShares Core S&P 500 UCITS|SXR8.DE iShares Core S&P 500 EUR|EUNL.DE iShares Core MSCI World|IWDA.AS iShares Core MSCI World|VUSA.AS Vanguard S&P 500|VUAA.DE Vanguard S&P 500 Acc|EIMI.L iShares Core MSCI Emergentes",
  "Forex": "AUDUSD=X Dólar australiano / Dólar|NZDUSD=X Dólar neozelandés / Dólar|EURJPY=X Euro / Yen|EURCHF=X Euro / Franco suizo|GBPJPY=X Libra / Yen|EURCAD=X Euro / Dólar canadiense|EURMXN=X Euro / Peso mexicano|USDMXN=X Dólar / Peso mexicano|USDCNY=X Dólar / Yuan",
  "Futuros": "NQ=F E-mini Nasdaq 100|YM=F E-mini Dow Jones|RTY=F E-mini Russell 2000|PL=F Platino|PA=F Paladio|ZW=F Trigo|ZS=F Soja|KC=F Café|CC=F Cacao|SB=F Azúcar|BTC=F Bitcoin CME|ZN=F Bono Tesoro 10 años"
};
for (const [group, list] of Object.entries(additions)) cats[group] += "|" + list;
const catalog = Object.entries(cats).flatMap(([type, v]) =>
  v.split("|").map((s) => ({
    type,
    symbol: s.split(" ")[0],
    name: s.slice(s.indexOf(" ") + 1),
  })),
);
const defaults = [
  "BTC-USD",
  "ETH-USD",
  "SOL-USD",
  "AAPL",
  "NVDA",
  "TSLA",
  "EURUSD=X",
  "^GSPC",
  "GC=F",
];
let state = {
  symbol: "BTC-USD",
  interval: "1d",
  mode: "candles",
  theme: "Oscuro",
  watch: defaults,
  indicators: [],
  names: {},
  params: {},
  drawings: {},
  portfolios: [{ name: "Principal", positions: [] }],
  active: 0,
  compare: null,
  ...initial,
};
const save = () => persist(state);
$("settings").textContent = user.slice(0, 2).toUpperCase();
$("settings").title = user + " · Cuenta y ajustes";
const name = (s) =>
  catalog.find((a) => a.symbol === s)?.name || state.names[s] || s;
const providerSymbols = new Map([
  ["SUI20947-USD","SUI-USD"], ["UNI7083-USD","UNI-USD"], ["TON11419-USD","TON-USD"]
]);
const short = (s) =>
  (providerSymbols.get(s) || s)
    .replace(/-USD$|=X$|^\^/g, "")
    .replace("GC=F", "GOLD")
    .replace("GSPC", "SPX");
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const coins = {
  BTC: ["#f7931a", "₿"],
  ETH: ["#627eea", "♦"],
  SOL: ["#514193", "≋"],
  NVDA: ["#70a800", "N"],
  AAPL: ["#8891a2", "A"],
  TSLA: ["#df283b", "T"],
  EURUSD: ["#2359bd", "€"],
  SPX: ["#d84950", "S&P"],
  GOLD: ["#c69938", "Au"],
  MSFT: ["#278ad7", "M"],
};
const logos = new Map(Object.entries({"VOO": "VOO", "GLD": "GLD", "VWCE.DE": "VWCE.DE", "QQQ": "QQQ", "GOOGL": "GOOGL", "AMD": "AMD", "META": "META", "SPY": "SPY", "NFLX": "NFLX", "ASML.AS": "ASML.AS", "SAN.MC": "SAN.MC", "ITX.MC": "ITX.MC", "BBVA.MC": "BBVA.MC", "IBE.MC": "IBE.MC", "SAP.DE": "SAP.DE", "TSLA": "TSLA", "AAPL": "AAPL", "AMZN": "AMZN", "NVDA": "NVDA", "MSFT": "MSFT", "XRP": "xrp", "DOGE": "doge", "ETH": "eth", "ADA": "ada", "BTC": "btc", "BNB": "bnb", "SOL": "sol"}));
for (const [k,v] of Object.entries({"PAXG": "paxg", "USDC": "usdc", "USDT": "usdt", "BCH": "bch", "DOT": "dot", "AVAX": "avax", "XLM": "xlm", "XMR": "xmr", "TRX": "trx", "UNI": "uni", "ZEC": "zec", "LTC": "ltc", "LINK": "link", "VUAA.DE": "VUAA.DE", "EIMI.L": "EIMI.L", "VUSA.AS": "VUSA.AS", "IBIT": "IBIT", "SXR8.DE": "SXR8.DE", "VT": "VT", "IWDA.AS": "IWDA.AS", "CSPX.L": "CSPX.L", "TLT": "TLT", "IWM": "IWM", "ETHA": "ETHA", "EUNL.DE": "EUNL.DE", "DIA": "DIA", "EEM": "EEM", "SLV": "SLV", "BMW.DE": "BMW.DE", "ALV.DE": "ALV.DE", "MC.PA": "MC.PA", "ELE.MC": "ELE.MC", "VTI": "VTI", "IVV": "IVV", "ACS.MC": "ACS.MC", "AENA.MC": "AENA.MC", "SIE.DE": "SIE.DE", "AMS.MC": "AMS.MC", "FER.MC": "FER.MC", "AIR.PA": "AIR.PA", "MSTR": "MSTR", "CVX": "CVX", "REP.MC": "REP.MC", "IAG.MC": "IAG.MC", "PFE": "PFE", "BABA": "BABA", "COIN": "COIN", "SAB.MC": "SAB.MC", "LLY": "LLY", "CABK.MC": "CABK.MC", "TEF.MC": "TEF.MC", "JNJ": "JNJ", "PEP": "PEP", "XOM": "XOM", "NKE": "NKE", "MCD": "MCD", "BAC": "BAC", "MA": "MA", "GS": "GS", "COST": "COST", "BRK-B": "BRK-B", "KO": "KO", "DIS": "DIS", "WMT": "WMT", "ADBE": "ADBE", "MU": "MU", "PLTR": "PLTR", "JPM": "JPM", "QCOM": "QCOM", "V": "V", "ARM": "ARM", "ORCL": "ORCL", "CRM": "CRM", "AVGO": "AVGO", "INTC": "INTC", "TSM": "TSM"})) logos.set(k,v);
const flags = {AUD:"au",NZD:"nz",MXN:"mx",CNY:"cn",EUR:"eu",USD:"us",GBP:"gb",JPY:"jp",CAD:"ca",CHF:"ch"};
const regions = {"^AXJO":"au","^FCHI":"fr","^HSI":"hk","000001.SS":"cn","DX-Y.NYB":"us","ES=F":"us","NQ=F":"us","YM=F":"us","RTY=F":"us","ZN=F":"us","^NDX":"us","^RUT":"us","^STOXX50E":"eu","^STOXX":"eu","^FTSE":"gb","^TNX":"us","^TYX":"us","^IBEX":"es","^GSPC":"us","^DJI":"us","^IXIC":"us","^VIX":"us","^GDAXI":"de","^N225":"jp"};
for (const [k,v] of Object.entries({"BTC=F":"btc"})) logos.set(k,v);
// Provider IDs are asset-specific. Never strip arbitrary digits from tickers.
const cryptoLogos = new Map(Object.entries({
  SUI:"sui", TON:"ton", XAUT:"xaut", SUI20947:"sui", TON11419:"ton", UNI7083:"uni", ONDO:"ondo", APT:"apt", NEAR:"near", AAVE:"aave", ARB:"arb", OP:"op", FIL:"fil", ICP:"icp", SHIB:"shib", PEPE:"pepe", INJ:"inj"
}));
const metals = {"GC=F":"#ffc447","SI=F":"#c4d2e6","HG=F":"#eb9057","PL=F":"#b9e8ea","PA=F":"#ababbf"};
const commodities = {"CL=F":"🛢️","BZ=F":"🛢️","NG=F":"🔥","ZC=F":"🌽","ZW=F":"🌾","ZS=F":"🫘","KC=F":"☕","CC=F":"🍫","SB=F":"🍬"};
function badge(s) {
  if(Object.hasOwn(metals,s)) return '<span class="coin"><svg style="width:100%;height:auto;color:'+metals[s]+'" viewBox="0 0 32 32"><g fill="currentColor"><path d="M11 5h10l3 9H8zM4 16h9l3 10H1zM19 16h9l3 10H16z"/><path fill="white" opacity=".46" d="M11 5h10l1 3H10zM4 16h9l1 3H3zM19 16h9l1 3H18z"/></g></svg></span>';
  if(Object.hasOwn(commodities,s)) return '<span class="coin">'+commodities[s]+'</span>';
  const flag = id => '<img alt="" class="coin flag" src="/logos/'+id+'.svg">';
  if (Object.hasOwn(regions,s)) return flag(regions[s]);
  if (/^[A-Z]{6}=X$/.test(s) && flags[s.slice(0,3)] && flags[s.slice(3,6)])
    return '<span class="coin pair">'+flag(flags[s.slice(0,3)])+flag(flags[s.slice(3,6)])+'</span>';

  const base = s.match(/^([A-Z0-9]+)(?:-(?:USD|EUR|GBP|BTC|ETH|USDT|CAD|JPY|AUD|CHF)|USDT)$/)?.[1];
  const logo = (base && cryptoLogos.get(base)) || logos.get(s.replace(/-USD$|USDT$/, ""));
  if (logo) return '<img alt="" class="coin logo" data-brand="' + logo + '" src="/logos/' + logo + '.svg?v=zoom14">';

  let [color, t] = coins[short(s)] || ["#5166a4", short(s).slice(0, 2)];
  return (
    '<span class="coin" style="background:' + color + '">' + esc(t) + "</span>"
  );
}
const fmt = (n) =>
  Number.isFinite(n)
    ? n.toLocaleString("es-ES", {
        minimumFractionDigits: 2,
        maximumFractionDigits: n >= 50 ? 2 : n >= 1 ? 4 : 8,
      })
    : "—";
function marketFmt(symbol, n) {
  if (!symbol?.endsWith("=X") || !Number.isFinite(n)) return fmt(n);
  const digits = symbol.endsWith("JPY=X") ? 3 : 5;
  return n.toLocaleString("es-ES", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}
function alertLevel(symbol,value) {
  // Match the visible precision without locale-dependent thousands separators.
  const digits=symbol.endsWith("=X")?(symbol.endsWith("JPY=X")?3:5):value>=50?2:value>=1?4:8;
  return Number(value.toFixed(digits))||value;
}
const pct = (n) =>
  Number.isFinite(n)
    ? '<span class="' +
      (n >= 0 ? "up" : "down") +
      '">' +
      (n >= 0 ? "+" : "") +
      n.toFixed(2).replace(".", ",") +
      "%</span>"
    : "—";
let loading = true,
  bars = [],
  quotes = {},
  tool = "cursor",
  demo = false,
  editing = false,
  serial = 0,
  qserial = 0,
  toastTimer;
const dialog = document.querySelector("dialog");
function toast(t) {
  $("toast").textContent = t;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($("toast").textContent = ""), 2600);
}
function modal(t) {
  dialog.className = "";
  $("title").textContent = t;
  $("content").replaceChildren();
  dialog.showModal();
}
$("close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (
    (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left) ||
    (e.target === dialog && e.clientX > dialog.getBoundingClientRect().right)
  )
    dialog.close();
};
function button(parent, label, fn, active = false, title = "") {
  let b = document.createElement("button");
  b.innerHTML = label;
  b.onclick = fn;
  b.title = title;
  if (active) b.classList.add("active");
  $(parent).append(b);
  return b;
}
function ohlc(b) {
  b = b || bars.at(-1);
  $("ohlc").innerHTML = b
    ? ["open", "high", "low", "close"]
        .map(
          (k, i) =>
            ["A", "Máx", "Mín", "C"][i] +
            ' <span class="' +
            (b.close >= b.open ? "up" : "down") +
            '">' +
            marketFmt(state.symbol, b[k]) +
            "</span>",
        )
        .join("")
    : "";
}
const storage = {
  annotate(price, commit) {
    modal("Anotar zona de precio");
    $("content").innerHTML = '<form id="annotation"><label>Texto<input name="note" required maxlength="64" autocomplete="off" placeholder="Ej. Zona de soporte"></label><label>Precio<input name="level" type="number" step="any" required></label><button class="active" type="submit">Guardar en el gráfico</button></form>';
    const form = $("annotation");
    form.elements.level.value = Number(price.toPrecision(9));
    form.elements.note.focus();
    form.onsubmit = (e) => {
      e.preventDefault();
      const text = form.elements.note.value.trim(), value = form.elements.level.valueAsNumber;
      if (!text || !Number.isFinite(value)) return;
      commit(text,value);
      dialog.close();
      tool = "cursor";
      configure();
    };
  },
  read: (key) => structuredClone(state.drawings[key] || []),
  write: (key, arr) => {
    state.drawings[key] = structuredClone(arr);
    save();
  },
};
const chart = new Chart($("plot"), ohlc, storage);
let comparison = null,
  otherSerial = 0;

const windowsPM={day:"Día",week:"Semana",month:"Mes",year:"Año"};
let simple=Object.hasOwn(windowsPM,state.startRange)?state.startRange:null;
let lastRange=simple||"day", inspectedTime=null, lastPaint=null;
const quickView=document.createElement("button");
quickView.id="quickView";
quickView.onclick=()=>switchSimple(simple?null:lastRange);
$("mode").after(quickView);
const simpleBox=document.createElement("div");
simpleBox.id="pmSimple";
simpleBox.innerHTML='<div id="pmStrip"><div id="pmRead"></div><button id="clearRange" title="Cancelar medición" hidden>'+icon("x")+'Quitar tramo</button></div><div id="pmLine"></div><div id="pmDates"></div><div id="pmRanges"></div>';
$("plot").after(simpleBox);
$("pmLine").tabIndex=0;
$("pmLine").setAttribute("aria-label","Histórico de precios. Flechas para consultar, Mayús y flechas para medir, Escape para salir.");
$("pmRanges").setAttribute("role","group");
$("pmRanges").setAttribute("aria-label","Periodo del gráfico");
function switchSimple(k){
  simple=k;
  if(k)lastRange=k;
  configure();load();manageStream();
}
function simpleUI(){
  document.body.classList.toggle("simpleView",!!simple);
  quickView.textContent=simple?"Avanzado":"Línea simple";
  $("mode").setAttribute("aria-label","Tipo de gráfico");
  if(!simple)return;
  $("mode").innerHTML=icon("line")+"Línea simple ⌄";
  $("pmRanges").replaceChildren();
  for(const [k,text] of Object.entries(windowsPM)){
    const el=button("pmRanges",text,()=>{if(k!==simple)switchSimple(k)},k===simple);
    el.setAttribute("aria-pressed",String(k===simple));
  }
}
function trimPeriod(rows,k){
  if(!rows.length)return rows;
  const last=rows.at(-1).time,d=new Date(last*1000);
  if(k==="day"||k==="week")d.setUTCDate(d.getUTCDate()-(k==="day"?1:7));
  else{
    const n=d.getUTCDate();d.setUTCDate(1);
    d.setUTCMonth(d.getUTCMonth()-(k==="year"?12:1));
    d.setUTCDate(Math.min(n,new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()));
  }
  return rows.filter(r=>r.time>=d.getTime()/1000);
}
// The chart uses actual samples, never a forward-filled quote from a closed market.
function commonCloses(left,right,seconds){
  const bucket=rows=>{
    const map=new Map();
    for(const row of rows)
      if(Number.isFinite(row.time)&&Number.isFinite(row.close)&&row.close>0)
        map.set(Math.floor(row.time/seconds),row);
    return map;
  };
  const b=bucket(right), out=[];
  for(const [key,row] of bucket(left)){
    const match=b.get(key);
    if(match)out.push({...row,peer:match.close,peerTime:match.time});
  }
  return out;
}
function periodStats(values){
  let peak=values[0],low=peak,drop=0;
  for(const value of values){
    peak=Math.max(peak,value);
    low=Math.min(low,value);
    if(peak>0)drop=Math.min(drop,(value/peak-1)*100);
  }
  return {low,high:peak,drop,net:values.at(-1)-values[0]};
}
function pctFrom(value,start){
  return start>0?(value/start-1)*100:NaN;
}
function normalSeries(values){
  return values.map(v=>pctFrom(v,values[0]));
}
function simpleGrid(min,max,count){
  const span=max-min||Math.abs(max)*0.02||1;
  const unit=Math.pow(10,Math.floor(Math.log10(span/count)));
  const step=unit*([1,2,2.5,5,10].find(v=>v*unit>=span/count)||10);
  const levels=[];
  const first=Math.ceil(min/step);
  for(let i=0;i<=count+1;i++){
    const v=(first+i)*step;
    if(v>max)break;
    levels.push(v);
  }
  return levels;
}
// End of numeric helpers.
let benchmark=null, paired=null, comparisonEpoch=0, pinned=null, dragging=null;
const line=$("pmLine");
const compareBtn=$("compareLine");
const signed=(v,digits=2)=>Number.isFinite(v)?(v>0?"+":"")+v.toFixed(digits).replace(".",","):"—";
const deltaLabel=v=>Number.isFinite(v)?signed(v)+" %":"—";
const selectedRows=()=>paired?.rows||bars;
const setPoint=(v)=>{inspectedTime=v;pinned=null;dragging=null;};
function clearMeasure(){
  setPoint(null);
  lastPaint?.cursor?.(null);
}
function pickPeer(){
  modal("Comparar con "+name(state.symbol));
  $("content").innerHTML='<p class="muted">Variación porcentual desde el primer cierre común, en la moneda de cada activo. Solo se incluyen intervalos con datos de ambos.</p><div id="peerChoices"></div>';
  if(benchmark)button("peerChoices",icon("x")+"Quitar comparación",()=>{dialog.close();choosePeer(null)}).className="option";
  const choices=[...new Set([...state.watch,"BTC-USD","ETH-USD","^GSPC","GC=F","AAPL"])]
    .filter(s=>s!==state.symbol).slice(0,7);
  button("peerChoices",icon("search")+"Buscar otro activo",()=>search(choosePeer)).className="option";
  for(const s of choices)
    button("peerChoices",badge(s)+"<b>"+esc(name(s))+"</b><small>"+esc(s)+"</small>",()=>{
      dialog.close();choosePeer(s);
    },benchmark===s).classList.add("option");
}
function choosePeer(s){
  if(s===state.symbol)return toast("Elige otro activo");
  benchmark=s;
  paired=null;setPoint(null);lastPaint=null;
  simpleDraw(chart.marketPrice);
  if(mainFeed&&!demo)showFeed(mainFeed,state.symbol,chart,false);
  loadPeer();
}
function peerState(pending=false){
  compareBtn.classList.toggle("active",!!benchmark);
  compareBtn.innerHTML=icon("multi")+"<span>"+(benchmark?esc(short(benchmark)):"Comparar")+"</span>";
  compareBtn.setAttribute("aria-label",benchmark?"Cambiar comparación con "+short(benchmark):"Comparar rendimientos");
  $("peerClear").hidden=!benchmark;
  $("pmLine").setAttribute("aria-busy",String(pending));
  if(pending&&!paired)$("pmRead").textContent="Buscando cierres comunes con "+short(benchmark)+"…";
}
async function loadPeer(){
  const epoch=++comparisonEpoch, symbol=benchmark;
  peerState(!!(symbol&&simple));
  if(!symbol||!simple||!mainFeed||!bars.length)return;
  const res=mainFeed.resolution;
  const get=interval=>demo?Promise.resolve({bars:simulate(symbol,interval),source:"DEMO",currency:"SIM"}):
    api("chart?symbol="+encodeURIComponent(symbol)+"&interval="+interval);
  try{
    let data, resolution=res;
    try{data=await get(res)}
    catch(e){
      if(epoch!==comparisonEpoch||res!=="5m"||[401,403,429].includes(e.status))throw e;
      resolution="1h";data=await get(resolution);
    }
    if(epoch!==comparisonEpoch)return;
    const rows=commonCloses(bars,data.bars,spans[resolution]);
    if(rows.length<2)throw new Error("No hay suficientes cierres comunes. Prueba otro periodo.");
    paired={rows,symbol,resolution,source:data.source,currency:data.currency,stale:data.stale};
    lastPaint=null;
    simpleDraw(null);
    if(!demo)showFeed(mainFeed,state.symbol,chart,false);
  }catch(e){
    if(epoch!==comparisonEpoch)return;
    paired=null;benchmark=null;lastPaint=null;
    simpleDraw(chart.marketPrice);
    toast(e.message?.includes("cierres comunes")?e.message:"Sin histórico para "+short(symbol)+". Se mantiene el gráfico principal.");
  }finally{if(epoch===comparisonEpoch)peerState()}
}
compareBtn.onclick=pickPeer;
$("peerClear").onclick=()=>choosePeer(null);
$("clearRange").onclick=clearMeasure;
$("quickAlert").onclick=()=>{
  const selected=selectedRows().find(b=>b.time===inspectedTime);
  const target=selected && selected===bars.at(-1) && Number.isFinite(lastPaint?.live) ? lastPaint.live : selected?.close;
  createAlert(state.symbol,target,mainFeed?.currency);
};
function showPeriod(values){
  const {low,high,drop,net}=periodStats(values);
  const fmtPrice=v=>marketFmt(state.symbol,v);
  const pos=high>low?(values.at(-1)-low)/(high-low)*100:50;
  $("detail").innerHTML='<div class="summaryHead"><b>'+esc(short(state.symbol))+' · '+windowsPM[simple]+'</b><small>'+values.length+' puntos</small></div>'+
    '<div class="row"><small>Mínimo</small><small>Máximo</small></div><div class="track"><em style="left:'+pos+'%"></em></div>'+
    '<div class="row"><b>'+fmtPrice(low)+'</b><b>'+fmtPrice(high)+'</b></div>'+
    '<div class="periodData"><div>Inicio <b>'+fmtPrice(values[0])+'</b></div><div>Cambio <b class="'+(net>=0?'up':'down')+'">'+(net>0?'+':net<0?'−':'')+fmtPrice(Math.abs(net))+'</b></div>'+
    '<div title="Mayor retroceso desde un máximo anterior hasta un cierre posterior">Caída máxima <b>'+deltaLabel(drop)+'</b></div></div>';
}
function simpleDraw(live){
  if(!simple||!bars.length)return;
  const w=line.clientWidth,h=line.clientHeight,rows=selectedRows();
  if(paired)live=null;
  if(w<80||h<24)return;
  if(lastPaint&&lastPaint.rows===rows&&lastPaint.live===live&&lastPaint.w===w&&lastPaint.h===h)return;
  const values=rows.map(b=>b.close),n=values.length;
  if(Number.isFinite(live))values[n-1]=live;
  const one=paired?normalSeries(values):values,two=paired?normalSeries(rows.map(b=>b.peer)):[];
  const min=Math.min(...one,...two),max=Math.max(...one,...two);
  const extent=max-min||Math.abs(max)*.02||1;
  const low=min-.075*extent,high=max+.075*extent;
  const price=v=>marketFmt(state.symbol,v);
  const axis=v=>paired?deltaLabel(v):price(v);
  const pad=Math.min(w*.27,Math.max(58,Math.max(axis(low).length,axis(high).length)*6.8+9));
  const edge=w-pad,top=Math.min(9,h*.12),bottom=h-top;
  const x=i=>n===1?edge/2:6+i*(edge-12)/(n-1);
  const y=v=>top+(high-v)*(bottom-top)/(high-low);
  const color=paired?"var(--primaryLine)":(values[n-1]>=values[0]?"var(--up)":"var(--down)");
  const path=series=>series.map((v,i)=>(i?"L":"M")+x(i).toFixed(2)+" "+y(v).toFixed(2)).join("");
  const firstPath=path(one);
  const levels=simpleGrid(low,high,Math.max(2,Math.floor(h/52)));
  const grid=levels.map(v=>'<path d="M5 '+y(v)+'H'+edge+'" stroke="var(--grid)"/><text x="'+(w-2)+'" y="'+y(v)+'" text-anchor="end" dominant-baseline="central">'+axis(v)+'</text>').join("");
  const curve=(d,c)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="2.1" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
  const dot=(i,v,c)=>'<circle cx="'+x(i)+'" cy="'+y(v)+'" r="7" fill="'+c+'" opacity=".16"/><circle cx="'+x(i)+'" cy="'+y(v)+'" r="3.6" fill="'+c+'"/>';
  line.innerHTML='<svg aria-label="Precios de cierre" role="img"><defs><linearGradient id="pmFade" x2="0" y2="1"><stop stop-color="'+color+'" stop-opacity=".21"/><stop offset="1" stop-color="'+color+'" stop-opacity=".01"/></linearGradient></defs>'+grid+
    '<path d="M5 '+y(one[0])+'H'+edge+'" stroke="var(--muted)" stroke-opacity=".6" stroke-dasharray="3 5"/>'+
    (paired?curve(path(two),"var(--peerLine)")+dot(n-1,two[n-1],"var(--peerLine)"):'<path d="'+firstPath+' L'+x(n-1)+' '+h+' L'+x(0)+' '+h+'Z" fill="url(#pmFade)"/>')+
    curve(firstPath,color)+dot(n-1,one[n-1],color)+
    '<rect id="pmShade" fill="var(--accent)" opacity=".10" height="100%" width="0"/><path id="pmGuide" stroke="var(--muted)" stroke-dasharray="3 3"/><circle id="pmPoint" fill="'+color+'" stroke="var(--panel)" stroke-width="2" r="0"/><circle id="pmPeerPoint" fill="var(--peerLine)" stroke="var(--panel)" stroke-width="2" r="0"/></svg>';
  const date=i=>new Date(rows[i].time*1000).toLocaleString("es-ES",{timeZone:"Europe/Madrid",...(simple==="day"?{hour:"2-digit",minute:"2-digit"}:simple==="year"?{month:"short",year:"2-digit"}:{day:"numeric",month:"short"})});
  const dates=$("pmDates");
  dates.replaceChildren();dates.style.marginRight=pad+"px";
  const count=Math.min(n,Math.max(2,Math.min(7,Math.floor(edge/115))));
  let prev="";
  for(let k=0;k<count;k++){
    const i=Math.round(k*(n-1)/Math.max(1,count-1));
    const label=date(i);
    if(prev===label&&k!==count-1)continue;
    const el=document.createElement("span");
    el.textContent=label;el.title=stamp(rows[i].time);dates.append(el);prev=label;
  }
  showPeriod(values);
  const idx=t=>t==null?-1:rows.findIndex(b=>b.time===t);
  const point=(id,i,v)=>{const el=$(id);el.setAttribute("cx",x(i));el.setAttribute("cy",y(v));el.setAttribute("r",5)};
  const read=$("pmRead");
  const legend=(sym,v,cls)=>'<span class="legend '+cls+'">'+esc(short(sym))+' <b>'+deltaLabel(v)+'</b></span>';
  const cursor=index=>{
    const active=index!==null&&index>=0;
    const i=active?index:n-1;
    const anchor=idx(dragging?.start??pinned?.start);
    const measuring=active&&anchor>=0&&anchor!==i;
    const left=measuring?Math.min(anchor,i):0,right=measuring?Math.max(anchor,i):i;
    const delta=pctFrom(values[right],values[left]);
    const peerDelta=paired?pctFrom(rows[right].peer,rows[left].peer):null;
    inspectedTime=active?rows[i].time:null;
    const change=measuring?"Tramo":active?"Hasta este punto":paired?"En común":windowsPM[simple];
    $("price").innerHTML="<b>"+price(values[i])+"</b> <small>"+esc(mainFeed.currency||"")+"</small> "+pct(delta)+" <small>"+change+"</small>";
    const datesText=measuring?stamp(rows[left].time)+" → "+stamp(rows[right].time):active?stamp(rows[i].time):"";
    const hint=paired?"Arrastra para comparar un tramo":"Arrastra para medir";
    const stat=paired?legend(state.symbol,delta,"baseSeries")+legend(paired.symbol,peerDelta,"peerSeries")+
      '<span class="spread" title="Diferencia en puntos porcentuales">'+signed(delta-peerDelta)+' pp</span>':"";
    const net=values[right]-values[left];
    read.innerHTML=stat+'<span class="readTime">'+esc(datesText||hint)+'</span>'+
      (!paired?'<span class="net">'+(net>0?"+":net<0?"−":"")+price(Math.abs(net))+" "+esc(mainFeed.currency||"")+'</span>':"");
    read.title=paired?name(paired.symbol)+" · "+paired.source+" · "+paired.currency+" · sin conversión de divisas":"Variación desde el primer cierre o entre los puntos seleccionados";
    $("clearRange").hidden=!pinned;
    $("pmShade").setAttribute("x",x(left));
    $("pmShade").setAttribute("width",measuring?x(right)-x(left):0);
    $("pmGuide").setAttribute("d",active?"M"+x(i)+" 0V"+h+(measuring?"M"+x(anchor)+" 0V"+h:""):"");
    if(active){point("pmPoint",i,one[i]);if(paired)point("pmPeerPoint",i,two[i])}
    else for(const id of ["pmPoint","pmPeerPoint"])$(id).setAttribute("r",0);
  };
  if(pinned&&(idx(pinned.start)<0||idx(pinned.end)<0))pinned=null;
  cursor(idx(inspectedTime));
  lastPaint={rows,live,w,h,cursor};
  const locate=e=>Math.max(0,Math.min(n-1,Math.round((e.clientX-line.getBoundingClientRect().left-6)*(n-1)/(edge-12))));
  line.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    line.setPointerCapture(e.pointerId);
    pinned=null;dragging={start:rows[locate(e)].time,id:e.pointerId};
    cursor(locate(e));
  };
  line.onpointermove=e=>{if(!pinned&&e.isPrimary&&rows[locate(e)].time!==inspectedTime)cursor(locate(e))};
  line.onpointerup=e=>{
    if(dragging?.id!==e.pointerId)return;
    const end=rows[locate(e)].time;
    if(end!==dragging.start||e.pointerType!=="mouse")pinned={start:dragging.start,end};
    dragging=null;cursor(locate(e));
  };
  line.onpointerleave=line.onblur=()=>{if(!dragging&&!pinned)cursor(null)};
  line.onpointercancel=clearMeasure;
  line.onkeydown=e=>{
    if(e.key==="Escape"){e.stopPropagation();clearMeasure();return}
    const current=idx(inspectedTime);
    const i={ArrowLeft:current<0?n-1:current-1,ArrowRight:current+1,Home:0,End:n-1}[e.key];
    if(!Number.isInteger(i))return;
    e.preventDefault();
    const j=Math.max(0,Math.min(n-1,i));
    pinned=e.shiftKey?{start:pinned?.start??rows[Math.max(0,current)].time,end:rows[j].time}:null;
    cursor(j);
  };
}
new ResizeObserver(()=>simpleDraw(chart.marketPrice)).observe($("pmLine"));

function configure() {
  document.documentElement.dataset.theme = state.theme;
  chart.configure({
    mode: state.mode,
    indicators: state.indicators,
    params: state.params,
    tool,
  });
  comparison?.configure({
    mode: state.mode,
    indicators: state.indicators,
    params: state.params,
    tool: "cursor",
  });
  $("mode").innerHTML = icon(state.mode === "candles" ? "chart" : state.mode);
  simpleUI();
  $("tools").replaceChildren();
  for (let [k, t] of Object.entries({
    cursor: "Cursor",
    trend: "Línea de tendencia · dos puntos",
    horizontal: "Nivel horizontal",
    text: "Texto · pulsa en el gráfico para marcar un precio",
    ruler: "Regla · arrastra entre dos precios · Esc para salir",
    undo: "Deshacer",
    clear: "Borrar dibujos",
  }))
    button(
      "tools",
      icon(k),
      () => {
        if (k === "undo") chart.undo();
        else if (k === "clear") {
          if (confirm("¿Borrar los dibujos de este gráfico?")) chart.clear();
        } else {
          tool = k;
          configure();
          if (k !== "cursor") toast(t);
        }
      },
      k === tool,
      t,
    );
  $("chips").replaceChildren();
  state.indicators.forEach((k) =>
    button(
      "chips",
      esc(k) +
        " " +
        Object.values(state.params[k] || {})
          .map(esc)
          .join("/") +
        " ×",
      () => toggle(k),
    ),
  );
  save();
}
function toggle(k) {
  state.indicators = state.indicators.includes(k)
    ? state.indicators.filter((x) => x !== k)
    : [...state.indicators, k];
  configure();
}
function options(title, items, active, fn) {
  modal(title);
  for (const [k, v] of Object.entries(items))
    button(
      "content",
      v + (active.includes(k) ? " ✓" : ""),
      () => {
        dialog.close();
        fn(k);
      },
      active.includes(k),
    ).classList.add("option");
}
$("mode").onclick = () =>
  options(
    "Tipo de gráfico",
    { simple: "Línea simple · Día, Semana, Mes y Año", candles: "Velas japonesas", line: "Línea", area: "Área" },
    [simple?"simple":state.mode],
    (k) => {
      if(k==="simple")return switchSimple(lastRange);
      state.mode = k;
      if(simple)return switchSimple(null);
      configure();
    },
  );
$("ind").onclick = indicators;
$("theme").onclick = () =>
  options(
    "Apariencia",
    { Oscuro: "Oscuro", Claro: "Claro", OLED: "OLED" },
    [state.theme],
    (k) => {
      state.theme = k;
      configure();
    },
  );
$("settings").onclick = settings;
$("side").onclick = () => document.body.classList.toggle("wide");
$("expand").onclick = () => {
  document.body.classList.remove("wide");
  document.body.classList.toggle("focus");
};
$("plus").onclick = () => chart.zoom(1.25);
$("minus").onclick = () => chart.zoom(0.8);
$("reset").onclick = () => chart.reset();
$("download").onclick = () => {
  if (!bars.length) return toast("Sin datos para exportar");
  let a = document.createElement("a");
  a.download =
    (demo ? "DEMO-" : "") + state.symbol + "-" + (simple||state.interval) + ".csv";
  a.href = URL.createObjectURL(
    new Blob(
      [
        [
          "time_utc,open,high,low,close,volume",
          ...bars.map((b) =>
            [
              new Date(b.time * 1000).toISOString(),
              b.open,
              b.high,
              b.low,
              b.close,
              b.volume,
            ].join(","),
          ),
        ].join("\n"),
      ],
      { type: "text/csv" },
    ),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
let ticks = {},
  mainFeed = null,
  otherFeed = null,
  stream = null,
  streamKey = "",
  lastEvent = 0,
  portfolioData = null;
let sortWatch="manual";
function dayChange(s){
  const q=quotes[s],t=ticks[s];
  if(q?.stale)return null;
  if(t&&q&&t.currency===q.currency&&q.previousClose>0)return pctFrom(t.price,q.previousClose);
  return Number.isFinite(q?.change)?q.change:null;
}
function watchSummary(){
  const changes=state.watch.map(dayChange).filter(Number.isFinite);
  const up=changes.filter(v=>v>0).length,down=changes.filter(v=>v<0).length;
  const neutral=state.watch.length-up-down, scale=state.watch.length||1;
  const key=[up,down,neutral,changes.length].join("/");
  if($("breadth").dataset.key===key)return;
  $("breadth").dataset.key=key;
  $("breadth").hidden=!state.watch.length;
  $("breadth").innerHTML='<div><b class="up">↗ '+up+' suben</b><span>'+changes.length+' de '+state.watch.length+' con datos</span><b class="down">↘ '+down+' bajan</b></div><div class="breadthBar"><span style="width:'+up/scale*100+'%"></span><span style="width:'+neutral/scale*100+'%"></span><span style="width:'+down/scale*100+'%"></span></div>';
}
function orderedSymbols(){
  const list=[...state.watch];
  if(sortWatch==="manual"||editing)return list;
  return list.sort((a,b)=>{
    if(sortWatch==="az")return short(a).localeCompare(short(b));
    const x=dayChange(a),y=dayChange(b);
    if(x===null||y===null)return Number(x===null)-Number(y===null);
    return sortWatch==="best"?y-x:x-y;
  });
}
$("sortWatch").onclick=()=>options("Orden de seguimiento",{
  manual:"Mi orden",best:"Mayor subida del día",worst:"Mayor caída del día",az:"Símbolo · A–Z"
},[sortWatch],v=>{
  sortWatch=v;
  $("sortWatch").classList.toggle("active",v!=="manual");
  $("dayLabel").textContent=({best:"Día ↓",worst:"Día ↑"})[v]||"Var. día";
  watch();
});

function watch() {
  $("star").classList.toggle("active", state.watch.includes(state.symbol));
  $("edit").classList.toggle("active", editing);
  $("list").replaceChildren();
  for (const s of orderedSymbols()) {
    let q = quotes[s],
      p = q?.prices || [],
      lo = Math.min(...p),
      range = Math.max(...p) - lo || 1;
    let spark = p.length
      ? '<svg viewBox="0 0 46 25"><polyline fill="none" stroke="var(--' +
        (q.change >= 0 ? "up" : "down") +
        ')" stroke-width="1.6" points="' +
        p
          .map((v, i) =>
            [
              (i * 44) / (p.length - 1 || 1) + 1,
              21 - (17 * (v - lo)) / range,
            ].join(","),
          )
          .join(" ") +
        '"/></svg>'
      : "";
    let b = button(
      "list",
      '<span class="row">' +
        badge(s) +
        "<b>" +
        esc(short(s)) +
        "</b>" +
        spark +
        "</span><span>" +
        (q
          ? (q.stale ? "~" : "") + marketFmt(s, q.price)
          : loading
            ? "…"
            : "—") +
        "</span>" +
        "<span>" +
        (editing ? "Quitar" : pct(q?.change)) +
        "</span>",
      () => (editing ? favorite(s) : select(s)),
      false,
      name(s) +
        (q?.source
          ? " · " + q.source + (q.fallback ? " (respaldo)" : "")
          : "") +
        (q?.time
          ? " · " +
            stamp(q.time) +
            (q.stale ? " · Caché de " + stamp(q.fetchedAt) : "")
          : ""),
    );
    b.className = "ticker" + (s === state.symbol ? " selected" : "");
    b.dataset.symbol = s;
    b.dataset.original = b.title;
  }
  refreshTickers();
  if (!state.watch.length)
    button("list", "+ Añadir símbolo", () => search(true));
}
function favorite(s) {
  if (state.watch.includes(s)) state.watch = state.watch.filter((v) => v !== s);
  else if (state.watch.length >= 60)
    return toast("Lista completa · máximo 60 símbolos");
  else state.watch = [...state.watch, s];
  save();
  watch();
  refreshQuotes();
}
$("edit").onclick = () => {
  editing = !editing;
  watch();
};
$("star").onclick = () => favorite(state.symbol);
function select(s) {
  if (state.compare === s) state.compare = state.symbol;
  state.symbol = s;
  save();
  if (matchMedia("(max-width:800px)").matches)
    document.body.classList.remove("wide");
  watch();
  load();
}
function search(add = false) {
  modal(add === true ? "Añadir a seguimiento" : "Explorar mercados");
  $("content").innerHTML =
    '<input id="query" placeholder="Nombre o ticker, p. ej. Inditex, BTCUSDT…" autocomplete="off"><div class="tabs" id="tabs"></div><div id="results"></div>';
  let filter = "Todos",
    timer,
    seq = 0,
    input = $("query");
  function render(items) {
    $("results").replaceChildren();
    for (let { symbol: s, name: n, type, exchange } of items) {
      let b = button(
        "results",
        badge(s) +
          "<b>" +
          esc(s) +
          "</b> " +
          esc(n) +
          "<small>" +
          esc(exchange || type) +
          "</small>",
        () => {
          dialog.close();
          state.names[s] = n;
          if (typeof add === "function") return add(s);
          if (add) {
            if (!state.watch.includes(s)) favorite(s);
            else toast("Ya está en seguimiento");
          } else select(s);
        },
      );
      b.className = "option";
    }
  }
  function update() {
    clearTimeout(timer);
    let id = ++seq,
      q = input.value.trim().toUpperCase();
    const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();
    let local = catalog.filter(
      (a) =>
        (filter === "Todos" || a.type === filter) &&
        normalize(a.symbol + " " + a.name).includes(normalize(q)),
    );
    render(local);
    if (!q) return;
    timer = setTimeout(async () => {
      let results = [],
        fail = false;
      if (!demo)
        try {
          results = (await api("search?q=" + encodeURIComponent(q))).results
            .map(r => providerSymbols.has(r.symbol) ? {...r, symbol:providerSymbols.get(r.symbol)} : r);
        } catch {
          fail = true;
        }
      if (id !== seq || !input.isConnected) return;
      let types = {
        Acciones: "EQUITY",
        Cripto: "CRYPTOCURRENCY",
        Forex: "CURRENCY",
        Índices: "INDEX",
        ETF: "ETF",
        Futuros: "FUTURE",
      };
      let items = [
        ...local,
        ...results.filter(
          (r) =>
            !local.some((a) => a.symbol === r.symbol) &&
            (filter === "Todos" || types[filter] === r.type),
        ),
      ];
      if (
        filter === "Todos" &&
        /^[A-Z0-9.^=-]{1,24}$/.test(q) &&
        !items.some((a) => a.symbol === q)
      )
        items.push({
          symbol: q,
          name: "Abrir ticker directamente",
          type: "Manual",
        });
      render(items);
      if (fail || !items.length)
        $("results").insertAdjacentHTML(
          "beforeend",
          '<p class="muted">' +
            (fail
              ? "Búsqueda remota no disponible."
              : "Sin resultados en esta categoría.") +
            "</p>",
        );
    }, 300);
  }
  for (let c of ["Todos", ...Object.keys(cats)])
    button(
      "tabs",
      c,
      (e) => {
        filter = c;
        for (let el of $("tabs").children)
          el.classList.toggle("active", el === e.currentTarget);
        update();
      },
      filter === c,
    );
  input.oninput = update;
  input.onkeydown = (e) => {
    if (e.key === "Enter") $("results").firstElementChild?.click();
  };
  input.focus();
  update();
}
$("markets").onclick =
  $("search").onclick =
  $("asset").onclick =
    () => search();
$("add").onclick = () => search(true);
$("home").onclick = () => chart.reset();
document.onkeydown = (e) => {
  if (dialog.open) return;
  if(e.key==="Escape"&&simple&&pinned){clearMeasure();return}
  if (e.key === "/") {
    e.preventDefault();
    search();
  }
  if (e.key === "Escape") {
    document.body.classList.remove("focus", "wide");
    tool = "cursor";
    configure();
  }
};
const spans = {
  "1m": 60,
  "5m": 300,
  "15m": 900,
  "1h": 3600,
  "4h": 14400,
  "1d": 86400,
  "1wk": 604800,
  "1mo": 2592000,
};
function simulate(s, interval) {
  let seed = [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 15);
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  let price =
    {
      "BTC-USD": 83500,
      "ETH-USD": 3200,
      "SOL-USD": 152,
      "EURUSD=X": 1.09,
      "^GSPC": 5550,
      "GC=F": 2700,
    }[s] || 100 + random() * 260;
  let step = spans[interval],
    end = Math.floor(Date.now() / 1000 / step) * step;
  return Array.from({ length: 320 }, (_, i) => {
    let open = price;
    price *= 1 + (random() - 0.485) * 0.035 + Math.cos(i * 0.18) * 0.004;
    return {
      time: end - (319 - i) * step,
      open,
      close: price,
      high: Math.max(price, open) * (1 + random() * 0.009),
      low: Math.min(price, open) * (1 - random() * 0.009),
      volume: Math.round(10000 + random() ** 3 * 90000),
    };
  });
}
function switchDemo() {
  demo = !demo;
  ticks = {};
  manageStream();
  quotes = {};
  watch();
  load();
  refreshQuotes();
}
async function refreshQuotes() {
  let id = ++qserial,
    symbols = state.watch;
  if (!symbols.length) {
    loading = false;
    quotes = {};
    return;
  }
  let next = {};
  loading = true;
  watch();
  if (demo)
    for (let s of symbols) {
      let prices = simulate(s, "1d")
        .slice(-24)
        .map((b) => b.close);
      next[s] = {
        price: prices.at(-1),
        prices,
        change: (prices.at(-1) / prices.at(-2) - 1) * 100,
      };
    }
  else
    for (let i = 0; i < symbols.length; i += 12) {
      try {
        const group = symbols.slice(i, i + 12);
        const batch = await api(
          "quotes?symbols=" + encodeURIComponent(group.join(",")),
        );
        if (id !== qserial) return;
        Object.assign(next, batch.quotes);
        quotes = { ...quotes, ...next };
        watch();
      } catch {}
      if (id !== qserial) return;
    }
  if (id === qserial) {
    loading = false;
    quotes = next;
    watch();
  }
}
let sentimentRequest, sentimentUntil = 0;
async function showSentiment(id, symbol) {
  const box = $(id);
  box.hidden = !symbol || demo || !(catalog.some(a => a.symbol===symbol && a.type==="Cripto") ||
    /^[A-Z0-9]+(?:USDT|-(?:USD|EUR|GBP|BTC|ETH|USDT))$/.test(symbol));
  if (box.hidden) return;
  if (!sentimentRequest || Date.now() >= sentimentUntil) {
    sentimentUntil = Date.now()+300000;
    sentimentRequest = api("sentiment").catch(()=>null);
  }
  const row = await sentimentRequest;
  if (box.hidden) return;
  box.title = "Sentimiento diario del mercado cripto basado en Bitcoin · Alternative.me";
  if (!row) {
    box.textContent = "Miedo y codicia · No disponible · Alternative.me";
    return;
  }
  const date = new Intl.DateTimeFormat("es-ES",{day:"numeric",month:"short",timeZone:"Europe/Madrid"}).format(row.date*1000);
  box.innerHTML = '<span>Miedo y codicia</span><i aria-hidden="true"></i><b></b><small></small>';
  box.style.setProperty("--score",row.value+"%");
  box.querySelector("b").textContent = row.value + "/100 · " + row.label;
  box.querySelector("small").textContent = (row.cached?"Caché · ":"")+date+" · Alternative.me";
}
async function load(refresh = false) {
  showSentiment("sentiment",state.symbol);
  if (!refresh) {
    ++comparisonEpoch;
    if(!simple||benchmark===state.symbol)benchmark=null;
    paired=null;
    setPoint(null);
    peerState(false);
    $("clearRange").hidden=true;
    mainFeed = null;
    chart.marketPrice = null;
    $("source").classList.remove("realtime");
  }
  renderOther(refresh);
  let id = ++serial,
    s=state.symbol, v=simple?({day:"5m",week:"1h",month:"4h",year:"1d"})[simple]:state.interval,
    key = (demo ? "demo:" : "") + s + ":" + v;
  if (!refresh) {
    $("periods").replaceChildren();
    $("interval").textContent =
      { "1wk": "1 sem", "1mo": "1 mes", "1d": "1 día" }[v] || v;
    $("interval").onclick = () =>
      options(
        "Intervalo",
        {
          "1m": "1 minuto",
          "5m": "5 minutos",
          "15m": "15 minutos",
          "1h": "1 hora",
          "4h": "4 horas",
          "1d": "1 día",
          "1wk": "1 semana",
          "1mo": "1 mes",
        },
        [v],
        (k) => {
          state.interval = k;
          save();
          load();
        },
      );
    for (let k in spans)
      button(
        "periods",
        { "1wk": "1S", "1mo": "1M", "1d": "1D" }[k] || k,
        () => {
          state.interval = k;
          save();
          load();
        },
        k === v,
      );
    $("asset").innerHTML =
      badge(s) + esc(name(s)) + " <small>" + esc(s) + "</small>";
    $("source").textContent = demo ? "DEMO" : "";
    inspectedTime=null;lastPaint=null;
    line.onpointerup=$("pmLine").onpointerdown=$("pmLine").onpointermove=$("pmLine").onkeydown=$("pmLine").onpointerleave=$("pmLine").onblur=$("pmLine").onpointercancel=null;
    for(const id of ["pmLine","pmRead","pmDates"])$(id).replaceChildren();
    bars = [];
    chart.setData([], key);
    $("price").textContent = "—";
    $("detail").replaceChildren();
    $("notice").textContent = "Cargando gráfico…";
    $("status").textContent = "Consultando datos…";
    $("status").className = "warn";
  }
  try {
    const fetchBars=interval=>api("chart?symbol="+encodeURIComponent(s)+"&interval="+interval);
    let data;
    let resolution=v;
    if(demo)data={bars:simulate(s,v),source:"DEMO · Simulación",currency:"SIM"};
    else {
      try {
        data=await fetchBars(v);
        if(!data.bars?.length)throw new Error("No hay datos");
      } catch(error) {
        if(id!==serial||simple!=="day"||[401,403,429].includes(error.status))throw error;
        resolution="1h";
        data=await fetchBars("1h");
        data={...data,source:data.source+" · 1 h",fallback:true};
      }
    }
    if (id !== serial) return;
    if(simple)data={...data,resolution,bars:trimPeriod(data.bars,simple)};
    if(!data.bars.length)throw new Error("No hay cierres para este periodo.");
    bars = data.bars;
    let b = bars.at(-1),
      base = simple?bars[0].close:bars.at(-2)?.close || b.open;
    $("notice").replaceChildren();
    mainFeed = data;
    $("source").textContent =
      data.source +
      (data.fallback ? " · Respaldo" : "") +
      (data.stale ? " · Caché" : "");
    $("source").title = data.fetchedAt
      ? "Consulta " + stamp(data.fetchedAt)
      : "";
    $("price").innerHTML =
      "<b>" +
      fmt(b.close) +
      "</b><small>" +
      esc(data.currency || "") +
      "</small>" +
      pct((b.close / base - 1) * 100) +
      (simple?" <small>"+windowsPM[simple]+"</small>":" <small>vs. vela ant.</small>");
    if(simple){lastPaint=null;simpleDraw(null)}
    chart.setData(bars, key);
    $("status").className = demo || data.stale ? "warn" : "";
    $("status").textContent = demo
      ? "DEMO · Datos simulados"
      : (data.stale ? "Caché · " : "Vela · ") +
        formatMadridDateTime(b.time * 1000) +
        " · Posible retraso";
    $("detail").innerHTML =
      "<h3>Última vela · " +
      esc(v) +
      '</h3><div class="row muted"><span>Mínimo</span><span>Máximo</span></div><div class="track"><em style="left:' +
      (100 * (b.close - b.low)) / (b.high - b.low || 1) +
      '%"></em></div><div class="row"><b>' +
      fmt(b.low) +
      "</b><b>" +
      fmt(b.high) +
      '</b></div><div class="row"><span class="muted">Apertura</span>' +
      fmt(b.open) +
      '</div><div class="row"><span class="muted">Volumen</span>' +
      (b.volume
        ? b.volume.toLocaleString("es-ES", { notation: "compact" })
        : "—") +
      "</div>";
    if(simple){
      showPeriod(selectedRows().map(b=>b.close));
      if(benchmark)loadPeer();
    }
    showFeed(mainFeed, state.symbol, chart, false);
  } catch (e) {
    if (id !== serial) return;
    if (mainFeed) mainFeed.stale = true;
    $("status").className = "warn";
    $("status").textContent = bars.length
      ? "Sin actualizar · Últimos datos guardados"
      : "Sin cotización";
    if (!bars.length) {
      $("notice").innerHTML =
        '<b>No hay datos disponibles</b><br><small></small><div class="row" id="retry"></div>';
      $("notice").querySelector("small").textContent =
        e.message || "Comprueba el símbolo o la conexión.";
      button("retry", "Reintentar", () => load(), true);
      button("retry", "Ver demo", switchDemo);
    }
  }
}
function clock() {
  document.querySelector("time").textContent =
    formatMadridClock() + " Madrid";
}
$("source").onclick = providers;
$("portfolio").onclick = () => portfolio();
$("bell").onclick = () => alertsView();
$("multi").onclick = () => (state.compare ? setOther(null) : search(setOther));
$("otherSymbol").onclick = () => search(setOther);
$("removeOther").onclick = () => setOther(null);
clock();
setInterval(clock, 1000);
configure();
watch();
load();
refreshQuotes();
function refresh() {
  if (!document.hidden && !demo) {
    load(true);
    refreshQuotes();
  }
}
setInterval(refresh, 60000);
document.addEventListener("visibilitychange", refresh);

function stamp(t) {
  return t
    ? formatMadridDateTime(t * 1000)
    : "—";
}
function setOther(s) {
  if (s === state.symbol) return toast("Selecciona otro activo para comparar");
  state.compare = s;
  save();
  renderOther();
}
async function renderOther(refresh = false) {
  showSentiment("otherSentiment",simple?null:state.compare);
  const id = ++otherSerial,
    s = simple?null:state.compare,
    v = state.interval;
  $("second").hidden = !s;
  $("multi").classList.toggle("active", !!s);
  document.querySelector(".workspace").classList.toggle("split", !!s);
  if (!refresh) {
    otherFeed = null;
    $("otherInfo").classList.remove("realtime");
  }
  if (!s) {
    comparison?.destroy();
    comparison = null;
    return;
  }
  if (!comparison) comparison = new Chart($("otherPlot"), () => {}, storage);
  const key = (demo ? "demo:" : "") + s + ":" + v;
  if (!refresh) {
    $("otherSymbol").innerHTML =
      badge(s) + esc(short(s)) + " · " + esc(v) + " ⌄";
    $("otherPrice").textContent = "…";
    $("otherInfo").textContent = "";
    comparison.marketPrice = null;
    comparison.setData([], key);
  }
  comparison.configure({
    mode: state.mode,
    indicators: state.indicators,
    params: state.params,
    tool: "cursor",
  });
  try {
    const data = demo
      ? { bars: simulate(s, v), source: "DEMO", currency: "SIM" }
      : await api("chart?symbol=" + encodeURIComponent(s) + "&interval=" + v);
    if (id !== otherSerial) return;
    const last = data.bars.at(-1),
      prev = data.bars.at(-2)?.close || last.open;
    $("otherPrice").innerHTML =
      "<b>" +
      fmt(last.close) +
      "</b> " +
      esc(data.currency || "") +
      " " +
      pct((last.close / prev - 1) * 100);
    $("otherInfo").textContent =
      data.source +
      (data.fallback ? " · Respaldo" : "") +
      (data.stale ? " · Caché" : "") +
      " · " +
      stamp(last.time);
    comparison.setData(data.bars, key);
    otherFeed = data;
    showFeed(data, s, comparison, true);
  } catch (e) {
    if (id === otherSerial && otherFeed) otherFeed.stale = true;
    if (id === otherSerial)
      $("otherInfo").textContent = "Sin actualizar · " + e.message;
  }
}
function indicators() {
  modal("Indicadores");
  $("content").innerHTML =
    '<form id="studies">' +
    Object.entries(indicatorSpecs)
      .map(
        ([k, v]) => `
  <div class="study"><label><input type="checkbox" name="${k}" ${state.indicators.includes(k) ? "checked" : ""}><b>${k}</b> ${v.name === k ? "" : esc(v.name)}</label>
  <div class="row">${v.fields.map((f) => `<label>${f.label}<input name="${k}.${f.key}" type="number" step="${f.step}" min="${f.min}" max="${f.max}" required value="${esc(state.params[k]?.[f.key] ?? f.default)}"></label>`).join("") || "<small>Sesiones UTC · requiere volumen intradía</small>"}</div></div>`,
      )
      .join("") +
    '<div class="saveRow"><button type="button" id="removeStudies">Quitar todos</button><div class="grow"></div><button class="primary">Aplicar y guardar</button></div></form>';
  $("removeStudies").onclick = () =>
    document
      .querySelectorAll("#studies [type=checkbox]")
      .forEach((i) => (i.checked = false));
  $("studies").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target),
      params = {};
    for (const [k, v] of Object.entries(indicatorSpecs))
      params[k] = Object.fromEntries(
        v.fields.map((f) => [f.key, Number(fd.get(k + "." + f.key))]),
      );
    if (params.MACD.fast >= params.MACD.slow)
      return alert("El período rápido de MACD debe ser menor que el lento.");
    state.indicators = Object.keys(indicatorSpecs).filter((k) => fd.has(k));
    state.params = params;
    dialog.close();
    configure();
    if (
      state.indicators.includes("VWAP") &&
      (spans[state.interval] >= 86400 || !bars.some((b) => b.volume))
    )
      toast("Para VWAP elige un intervalo intradía con volumen.");
  };
}
function settings() {
  modal("Cuenta y ajustes");
  $("content").innerHTML =
    '<div class="accountBox"><b>' +
    esc(user) +
    '</b><small id="saveStatus">' +
    esc($("sync").textContent) +
    "</small></div>";
  const row = (t, fn) => button("content", t, fn).classList.add("option");
  row("Gráfico al iniciar · "+(windowsPM[state.startRange]?"Línea simple · "+windowsPM[state.startRange]:"Avanzado"),()=>{
    options("Gráfico al iniciar",{advanced:"Avanzado",...Object.fromEntries(Object.entries(windowsPM).map(([k,v])=>[k,"Línea simple · "+v]))},[state.startRange||"advanced"],k=>{
      state.startRange=k;switchSimple(k==="advanced"?null:k);toast("Vista inicial seleccionada");
    });
  });
  row("Proveedores de precios", providers);
  row("Cambiar tema", () => $("theme").click());
  row("Cambiar contraseña", passwordForm);
  row(demo ? "Volver a datos de mercado" : "Probar con datos simulados", () => {
    dialog.close();
    switchDemo();
  });
  row("Restaurar lista inicial", () => {
    dialog.close();
    state.watch = defaults;
    save();
    watch();
    refreshQuotes();
  });
  if (localStorage.pm2)
    row("Importar favoritos e indicadores de la versión 1.0", () => {
      try {
        const old = JSON.parse(localStorage.pm2);
        if (
          !confirm(
            "¿Sustituir la lista de seguimiento y los indicadores de esta cuenta con los de este navegador?",
          )
        )
          return;
        state.watch = old.watch
          .filter((s) => /^[A-Z0-9.^=_/-]{1,30}$/.test(s))
          .slice(0, 12);
        state.indicators = old.indicators.filter((k) =>
          Object.hasOwn(indicatorSpecs, k),
        );
        configure();
        watch();
        refreshQuotes();
        dialog.close();
      } catch {
        alert("No se pudieron leer las preferencias antiguas.");
      }
    });
  row("Cerrar sesión", async () => {
    try {
      if (
        !(await save()) &&
        !confirm("Hay cambios sin guardar. ¿Salir de todas formas?")
      )
        return;
      await api("logout", {});
      location.reload();
    } catch (e) {
      alert(e.message);
    }
  });
}
function passwordForm() {
  modal("Cambiar contraseña");
  $("content").innerHTML =
    '<form id="changePassword"><label>Contraseña actual<input name="password" type="password" autocomplete="current-password" required></label><label>Nueva contraseña<input name="newPassword" type="password" autocomplete="new-password" minlength="12" maxlength="128" placeholder="Al menos 12 caracteres" required></label><p class="muted">Se cerrarán tus otras sesiones.</p><button class="primary">Guardar contraseña</button></form>';
  $("changePassword").onsubmit = async (e) => {
    e.preventDefault();
    try {
      await api("password", Object.fromEntries(new FormData(e.target)));
      dialog.close();
      toast("Contraseña actualizada");
    } catch (err) {
      alert(err.message);
    }
  };
}
async function providers() {
  modal("Proveedores de precios");
  $("content").innerHTML =
    '<p class="muted">WS indica precios por WebSocket. El punto verde identifica un precio reciente. El resto de filas muestra el uso de los límites locales de históricos y búsquedas. Los dos servidores de Yahoo comparten presupuesto.</p><div id="providers">Consultando…</div>';
  const el = $("providers");
  try {
    const { providers } = await api("providers");
    el.innerHTML = providers
      .map(
        (p) =>
          `<div class="lineItem"><div><b>${esc(p.name)}</b><small>${esc(p.message)}</small></div><b class="${p.status === "ok" ? "up" : p.status === "error" ? "down" : "muted"}">${{ ok: "Disponible", disabled: "Sin configurar", unknown: "Sin consultar", error: "Incidencia" }[p.status] || "—"}</b></div>`,
      )
      .join("");
  } catch (e) {
    el.textContent = e.message;
  }
}
function checkedPrice(q) {
  return q && q.price > 0 && q.currency && !q.stale;
}
async function actualPrice(symbol) {
  if (!demo && ticks[symbol]) return ticks[symbol];
  const r = await api("quotes?symbols=" + encodeURIComponent(symbol));
  const q = r.quotes[symbol];
  if (!checkedPrice(q))
    throw Error(
      r.errors?.[symbol] ||
        "No se ha podido confirmar la moneda y el precio de este activo.",
    );
  return q;
}
async function alertsView() {
  modal("Alertas de precio");
  $("content").innerHTML =
    '<div class="row" id="newAlert"></div><p class="muted">La alerta se activa una sola vez cuando se cumple la condición. El servidor revisa las operaciones recientes y usa las velas de un minuto como respaldo. Los avisos se muestran dentro de PriceMarket.</p><div id="alertItems">Cargando…</div>';
  const el = $("alertItems");
  button(
    "newAlert",
    "+ Alerta para " + esc(state.symbol),
    () => createAlert(state.symbol),
    true,
  );
  button("newAlert", "Otro activo", () => search(createAlert));
  try {
    const { alerts } = await api("alerts");
    el.innerHTML = alerts.length ? "" : "<p>Aún no hay alertas.</p>";
    for (const a of alerts) {
      const item = document.createElement("div");
      item.className = "lineItem";
      item.innerHTML = `<div><b>${badge(a.symbol)}${esc(a.symbol)} ${a.direction === "above" ? "≥" : "≤"} ${fmt(a.target)} ${esc(a.currency)}</b><small class="${a.fired ? "up" : ""}">${esc(a.note || "Pendiente de comprobación")} · ${stamp(a.checked || a.created)}</small>${a.price != null ? "<small>" + fmt(a.price) + " · " + esc(a.source) + "</small>" : ""}</div><button title="Eliminar alerta">${icon("clear")}</button>`;
      item.querySelector("button").onclick = async () => {
        try {
          await api("alerts", { action: "delete", id: a.id });
          alertsView();
          pollAlerts();
        } catch (e) {
          alert(e.message);
        }
      };
      el.append(item);
    }
  } catch (e) {
    el.textContent = e.message;
  }
}
async function createAlert(symbol, suggested, currency) {
  if (demo) return alert("Sal del modo demo para configurar alertas.");
  modal("Nueva alerta · " + symbol);
  $("content").innerHTML = '<div id="createAlert">Consultando precio…</div>';
  const el = $("createAlert");
  try {
    const q = await actualPrice(symbol);
    if (!el.isConnected) return;
    el.innerHTML = `<p>Último precio disponible · ${fmt(q.price)} ${esc(q.currency)}</p><form><label>Condición<select name="direction"><option value="above">Igual o superior a</option><option value="below">Igual o inferior a</option></select></label><label>Precio en ${esc(q.currency)}<input name="target" type="number" step="any" min="0.000000000001" required></label><button class="primary">Crear alerta</button></form>`;
    if(Number.isFinite(suggested)&&suggested>0&&currency===q.currency){
      const fields=el.querySelector("form").elements;
      const target=alertLevel(symbol,suggested);
      fields.target.value=String(target);
      fields.direction.value=target<q.price?"below":"above";
    }
    el.querySelector("form").onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await api("alerts", {
          symbol,
          currency: q.currency,
          target: Number(fd.get("target")),
          direction: fd.get("direction"),
        });
        alertsView();
      } catch (err) {
        alert(err.message);
      }
    };
  } catch (e) {
    el.textContent = e.message;
  }
}
let seen = new Set();
async function pollAlerts() {
  if (document.hidden) return;
  try {
    const { alerts } = await api("alerts");
    const fired = alerts.filter((a) => a.fired);
    $("bell").classList.toggle("active", !!fired.length);
    $("bell").dataset.count = fired.length || "";
    const fresh = fired.filter((a) => !seen.has(a.id));
    if (fresh.length)
      toast("Alerta activada · " + fresh.map((a) => a.symbol).join(", "));
    seen = new Set(fired.map((a) => a.id));
    if ($("alertItems") && dialog.open) alertsView();
  } catch {}
}
pollAlerts();
setInterval(pollAlerts, 15000);

import { valuation } from "./valuation.mjs";
const palette = [
  "#859eff",
  "#33c9af",
  "#c28cfa",
  "#e7ba62",
  "#ff8097",
  "#51b6ef",
  "#ff9e74",
];
const gain = (n) =>
  n === null
    ? "—"
    : '<span class="' +
      (n >= 0 ? "up" : "down") +
      '">' +
      (n >= 0 ? "+" : "") +
      fmt(n) +
      "</span>";
function portfolio() {
  modal("Mis carteras");
  dialog.className = "large";
  const book = state.portfolios[state.active];
  $("content").innerHTML =
    `<div class="row portfolioNav"><select id="book" aria-label="Cartera">${state.portfolios.map((p, i) => '<option value="' + i + '" ' + (i === state.active ? "selected" : "") + ">" + esc(p.name) + "</option>").join("")}</select><button id="manage" title="Gestionar carteras">${icon("edit")}</button><button id="addBook" title="Nueva cartera">${icon("plus")}</button><div class="grow"></div><button class="primary" id="position">+ Añadir activo</button></div><div id="valuation"></div><p class="muted">Valor por divisa de cotización. Las ganancias son latentes y se calculan sobre el coste medio introducido. Sin conversión de divisas, dividendos ni comisiones adicionales. Los precios pueden llegar con retraso.</p>`;
  $("book").onchange = (e) => {
    state.active = Number(e.target.value);
    save();
    portfolio();
  };
  $("manage").onclick = () => manageBook(false);
  $("addBook").onclick = () => manageBook(true);
  $("position").onclick = () => search((s) => position(s));
  if (demo) {
    $("valuation").textContent = "Sal de la demo para consultar tu cartera.";
    $("position").disabled = true;
    return;
  }
  if (!book.positions.length) {
    $("valuation").innerHTML =
      '<div class="empty">' +
      icon("wallet") +
      "<h3>Añade tu primera posición</h3><p>Busca un activo e introduce la cantidad y el precio medio de compra.</p></div>";
    return;
  }
  renderValuation();
}
function manageBook(create) {
  const p = state.portfolios[state.active];
  modal(create ? "Nueva cartera" : "Gestionar cartera");
  $("content").innerHTML =
    `<form id="bookForm"><label>Nombre<input name="name" maxlength="35" placeholder="Ej. A largo plazo" value="${create ? "" : esc(p.name)}" required></label><button class="primary">Guardar</button></form><div class="row" id="bookActions"></div>`;
  $("bookForm").onsubmit = (e) => {
    e.preventDefault();
    const n = e.target.elements.namedItem("name").value.trim();
    if (!n) return;
    if (create) {
      state.portfolios.push({ name: n, positions: [] });
      state.active = state.portfolios.length - 1;
    } else p.name = n;
    save();
    portfolio();
  };
  button("bookActions", "Volver", portfolio);
  if (!create && state.portfolios.length > 1)
    button("bookActions", "Eliminar cartera", () => {
      if (!confirm("¿Eliminar esta cartera y todas sus posiciones?")) return;
      state.portfolios.splice(state.active, 1);
      state.active = 0;
      save();
      portfolio();
    }).classList.add("down");
}
async function position(symbol, index = -1) {
  const book = state.portfolios[state.active];
  if (index < 0) index = book.positions.findIndex((p) => p.symbol === symbol);
  const previous = book.positions[index];
  modal((previous ? "Editar posición" : "Añadir posición") + " · " + symbol);
  $("content").innerHTML =
    '<div id="positionForm">Comprobando cotización…</div><div id="positionActions" class="row"></div>';
  button("positionActions", "Volver", portfolio);
  if (previous)
    button("positionActions", "Eliminar posición", () => {
      if (!confirm("¿Quitar " + symbol + " de esta cartera?")) return;
      book.positions.splice(index, 1);
      save();
      portfolio();
    }).classList.add("down");
  const el = $("positionForm");
  let q;
  if (!previous) {
    try {
      q = await actualPrice(symbol);
    } catch (e) {
      el.textContent = e.message;
      return;
    }
    if (!el.isConnected) return;
  }
  const currency = previous?.currency || q.currency;
  el.innerHTML = `<p>${esc(book.name)} · ${esc(currency)}</p>
  ${q ? "<small>" + esc(q.source) + " · " + fmt(q.price) + " " + esc(currency) + " · " + stamp(q.time) + "</small>" : ""}
  <form><label>Cantidad total<input name="units" type="number" step="any" min="0.000000000001" max="100000000000000" required value="${esc(previous?.units ?? "")}" placeholder="Ej. 0,025"></label>
  <label>Precio medio de compra por unidad (${esc(currency)})<input name="average" type="number" step="any" min="0" max="100000000000000" required value="${esc(previous?.average ?? "")}"></label>
  <p id="cost"></p><button class="primary">Guardar posición</button></form>`;
  const form = el.querySelector("form");
  form.oninput = () => {
    $("cost").textContent =
      "Coste de adquisición · " +
      fmt(form.units.valueAsNumber * form.average.valueAsNumber) +
      " " +
      currency;
  };
  form.oninput();
  form.onsubmit = (e) => {
    e.preventDefault();
    const item = {
      symbol,
      currency,
      units: form.units.valueAsNumber,
      average: form.average.valueAsNumber,
    };
    if (previous) book.positions[index] = item;
    else book.positions.push(item);
    save();
    portfolio();
  };
}
async function renderValuation() {
  const el = $("valuation"),
    book = state.portfolios[state.active];
  if (
    !el ||
    !book.positions.length ||
    demo ||
    !dialog.open ||
    el.dataset.loading
  )
    return;
  el.dataset.loading = "1";
  if (!el.children.length) el.textContent = "Consultando cotizaciones…";
  const prices = {};
  for (let i = 0; i < book.positions.length; i += 12) {
    if (!el.isConnected) return;
    const symbols = book.positions.slice(i, i + 12).map((p) => p.symbol);
    try {
      Object.assign(
        prices,
        (await api("quotes?symbols=" + encodeURIComponent(symbols.join(","))))
          .quotes,
      );
    } catch {}
  }
  if (!el.isConnected) return;
  delete el.dataset.loading;
  portfolioData = { el, book, prices };
  paintPortfolio();
}
function paintPortfolio() {
  if (!portfolioData) return;
  const { el, book, prices } = portfolioData;
  if (!dialog.open || !el.isConnected || demo) return;
  const actual = { ...prices };
  for (const p of book.positions) {
    if (ticks[p.symbol]?.currency === p.currency)
      actual[p.symbol] = ticks[p.symbol];
  }
  el.innerHTML = valuation(book.positions, actual)
    .map((g) => {
      const cur = esc(g.currency);
      return `<div class="group">
      <div class="row"><small>${g.missing ? "VALOR PARCIAL" : "VALOR DE MERCADO"} · ${cur}</small><div class="grow"></div><small>${g.rows.length} ${g.rows.length === 1 ? "activo" : "activos"}</small></div>
      <div class="totals"><b>${fmt(g.value)} ${cur}</b><span>${gain(g.profit)} &nbsp; ${pct(g.percent)}</span></div>
      <small>Coste total · ${fmt(g.cost)} ${cur}</small>
      ${g.missing ? '<p class="down">Faltan precios compatibles para ' + g.missing + " posiciones. Rentabilidad y pesos pendientes.</p>" : ""}
      ${g.stale ? '<p class="down">Valor estimado con precios de respaldo en caché.</p>' : ""}
      <div class="weights">${g.rows.map((r, i) => '<span style="width:' + (r.weight || 0) + "%;background:" + palette[i % palette.length] + '"></span>').join("")}</div>
      ${g.rows
        .map(
          ({ index, p, q, value, profit, cost, weight }, i) => `
        <div class="holding">
        <button data-open="${index}"><span class="dot" style="background:${palette[i % palette.length]}"></span>${badge(p.symbol)}${esc(p.symbol)}</button>
        <div>${p.units.toLocaleString("es-ES", { maximumFractionDigits: 12 })}<small>Media · ${fmt(p.average)}</small></div>
        <div>${value === null ? "Sin cotización" : fmt(value)}<small>${value === null ? "—" : fmt(q.price) + " / ud."}</small></div>
        <div>${gain(profit)}<small>${pct(cost && profit !== null ? (profit / cost) * 100 : null)}</small></div>
        <div>${weight === null ? "—" : weight.toFixed(1) + "%"}<small>Peso</small></div>
        <button title="Editar posición" data-position="${index}">${icon("edit")}</button>
        <small class="provenance">${value === null ? "Pendiente de precio en " + cur : esc(q.source) + (q.stale ? " · Caché" : "") + (q.fallback ? " · Respaldo" : "") + (q.live ? " · En directo · " + tickTime(q) : " · Vela del " + stamp(q.time)) + (q.stale ? " · Consulta del " + stamp(q.fetchedAt) : "")}</small>
        </div>`,
        )
        .join("")}
    </div>`;
    })
    .join("");
  el.querySelectorAll("[data-position]").forEach(
    (b) =>
      (b.onclick = () => {
        const i = Number(b.dataset.position);
        position(book.positions[i].symbol, i);
      }),
  );
  el.querySelectorAll("[data-open]").forEach(
    (b) =>
      (b.onclick = () => {
        dialog.close();
        select(book.positions[Number(b.dataset.open)].symbol);
      }),
  );
}
setInterval(() => {
  if (!document.hidden) renderValuation();
}, 60000);

function tickTime(t) {
  return formatMadridClock(t.time * 1000);
}
function refreshTickers() {
  watchSummary();
  for (const b of $("list").querySelectorAll("[data-symbol]")) {
    const s = b.dataset.symbol,
      base = quotes[s],
      t = demo ? null : ticks[s];
    const q = t && (!base?.currency || base.currency === t.currency) ? t : null;
    if (!q && !b.classList.contains("streaming")) continue;
    b.classList.toggle("streaming", !!q);
    b.title = q
      ? name(s) + " · " + q.source + " · " + tickTime(q)
      : b.dataset.original;
    b.children[1].textContent = q
      ? marketFmt(s, q.price)
      : base
        ? (base.stale ? "~" : "") + marketFmt(s, base.price)
        : "—";
    if (!editing) {
      const previous = base?.previousClose;
      const change = q
        ? previous && !base.stale
          ? (q.price / previous - 1) * 100
          : null
        : base?.change;
      b.children[2].innerHTML = pct(change);
    }
  }
}
function showFeed(data, s, view, secondary) {
  if (!view || demo) return;
  if (!data) {
    const t = ticks[s],
      box = $(secondary ? "otherPrice" : "price"),
      label = $(secondary ? "otherInfo" : "source");
    if (t) {
      box.innerHTML =
        "<b>" +
        marketFmt(s, t.price) +
        "</b> <small>" +
        esc(t.currency) +
        "</small>";
      label.textContent = "En directo · " + t.source + " · " + tickTime(t);
      label.classList.add("realtime");
      if (!secondary)
        $("status").textContent = "Precio en directo · Histórico pendiente";
    } else if (label.classList.contains("realtime")) {
      label.classList.remove("realtime");
      box.textContent = "—";
      label.textContent = "Sin directo";
      if (!secondary)
        $("status").textContent = "Sin directo · Histórico pendiente";
    }
    return;
  }
  const tick = ticks[s]?.currency === data.currency ? ticks[s] : null;
  const last = data.bars.at(-1),
    price = tick?.price ?? last.close,
    base = simple&&!secondary?data.bars[0].close:data.bars.at(-2)?.close || last.open;
  if(simple&&!secondary)simpleDraw(price);
  const box = $(secondary ? "otherPrice" : "price"),
    label = $(secondary ? "otherInfo" : "source");
  const marker = tick?.price ?? null;
  if (view.marketPrice !== marker) {
    view.marketPrice = marker;
    view.draw();
  }
  if(secondary || !simple) box.innerHTML =
    "<b>" +
    marketFmt(s, price) +
    "</b> <small>" +
    esc(data.currency || "") +
    "</small> " +
    pct((price / base - 1) * 100) +
    (secondary ? "" : simple?" <small>"+windowsPM[simple]+"</small>":" <small>vs. vela ant.</small>");
  const origin =
    data.source +
    (data.fallback ? " · Respaldo" : "") +
    (data.stale ? " · Caché" : "");
  label.textContent = tick
    ? "En directo · " + tick.source + " · " + tickTime(tick)
    : origin + (secondary ? " · " + stamp(last.time) : "");
  label.classList.toggle("realtime", !!tick);
  if(!secondary&&simple&&paired){
    label.textContent="Cierres comunes · "+paired.resolution+((data.stale||paired.stale)?" · Caché":"");
    label.classList.remove("realtime");
  }
  label.title =
    "Velas de " +
    origin +
    " · " +
    stamp(last.time) +
    (tick ? " · Última operación en " + tick.source : "");
  if(!secondary&&simple&&paired){
    $("status").className=paired.stale||data.stale?"warn":"";
    $("status").textContent="Intervalos comunes · "+origin+" / "+paired.source+" · "+stamp(paired.rows.at(-1).time);
    return;
  }
  if (!secondary) {
    $("status").className = tick ? "" : "warn";
    $("status").textContent = tick
      ? "Velas · " + origin + " · " + stamp(last.time)
      : "Sin directo · " +
        (data.stale ? "Caché" : "Vela") +
        " · " +
        stamp(last.time);
  }
}
function paintTicks() {
  if (demo) return;
  showFeed(mainFeed, state.symbol, chart, false);
  showFeed(otherFeed, state.compare, comparison, true);
  refreshTickers();
  paintPortfolio();
}
function manageStream() {
  const book = state.portfolios[state.active];
  const list = [
    ...new Set(
      [
        state.symbol,
        simple?null:state.compare,
        ...book.positions.map((p) => p.symbol),
        ...state.watch,
      ].filter(Boolean),
    ),
  ].slice(0, 150);
  const key = document.hidden || demo ? "" : list.join(",");
  if (streamKey !== key) {
    stream?.close();
    streamKey = key;
    ticks = {};
    paintTicks();
    if (!key || !window.EventSource) return;
    const channel = new EventSource(
      "/api/live?symbols=" + encodeURIComponent(key),
    );
    stream = channel;
    channel.onmessage = (event) => {
      if (stream !== channel || !streamKey) return;
      const data = JSON.parse(event.data),
        now = Date.now() / 1000;
      // Use server time for price freshness and a monotonic timer for a stalled connection.
      lastEvent = performance.now();
      const before = ticks;
      ticks = Object.fromEntries(
        Object.entries(data.ticks).filter(
          ([, t]) =>
            data.now - t.time <= 15 &&
            now - t.time <= 15 &&
            Math.abs(now - data.now) < 15,
        ),
      );
      if (Object.keys(ticks).length || Object.keys(before).length) paintTicks();
    };
    channel.onerror = () => {
      if (channel === stream) {
        ticks = {};
        paintTicks();
      }
    };
  }
  if (Object.keys(ticks).length && performance.now() - lastEvent > 3500) {
    ticks = {};
    paintTicks();
  }
}
manageStream();
setInterval(manageStream, 1000);
document.addEventListener("visibilitychange", manageStream);
