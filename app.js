const ICONS = {
  dash:   '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="5" height="7"/><rect x="9" y="2" width="5" height="4"/><rect x="9" y="8" width="5" height="6"/><rect x="2" y="11" width="5" height="3"/></svg>',
  log:    '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h10v10H3z"/><path d="M5.5 6h5M5.5 8.5h5M5.5 11h3"/></svg>',
  picks:  '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2"/></svg>',
  stats:  '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13V6"/><path d="M6 13V3"/><path d="M10 13V8"/><path d="M14 13V5"/></svg>',
  leaders:'<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13h12"/><path d="M3 13V9h3v4M6.5 13V5h3v8M10 13V7h3v6"/></svg>',
  entry:  '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5h12v5H2z"/><path d="M6 5.5v5M10 5.5v5"/></svg>',
  lookup: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>',
  info:   '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M8 7v4M8 5v0.1"/></svg>',
  refresh: '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8a5 5 0 1 1-1.5-3.5"/><path d="M13 3v3h-3"/></svg>',
  moon:   '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M13 9.5A5.5 5.5 0 1 1 6.5 3a4.5 4.5 0 0 0 6.5 6.5z"/></svg>',
  sun:    '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="3"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.3 3.3l1.4 1.4M11.3 11.3l1.4 1.4M3.3 12.7l1.4-1.4M11.3 4.7l1.4-1.4"/></svg>',
  bat:    '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 13.5L11 5"/><path d="M9 3l4 4"/></svg>',
  ball:   '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="5.5"/><path d="M4.5 5.5c1.5 0.5 2.5 1.5 3 3M11.5 10.5c-1.5-0.5-2.5-1.5-3-3"/></svg>',
  lock:   '<svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7" width="9" height="6" rx="1"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>',
  warn:   '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2l6 11H2z"/><path d="M8 6.5v3.5M8 12v0.1"/></svg>'
};
function icon(name){return `<span class="icon-inline">${ICONS[name]||''}</span>`}
const SHEET_ID="1lcwCUprWZA8JWTfuI8cTGaKXZwvDmQ80E0bH3AVimkY";

const GAME_ENTRY_TIER_WEIGHTS = { SMASH: 1.5, STRONG: 1.0, LEAN: 0.7 };
const GAME_ENTRY_DEFAULT_WLB = 0.42;
const GAME_ENTRY_MIN_LEGS = 2;
const GAME_ENTRY_MAX_LEGS = 8;
const GAME_ENTRY_DEFAULT_LEGS = 5;
const GAME_ENTRY_MAX_LEGS_PER_PLAYER = 3;
const SOFT_LINE_CENTS_THRESHOLD = 5;
const SOFT_LINE_PP_THRESHOLD = 3.0;
const SOFT_LINE_MIN_AGREEMENT = 2;
const SOFT_LINE_MIN_BOOKS = 2;
const SOFT_LINE_BOOKS = ['fanduel', 'betmgm', 'espnbet'];
const MARKET_EDGE_MIN_ODDS = -250;
const METRICS=["REC","REC_YDS","TGT","RUSH_YDS","CARRIES","REC_TDS","RUSH_TDS","ANY_TD","UD_FP"];
const P_METRICS=["PASS_YDS","PASS_TDS","COMP","ATT","INT","RUSH_YDS","UD_FP"];
const SHORTLIST_TRAY_KEY="nfl-shortlist-tray";
const DRAFT_SLATE_KEY="nfl-draft-slate-v1";
const DRAFT_SLATE_WINDOW_DAYS = 10;
const CALIBRATED_TIER_FLOORS = {
  SMASH: { wlb: 0.57, roi: 0.04 },
  STRONG:{ wlb: 0.54, roi: 0.00 },
};

function loadShortlistTray(){
  try{
    const parsed=JSON.parse(localStorage.getItem(SHORTLIST_TRAY_KEY)||"[]");
    return Array.isArray(parsed)?parsed:[];
  }catch(e){return[]}
}

function loadDraftSlate(){
  try{
    const parsed=JSON.parse(localStorage.getItem(DRAFT_SLATE_KEY)||"{}");
    return{
      signature:String(parsed.signature||""),
      selectedIds:new Set(Array.isArray(parsed.selectedIds)?parsed.selectedIds.map(String):[])
    };
  }catch(e){return{signature:"",selectedIds:new Set()}}
}

const BEST_BALL_DRAFTED_KEY="nfl-bestball-drafted-v1";
const BEST_BALL_TAKEN_KEY="nfl-bestball-taken-v1";
const BEST_BALL_QUEUE_KEY="nfl-bestball-queue-v1";
const SURVIVOR_USED_KEY="nfl-survivor-used-v1";
function loadBestBallDrafted(){
  try{
    const parsed=JSON.parse(localStorage.getItem(BEST_BALL_DRAFTED_KEY)||"[]");
    return new Set(Array.isArray(parsed)?parsed.map(String):[]);
  }catch(e){return new Set()}
}
function saveBestBallDrafted(){
  try{localStorage.setItem(BEST_BALL_DRAFTED_KEY,JSON.stringify([...st.bbDrafted]))}catch(e){}
}
function loadBestBallTaken(){
  try{
    const parsed=JSON.parse(localStorage.getItem(BEST_BALL_TAKEN_KEY)||"[]");
    return new Set(Array.isArray(parsed)?parsed.map(String):[]);
  }catch(e){return new Set()}
}
function saveBestBallTaken(){
  try{localStorage.setItem(BEST_BALL_TAKEN_KEY,JSON.stringify([...st.bbTaken]))}catch(e){}
}
function loadBestBallQueue(){
  try{
    const parsed=JSON.parse(localStorage.getItem(BEST_BALL_QUEUE_KEY)||"[]");
    return new Set(Array.isArray(parsed)?parsed.map(String):[]);
  }catch(e){return new Set()}
}
function saveBestBallQueue(){
  try{localStorage.setItem(BEST_BALL_QUEUE_KEY,JSON.stringify([...st.bbQueue]))}catch(e){}
}
function loadSurvivorUsed(){
  try{
    const parsed=JSON.parse(localStorage.getItem(SURVIVOR_USED_KEY)||"[]");
    return new Set(Array.isArray(parsed)?parsed.map(v=>String(v).toUpperCase()):[]);
  }catch(e){return new Set()}
}
function saveSurvivorUsed(){
  try{localStorage.setItem(SURVIVOR_USED_KEY,JSON.stringify([...st.survivorUsed]))}catch(e){}
}

const initialDraftSlate=loadDraftSlate();
let st={
  tonight:[],gameLogs:[],splits:[],weather:[],qbSlateRows:[],schedule:[],
  pTonight:[],pGameLogs:[],pSplits:[],
  picks:[],weeklyPicks:[],picksHistory:[],props:[],allBooksProps:[],gameMarkets:[],teamRankings:[],teams:[],
  pickPerformance:[],pickPerformanceSnaps:[],statsTimeWindow:"last_30d",statsLeaderMetric:"REC",leaderMode:"final",leaderDateOffset:0,gameEntry:{selectedGame:null,legCount:GAME_ENTRY_DEFAULT_LEGS,entry:null},
  shortlistTray:loadShortlistTray(),shortlistTrayNotice:"",
  mode:"skill",
  player:"",metric:"REC",line:"",activeTab:"picks",oppFilter:"",showFullLog:false,
  playerSearch:"",playerSuggestions:[],showPlayerSugs:false,
  loading:true,error:null,dataWarnings:[],lookupError:"",loadedAt:null,latestPickDate:"",pickGuard:null,
  currentPicksAvailable:false,weeklyPicksAvailable:false,
  picksView:"picks",propsMetric:"ALL",propsSearch:"",propsTeam:"ALL",propsSort:"EDGE",propsMinHit:"0",propsMinEdge:"5",gameMarketType:"ALL",gameMarketSort:"KICKOFF",
  weeklyProjPos:"ALL",weeklyProjTeam:"ALL",
  streakFilter:"all",drafted:new Set(),slipLegs:"3",
  survivorUsed:loadSurvivorUsed(),
  draftSlate:{signature:initialDraftSlate.signature,selectedIds:initialDraftSlate.selectedIds,panelOpen:false},
  projections:[],bbPos:"ALL",bbSort:"VORP",bbHideDrafted:false,bbDrafted:loadBestBallDrafted(),bbTaken:loadBestBallTaken(),bbQueue:loadBestBallQueue(),bbSearch:"",bbTeam:"ALL",bbDraftableOnly:true,bbScoring:"half",
  lkPlayer:null,lkTeam:null,lkSelectionType:"",lkResults:[],lkQuery:"",lkSubTab:"career",lkPlayerType:"skill",
  lkCareer:null,lkYby:null,lkVsTeamStats:null,lkVsPlayerId:null,
  lkVsPlayerName:"",lkVsPlayerResults:[],lkVsPlayerStats:null,
  lkVsTeamId:null,lkLoading:{},lkTeamList:[],
  dataVersion:0,
  theme:(localStorage.getItem("nfl-dashboard-theme")||"dark")
};
function reportNonFatal(context,error,userMessage=""){
  console.warn(`⚠️ ${context}`,error);
  if(userMessage&&!st.dataWarnings.includes(userMessage))st.dataWarnings.push(userMessage);
}
function fetchOptionalSheet(name,userMessage=""){
  return fetchSheet(name).catch(error=>{
    reportNonFatal(`Optional sheet unavailable: ${name}`,error,userMessage);
    return[];
  });
}
function hasPricedSportsbookRows(rows,oddsFields){
  return (rows||[]).some(row=>oddsFields.some(field=>{
    const value=rowField(row,field);
    return value!==""&&value!==null&&value!==undefined&&String(value).trim()!=="";
  }));
}
function hasLiveSportsbookGameMarkets(rows){
  return (rows||[]).some(row=>{
    const book=String(rowField(row,"BOOK","book")).trim().toLowerCase();
    const odds=rowField(row,"ODDS","odds");
    const hasOdds=odds!==""&&odds!==null&&odds!==undefined&&String(odds).trim()!=="";
    return book!==""&&book!=="baseline"&&hasOdds;
  });
}
function visibleDataWarnings(){
  const warnings=[...(st.dataWarnings||[])];
  const hasPricedPlayerProps=hasPricedSportsbookRows(st.props,["OVER_ODDS","UNDER_ODDS","BEST_OVER_ODDS","BEST_UNDER_ODDS"]);
  const hasPricedGameMarkets=hasLiveSportsbookGameMarkets(st.gameMarkets);
  const hasLiveSportsbookMarkets=hasPricedPlayerProps||hasPricedGameMarkets;
  const activeTab=String(st.activeTab||"").toLowerCase();
  return warnings.filter(msg=>{
    if(!msg)return false;
    if(msg==="Sportsbook markets are unavailable."&&hasLiveSportsbookMarkets)return false;
    if(msg==="Starting quarterbacks are unavailable."&&activeTab==="picks")return false;
    return true;
  });
}
function renderDataWarnings(){
  const warnings=visibleDataWarnings();
  if(!warnings.length)return"";
  const visible=warnings.slice(0,2);
  const extra=warnings.length-visible.length;
  return `<div class="data-warning" role="status"><strong>Limited data:</strong> ${visible.map(esc).join(" " )}${extra?` <span>+${extra} more source${extra===1?"":"s"} unavailable.</span>`:""}<button type="button" onclick="loadAllData()">Retry</button></div>`;
}
function applyTheme(){document.body.classList.toggle("light-theme",st.theme==="light")}
function toggleTheme(){st.theme=st.theme==="light"?"dark":"light";localStorage.setItem("nfl-dashboard-theme",st.theme);applyTheme();render()}

let derived={
  version:-1,
  skillLogsByName:new Map(),
  qbLogsByName:new Map(),
  propsByName:new Map(),
  tonightByName:new Map(),
  pTonightByName:new Map(),
  latestPickDate:"",
  latestPickRun:0,
  picksByNameLatest:new Map(),
  memo:new Map()
};

function resetDerived(){
  derived={
    version:-1,
    skillLogsByName:new Map(),
    qbLogsByName:new Map(),
    propsByName:new Map(),
    tonightByName:new Map(),
    pTonightByName:new Map(),
    latestPickDate:"",
    latestPickRun:0,
    picksByNameLatest:new Map(),
    memo:new Map()
  };
}

function indexRowsByName(rows,nameKey){
  const map=new Map();
  for(const row of rows||[]){
    const key=normalizePlayerName(row?.[nameKey]);
    if(!key)continue;
    if(!map.has(key))map.set(key,[]);
    map.get(key).push(row);
  }
  return map;
}

function ensureDerived(){
  if(derived.version===st.dataVersion)return;
  resetDerived();
  derived.version=st.dataVersion;
  derived.skillLogsByName=indexRowsByName(st.gameLogs,"player_name");
  derived.qbLogsByName=indexRowsByName(st.pGameLogs,"player_name");
  for(const logs of derived.skillLogsByName.values())logs.sort((a,b)=>(b.game_date||"").localeCompare(a.game_date||""));
  for(const logs of derived.qbLogsByName.values())logs.sort((a,b)=>(b.game_date||"").localeCompare(a.game_date||""));
  derived.propsByName=indexRowsByName(st.props,"PLAYER_NAME");
  for(const row of st.tonight||[]){
    const key=normalizePlayerName(row?.player_name);
    if(key&&!derived.tonightByName.has(key))derived.tonightByName.set(key,row);
  }
  for(const row of st.pTonight||[]){
    const key=normalizePlayerName(row?.player_name);
    if(key&&!derived.pTonightByName.has(key))derived.pTonightByName.set(key,row);
  }
  const allDates=[...new Set((st.picks||[]).map(p=>normalizeDate(rowField(p,"DATE"))).filter(Boolean))].sort();
  derived.latestPickDate=allDates.length?allDates[allDates.length-1]:"";
  const sameDatePicks=(st.picks||[]).filter(p=>normalizeDate(rowField(p,"DATE"))===derived.latestPickDate);
  derived.latestPickRun=sameDatePicks.length?Math.max(...sameDatePicks.map(p=>toNum(rowField(p,"RUN_NUMBER")))):0;
  for(const p of st.picks||[]){
    const key=normalizePlayerName(p?.player);
    if(!key)continue;
    if(normalizeDate(rowField(p,"DATE"))===derived.latestPickDate && toNum(rowField(p,"RUN_NUMBER"))===derived.latestPickRun && !derived.picksByNameLatest.has(key)){
      derived.picksByNameLatest.set(key,p);
    }
  }
}

function getMemo(key,build){
  ensureDerived();
  const memoKey=`${st.dataVersion}:${key}`;
  if(derived.memo.has(memoKey))return derived.memo.get(memoKey);
  const value=build();
  derived.memo.set(memoKey,value);
  return value;
}

function getPlayerLogs(name,isP){
  ensureDerived();
  const key=normalizePlayerName(name);
  return (isP?derived.qbLogsByName:derived.skillLogsByName).get(key)||[];
}

function getTonightPlayerRow(name,isP){
  ensureDerived();
  const key=normalizePlayerName(name);
  return (isP?derived.pTonightByName:derived.tonightByName).get(key)||null;
}

function cleanRows(rows){
  if(!rows||!rows.length)return rows;
  return rows.map(row=>{
    const clean={};
    for(const[k,v]of Object.entries(row)){
      const ck=k.replace(/^\uFEFF/,'').replace(/[\u200B-\u200D\uFEFF]/g,'').trim();
      clean[ck]=v;
    }
    return clean;
  });
}

function normalizeKeys(rows){
  if(!rows||!rows.length)return rows;
  return rows.map(row=>{
    const clean={};
    for(const[k,v]of Object.entries(row)){
      const trimmed=String(k||'')
        .replace(/^\uFEFF/,'')
        .replace(/[\u200B-\u200D\uFEFF]/g,'')
        .trim();
      clean[trimmed]=v;
    }
    return clean;
  });
}

function canonicalFieldKey(key){
  return String(key||"")
    .replace(/^\uFEFF/,'')
    .replace(/[\u200B-\u200D\uFEFF]/g,'')
    .trim()
    .replace(/([a-z0-9])([A-Z])/g,'$1_$2')
    .replace(/[^A-Za-z0-9]+/g,'_')
    .replace(/^_+|_+$/g,'')
    .toLowerCase();
}

function rowField(row,...names){
  if(!row)return "";
  for(const name of names){
    if(Object.prototype.hasOwnProperty.call(row,name))return row[name];
  }
  const lookup={};
  for(const [key,value] of Object.entries(row)){
    const ck=canonicalFieldKey(key);
    if(ck&&!Object.prototype.hasOwnProperty.call(lookup,ck))lookup[ck]=value;
  }
  for(const name of names){
    const ck=canonicalFieldKey(name);
    if(Object.prototype.hasOwnProperty.call(lookup,ck))return lookup[ck];
  }
  return "";
}

// Asking gviz for a tab that does not exist returns HTTP 200 containing the
// FIRST sheet's data — it does not 404. Without a check, every missing tab
// silently loads the wrong rows, which is worse than an error because nothing
// looks broken. Column fingerprints aren't enough either: Schedule and Games
// share game_id, so an overlap would false-pass. The engine therefore stamps
// every tab with a `_tab` sentinel column naming itself, and we verify it.
function verifyTabIdentity(name,rows,fields){
  if(!rows.length)return;
  // Fail CLOSED. The engine stamps _tab on every tab it writes, so a missing
  // sentinel means we were served something else — most likely the first sheet
  // via the gviz fallback, or a tab written by an older engine build. Returning
  // early here would silently accept exactly the wrong data we're guarding
  // against, which is how "every tab has 272 rows" happens.
  if(!fields||!fields.includes("_tab")){
    throw new Error(`Unverifiable sheet "${name}": no _tab sentinel. Re-run the engine.`);
  }
  const got=String(rows[0]._tab||"").trim();
  if(got!==name){
    throw new Error(`Wrong sheet: asked for "${name}", got "${got}" (tab likely missing)`);
  }
}

function fetchSheet(name,attempt=1){
  return new Promise((res,rej)=>{
    const url=`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(name)}&cacheBust=${Date.now()}_${attempt}`;
    fetch(url,{cache:"no-store"})
    .then(r=>{
      if(!r.ok){console.error(`❌ Sheet fetch failed: ${name} (${r.status})`);throw new Error(`Failed: ${name} (${r.status})`)}
      return r.text()
    })
    .then(text=>{
      if(!text||!text.trim())throw new Error(`Empty response: ${name}`);
      Papa.parse(text,{header:true,skipEmptyLines:true,dynamicTyping:true,complete:r=>{
        try{verifyTabIdentity(name,r.data,r.meta.fields)}catch(e){rej(e);return}
        console.log(`✅ ${name}: ${r.data.length} rows, cols: ${r.meta.fields?.slice(0,5).join(', ')}...`);
        res(r.data);
      },error:e=>{console.error(`❌ Parse error: ${name}`,e);rej(e)}});
    })
    .catch(e=>{
      console.error(`❌ Fetch error: ${name} (attempt ${attempt})`,e);
      if(attempt<3){
        setTimeout(()=>fetchSheet(name,attempt+1).then(res).catch(rej),300*attempt);
      }else{
        rej(new Error(`Sheet load failed: ${name}`));
      }
    });
  });
}

const toNum=v=>parseFloat(v)||0;
function outsToIPStr(outs){const w=Math.floor(outs/3);const r=outs%3;return r===0?w+".0":w+"."+r;}
const clearsPropLine=(v,l,lean="OVER")=>lean==="UNDER"?v<l:v>l;
const barColor=(v,l,lean="OVER")=>!l?"var(--accent)":v===l?"var(--push)":clearsPropLine(v,l,lean)?"var(--over)":"var(--under)";
const avgColor=(v,l,lean="OVER")=>!l?"var(--accent)":clearsPropLine(v,l,lean)?"var(--accent)":"#f97316";
const esc=s=>{if(!s)return"";return String(s).replace(/[&<>'"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[t]))};
const fmtOdds=v=>{if(!v&&v!==0)return"—";v=parseInt(v);return v>0?`+${v}`:`${v}`};
function cleanName(v){return String(v||"").trim()}
function normalizeDate(val){
  const s=String(val||"").trim();
  if(!s)return"";
  if(/^\d{4}-\d{2}-\d{2}$/.test(s))return s;
  if(/^\d{4}\/\d{2}\/\d{2}$/.test(s))return s.replace(/\//g,"-");
  const mdy=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if(mdy){const[,m,d,y]=mdy;return`${y}-${String(m).padStart(2,"0")}-${String(d).padStart(2,"0")}`;}
  const parsed=new Date(s);
  if(!Number.isNaN(parsed.getTime()))return`${parsed.getFullYear()}-${String(parsed.getMonth()+1).padStart(2,"0")}-${String(parsed.getDate()).padStart(2,"0")}`;
  return s;
}
function fmtNowEastern(){
  return new Date().toLocaleString("en-US",{timeZone:"America/New_York",month:"2-digit",day:"2-digit",year:"numeric",hour:"numeric",minute:"2-digit",hour12:true}).replace(",","") + " EST";
}
function parseStartMs(v){
  if(!v)return null;
  const d=new Date(v);
  return Number.isNaN(d.getTime())?null:d.getTime();
}
function scheduleRowStartMs(row){
  const fullStart=rowField(row,"commence_time","start_time");
  const parsedFull=parseStartMs(fullStart);
  if(Number.isFinite(parsedFull))return parsedFull;
  const gameDate=String(rowField(row,"game_date","GAME_DATE","gameday","GAME_DAY","date","DATE")||"").trim();
  const gameTime=String(rowField(row,"game_time","GAME_TIME")||"").trim();
  if(gameDate&&gameTime){
    const combined=parseEasternTimestamp(`${gameDate} ${gameTime}`);
    if(Number.isFinite(combined))return combined;
  }
  const parsedTimeOnly=parseStartMs(gameTime);
  return Number.isFinite(parsedTimeOnly)?parsedTimeOnly:null;
}
function getScheduleRow(team,opp){
  const t=String(team||"").trim().toUpperCase();
  const o=String(opp||"").trim().toUpperCase();
  if(!t||!o||!Array.isArray(st.schedule))return null;
  return st.schedule.find(r=>{
    const home=String(rowField(r,"home_abbr")).trim().toUpperCase();
    const away=String(rowField(r,"away_abbr")).trim().toUpperCase();
    return (home===t&&away===o)||(home===o&&away===t);
  })||null;
}
function getScheduleStartMs(team,opp){
  const row=getScheduleRow(team,opp)||{};
  return scheduleRowStartMs(row);
}
function getLockInfo(name,isP){
  const row=getTonightPlayerRow(name,!!isP)||{};
  const startMs=getScheduleStartMs(rowField(row,"team_abbr"),rowField(row,"opp_abbr_tonight","tonight_opp","opp_abbr"));
  return{started:!!(startMs&&Date.now()>=startMs),startMs,row};
}
function isPickStarted(pick,isP){
  const startMs=scheduleRowStartMs(pick);
  if(Number.isFinite(startMs))return Date.now()>=startMs;
  const gameDate=String(rowField(pick,"GAME_DATE")||"").trim();
  if(/^\d{4}-\d{2}-\d{2}$/.test(gameDate)&&gameDate<entryTodayISO())return true;
  return getLockInfo(rowField(pick,"player"),isP).started;
}
function lockBadge(name,isP){
  return getLockInfo(name,isP).started?`<span class="locked-badge">${icon('lock')}LOCKED</span>`:"";
}
function isTruthyFlag(v){return v===true||v===1||String(v||"").trim().toUpperCase()==="TRUE"}
function getSampleFlags(name,isP){
  const row=getTonightPlayerRow(name,!!isP)||{};
  return{
    returning:isTruthyFlag(rowField(row,"RETURNING")),
    limited:isTruthyFlag(rowField(row,"LIMITED_SAMPLE")),
    l5Games:toNum(rowField(row,"L5_GAMES_PLAYED")),
    gamesLast7d:toNum(rowField(row,"GAMES_LAST_7D"))
  };
}
function riskBadges(name,isP,{showLimited=true}={}){
  const f=getSampleFlags(name,isP);const out=[];
  if(f.returning)out.push(`<span class="risk-badge risk-returning">${icon('warn')}RETURNING</span>`);
  if(showLimited&&f.limited)out.push(`<span class="risk-badge risk-limited">${icon('warn')}LIMITED SAMPLE</span>`);
  return out.join("");
}
function pickFooterStatus(locked,flags){
  const states=[];
  if(locked)states.push("LOCKED");
  if(flags.returning)states.push("RETURNING");
  if(flags.limited)states.push("LIMITED SAMPLE");
  return states.length?`<div class="pick-footer"><span class="pick-footer-status">${states.join(" · ")}</span></div>`:"";
}
function normalizePlayerName(name){
  return cleanName(name).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’'`\.]/g,'').replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim();
}
function normalizePropMetric(metric){
  const m=String(metric||"").trim().toUpperCase().replace(/\s+/g,"");
  return m==="BATTER_SO"?"SO":m;
}
function isQuarterbackProp(metric,name=""){
  const key=normalizePropMetric(metric);
  if(["PASS_YDS","PASS_TDS","COMP","ATT","INT"].includes(key))return true;
  if(["P_SO","P_ER","P_BB","P_H","P_OUTS","SO","ER","IP","IP_OUTS"].includes(key))return true;
  if(!name)return false;
  const hasQb=!!getTonightPlayerRow(name,true);
  const hasSkill=!!getTonightPlayerRow(name,false);
  return hasQb&&!hasSkill;
}
function propTypeLabel(metric){
  const m=normalizePropMetric(metric);
  const labels={
    REC:"Receptions",
    REC_YDS:"Receiving Yards",
    REC_TDS:"Receiving Touchdowns",
    RUSH_YDS:"Rushing Yards",
    RUSH_TDS:"Rushing Touchdowns",
    CARRIES:"Carries",
    TGT:"Targets",
    ANY_TD:"Anytime Touchdown",
    UD_FP:"Underdog Fantasy Points",
    PASS_YDS:"Passing Yards",
    PASS_TDS:"Passing Touchdowns",
    COMP:"Completions",
    ATT:"Attempts",
    INT:"Interceptions"
  };
  return labels[m]||m.replace(/_/g," ");
}
function isGameMarketMetric(metric){
  return ["SPREAD","MONEYLINE","TOTAL"].includes(normalizePropMetric(metric));
}
function gameMarketTypeLabel(marketType){
  const key=String(marketType||"").trim().toUpperCase();
  return {
    SPREAD:"Spread",
    MONEYLINE:"Moneyline",
    TOTAL:"Game Total"
  }[key]||key.replace(/_/g," ");
}
function gameMarketTypeShortLabel(marketType){
  const key=String(marketType||"").trim().toUpperCase();
  return {
    SPREAD:"Spreads",
    MONEYLINE:"Moneylines",
    TOTAL:"Totals"
  }[key]||gameMarketTypeLabel(key);
}
function gameMarketKickoffMs(row){
  const raw=String(rowField(row,"KICKOFF")||"").trim();
  if(!raw)return null;
  const parsed=new Date(raw);
  return Number.isNaN(parsed.getTime())?null:parsed.getTime();
}
function gameMarketDisplayTime(row){
  const ms=gameMarketKickoffMs(row);
  if(!Number.isFinite(ms))return String(rowField(row,"KICKOFF")||"Kickoff TBD").trim()||"Kickoff TBD";
  return new Date(ms).toLocaleString("en-US",{
    month:"short",day:"numeric",hour:"numeric",minute:"2-digit",
    timeZone:"America/New_York",timeZoneName:"short"
  });
}
function gameMarketOddsLabel(odds){
  return odds===""||odds==null?"Baseline line":fmtOdds(odds);
}
function gameMarketSelectionText(row){
  return String(rowField(row,"SELECTION")||"—").trim()||"—";
}
function normalizeLeanText(lean){
  const l=String(lean||"").trim().toUpperCase();
  return l==="FADE"?"UNDER":l;
}
function pickDisplaySelection(pk){
  return String(rowField(pk,"display_selection","DISPLAY_SELECTION","player","PLAYER_NAME")||"").trim();
}
function pickDisplayLine(pk){
  const explicit=rowField(pk,"display_line","DISPLAY_LINE");
  if(explicit!==undefined&&explicit!==null&&String(explicit).trim()!=="")return String(explicit).trim();
  const line=rowField(pk,"line","DK_LINE");
  return line===undefined||line===null?"":String(line).trim();
}
function normalizeConfidence(conf){
  const v=cleanName(conf).toUpperCase();
  return v==="SMASH"||v==="STRONG"||v==="LEAN"?v:"LEAN";
}
function selectionMethodLabel(method){
  const key=String(method||"").trim().toUpperCase();
  return {
    VALIDATED_MODEL:"Model estimate",
    GEMINI:"AI reviewed",
    MARKET_MODEL:"Market model",
  }[key]||key.replace(/_/g," ").toLowerCase().replace(/\b\w/g,ch=>ch.toUpperCase());
}
function teamMarketEdgeLabel(pk){
  const metric=normalizePropMetric(rowField(pk,"prop_type"));
  const edge=Number(rowField(pk,"MODEL_EDGE_SCORE","MODEL_EV_PCT"));
  if(!Number.isFinite(edge))return "Opening board";
  if(metric==="MONEYLINE")return `${edge.toFixed(1)} win-probability points`;
  if(metric==="SPREAD")return `${edge.toFixed(1)} points vs spread`;
  if(metric==="TOTAL")return `${edge.toFixed(1)} points from opener`;
  return `${edge.toFixed(1)} edge`;
}
function teamMarketSummary(pk){
  const metric=normalizePropMetric(rowField(pk,"prop_type"));
  const modelProb=Number(rowField(pk,"MODEL_HIT_RATE"));
  const marketProb=Number(rowField(pk,"IMPLIED_PROBABILITY"));
  const fairOdds=Number.isFinite(modelProb)?impliedToAmerican(modelProb):null;
  const bookOdds=rowField(pk,"PICK_ODDS");
  if(metric==="MONEYLINE"&&Number.isFinite(modelProb)&&Number.isFinite(marketProb)){
    return `${(modelProb*100).toFixed(0)}% model win odds vs ${(marketProb*100).toFixed(0)}% market${fairOdds!==null?` · fair ${fmtOdds(fairOdds)}`:""}`;
  }
  if(metric==="SPREAD"&&fairOdds!==null&&bookOdds!==""&&bookOdds!=null){
    return `Book ${fmtOdds(bookOdds)} vs fair ${fmtOdds(fairOdds)} on the selected side`;
  }
  if(metric==="TOTAL"){
    return Number.isFinite(Number(rowField(pk,"MODEL_EDGE_SCORE","MODEL_EV_PCT")))
      ?`${teamMarketEdgeLabel(pk)} backs this total move`
      :"Opening-total signal";
  }
  return String(rowField(pk,"rationale")||"").trim()||"Current preseason market signal";
}
function tierClassForConfidence(conf){
  const key=normalizeConfidence(conf);
  return key==="SMASH"?"smash":key==="STRONG"?"strong":"lean";
}
function oddsMetaText(odds){
  return odds!==""&&odds!==null&&odds!==undefined?fmtOdds(odds):"price pending";
}
function teamMarketTags(pk){
  const metric=normalizePropMetric(rowField(pk,"prop_type"));
  const tags=[selectionMethodLabel(rowField(pk,"SELECTION_METHOD")||"VALIDATED_MODEL"),propTypeLabel(metric)];
  const conf=normalizeConfidence(rowField(pk,"confidence"));
  if(conf)tags.push(conf==="STRONG"?"Strong conviction":"Lean only");
  if(metric==="MONEYLINE")tags.push("Win probability edge");
  if(metric==="SPREAD")tags.push("Spread cushion");
  if(metric==="TOTAL")tags.push("Opening total move");
  return [...new Set(tags)];
}
function aiAgreesWithBet(aiPick,betLikeObject){
  if(!aiPick||!betLikeObject)return false;
  return normalizePlayerName(rowField(aiPick,"player","PLAYER_NAME"))===normalizePlayerName(rowField(betLikeObject,"name","player","PLAYER_NAME"))
    && normalizePropMetric(rowField(aiPick,"prop_type","METRIC"))===normalizePropMetric(rowField(betLikeObject,"metric","prop_type","METRIC"))
    && normalizeLeanText(rowField(aiPick,"lean"))===normalizeLeanText(rowField(betLikeObject,"lean"));
}
function easternTodayISO(){return new Date().toLocaleDateString('en-CA',{timeZone:'America/New_York'})}
function getPickGuard(latestDate,picksCount){
  const tonightCount=st.mode==="qb"?st.pTonight.length:st.tonight.length;
  if(!tonightCount)return null;
  const today=easternTodayISO();
  const weeklySnapshot=st.weeklyPicks||[];
  const currentRows=latestDate
    ?(st.picks||[]).filter(p=>normalizeDate(rowField(p,"DATE"))===latestDate&&toNum(rowField(p,"RUN_NUMBER"))===getLatestPickRun())
    :(st.picks||[]);
  const currentPlayerPickCount=currentRows.filter(p=>!isGameMarketMetric(rowField(p,"prop_type"))).length;
  if(!picksCount){
    // A nearest-game-day board can legitimately be empty while the weekly board is healthy.
    if(weeklySnapshot.length)return null;
    return st.props.length
      ?{level:"warn",text:"Engine issue — model picks are missing or incomplete for this week's slate."}
      :{level:"info",text:"No model picks for this week yet. Props may still be loading."};
  }
  if(latestDate&&latestDate!==today)return{level:"warn",text:`Showing stale model picks from ${latestDate}. Engine may be incomplete.`};
  if(st.props.length&&currentPlayerPickCount===0)return{level:"warn",text:"Player props are live, but current picks are still preseason team markets. Run the engine again."};
  if(picksCount<3&&st.props.length>=12)return{level:"warn",text:`Model picks look incomplete for this week (${picksCount} loaded).`};
  return null;
}
function renderPickGuard(guard){
  if(!guard)return"";
  const border=guard.level==="warn"?"var(--warn)":"var(--ink-muted)";
  const text=guard.level==="warn"?"#fcd34d":"var(--ink-1)";
  return `<div class="section" style="margin-bottom:12px"><div class="card" style="border-left:3px solid ${border}"><div style="font-size:var(--t-xs);color:${text};font-weight:600">${esc(guard.text)}</div></div></div>`;
}
function parseEasternTimestamp(value){
  const raw=String(value||"").trim();
  if(!raw)return null;
  const match=raw.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?\s*(?:EST|EDT)?$/i);
  if(match){
    let hour=Number(match[4]);
    const ampm=(match[7]||"").toUpperCase();
    if(ampm==="PM"&&hour<12)hour+=12;
    if(ampm==="AM"&&hour===12)hour=0;
    const wallUtc=Date.UTC(Number(match[1]),Number(match[2])-1,Number(match[3]),hour,Number(match[5]),Number(match[6]||0));
    const probe=new Date(wallUtc);
    const easternParts=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(probe);
    const part=type=>Number(easternParts.find(p=>p.type===type)?.value||0);
    const represented=Date.UTC(part("year"),part("month")-1,part("day"),part("hour"),part("minute"),part("second"));
    return wallUtc+(wallUtc-represented);
  }
  const parsed=new Date(raw);
  return Number.isNaN(parsed.getTime())?null:parsed.getTime();
}
function latestDataTimestamp(rows,fields=["LAST_UPDATED"]){
  let latest=null;
  for(const row of rows||[]){
    for(const field of fields){
      const ms=parseEasternTimestamp(rowField(row,field));
      if(ms!==null&&(latest===null||ms>latest))latest=ms;
    }
  }
  return latest;
}
function freshnessAgeLabel(ms){
  if(ms===null)return"No data";
  const minutes=Math.max(0,Math.round((Date.now()-ms)/60000));
  if(minutes<2)return"just now";
  if(minutes<60)return`${minutes}m ago`;
  const hours=Math.round(minutes/60);
  if(hours<24)return`${hours}h ago`;
  return`${Math.round(hours/24)}d ago`;
}
function freshnessSignal(label,rows,{warnHours,staleHours,fields=["LAST_UPDATED"]}){
  const ms=latestDataTimestamp(rows,fields);
  if(ms===null)return{label,level:"missing",value:"No data"};
  const ageHours=Math.max(0,(Date.now()-ms)/3600000);
  const level=ageHours>=staleHours?"stale":ageHours>=warnHours?"warn":"fresh";
  return{label,level,value:freshnessAgeLabel(ms)};
}
function getModelFreshness(){
  const latestDate=getLatestPickDate(),latestRun=getLatestPickRun();
  const currentPicks=(st.picks||[]).filter(p=>normalizeDate(rowField(p,"DATE"))===latestDate&&toNum(rowField(p,"RUN_NUMBER"))===latestRun);
  const healthPicks=currentPicks.length?currentPicks:(st.weeklyPicks||[]);
  return[
    freshnessSignal(currentPicks.length?"Model picks":"Weekly picks",healthPicks,{warnHours:8,staleHours:20,fields:["LAST_UPDATED","RUN_TIME"]}),
    freshnessSignal("Sportsbook markets",st.props,{warnHours:3,staleHours:8}),
    freshnessSignal("Skill-player logs",st.gameLogs,{warnHours:18,staleHours:36,fields:["LAST_UPDATED","_generated_at"]}),
    freshnessSignal("QB logs",st.pGameLogs,{warnHours:18,staleHours:36,fields:["LAST_UPDATED","_generated_at"]}),
  ];
}
function renderModelFreshness(){
  return `<div class="model-tape-strip">${getModelFreshness().map(signal=>`<div class="model-tape-item ${signal.level}"><div class="model-tape-label">${esc(signal.label)}</div><div class="model-tape-value"><span class="freshness-dot"></span>${esc(signal.value)}</div></div>`).join("")}</div>`;
}
function compactRunTime(value){
  const ms=parseEasternTimestamp(value);
  if(ms===null)return value?String(value):"Time unavailable";
  return new Date(ms).toLocaleString("en-US",{
    timeZone:"America/New_York",month:"short",day:"numeric",
    hour:"numeric",minute:"2-digit",hour12:true
  });
}
function getModelRunHealth(rows,target=14){
  const picks=rows||[];
  if(!picks.length)return[
    {label:"Engine run",value:"No snapshot",meta:"Waiting for current picks",level:"missing"},
    {label:"Snapshot",value:"0 picks",meta:"No active cohort",level:"missing"},
    {label:"Playable",value:"0",meta:"No slate-ready picks",level:"missing"},
    {label:"Validated / research",value:"0 / 0",meta:"No selections",level:"missing"},
    {label:"Gemini delivery",value:"No output",meta:`Target ${target} reviewed picks`,level:"missing"},
  ];
  const runNumber=Math.max(...picks.map(p=>toNum(rowField(p,"RUN_NUMBER"))||0));
  const runTime=picks.map(p=>rowField(p,"RUN_TIME")||rowField(p,"LAST_UPDATED")).find(Boolean);
  const playable=picks.filter(p=>String(rowField(p,"RECOMMENDATION_STATUS")).trim().toUpperCase()==="PLAYABLE").length;
  const research=picks.filter(p=>String(rowField(p,"RECOMMENDATION_STATUS")).trim().toUpperCase()==="RESEARCH").length;
  const validated=picks.filter(p=>String(rowField(p,"SELECTION_METHOD")||rowField(p,"CONSENSUS_TAG")).toUpperCase().includes("VALIDATED")).length;
  const backfills=picks.filter(p=>{
    const text=`${rowField(p,"CONSENSUS_TAG")} ${rowField(p,"rationale")} ${rowField(p,"reasoning")}`.toUpperCase();
    return text.includes("BACKFILL");
  }).length;
  const geminiReviewed=Math.max(0,picks.length-validated);
  const deliveryLevel=geminiReviewed>=target?"good":backfills?"warn":"missing";
  const deliveryValue=geminiReviewed>=target?`${geminiReviewed}/${target} met`:`${geminiReviewed}/${target}`;
  const deliveryMeta=backfills?`${backfills} validated backfill${backfills===1?"":"s"}`:"No backfill required";
  return[
    {label:"Engine run",value:runNumber?`#${runNumber}`:"Current",meta:compactRunTime(runTime),level:"good"},
    {label:"Snapshot",value:`${picks.length} picks`,meta:"Complete current cohort",level:picks.length?"good":"missing"},
    {label:"Playable",value:String(playable),meta:`${picks.length?Math.round(playable/picks.length*100):0}% of snapshot`,level:playable?"good":"warn"},
    {label:"Research only",value:String(research),meta:"Excluded from shortlist; review reasons below",level:""},
    {label:"Selection source",value:validated===picks.length?"Quantitative model":`${validated} model / ${geminiReviewed} other`,meta:"No minimum pick quota",level:""},
  ];
}
function renderModelRunHealth(rows,target=14){
  return `<div class="model-tape-strip health">${getModelRunHealth(rows,target).map(item=>`<div class="model-tape-item ${item.level||""}"><div class="model-tape-label">${esc(item.label)}</div><div class="model-tape-value">${esc(item.value)}</div><div class="model-tape-meta">${esc(item.meta)}</div></div>`).join("")}</div>`;
}

// NFL app: no live combo markets currently depend on the old baseball combos.
// Keep the hook in place so the scoring helpers remain generic without carrying
// around dormant MLB market definitions.
const COMBO_STATS={};

function getMetricVal(g,m){
  if(COMBO_STATS[m])return COMBO_STATS[m].reduce((s,k)=>s+toNum(g[k]),0);
  if(m==="ANY_TD")return toNum(rowField(g,"rushing_tds","RUSH_TDS"))+toNum(rowField(g,"receiving_tds","REC_TDS"));
  return toNum(rowField(g,m,propToLogCol(m)));
}
function getRollingVal(row,prefix,m){
  if(COMBO_STATS[m])return COMBO_STATS[m].reduce((s,k)=>s+toNum(row[`${prefix}${k}`]),0);
  return toNum(row[`${prefix}${m}`]);
}

function hasLogs(name,isP){return getPlayerLogs(name,isP).length>0}
function getProps(name){if(!name||!st.props.length)return[];ensureDerived();return derived.propsByName.get(normalizePlayerName(name))||[]}
function getLatestPickDate(){ensureDerived();return derived.latestPickDate}
function getLatestPickRun(){ensureDerived();return derived.latestPickRun}
function getActivePicks(){const latestDate=getLatestPickDate(),latestRun=getLatestPickRun();return (st.picks||[]).filter(p=>normalizeDate(rowField(p,"DATE"))===latestDate&&toNum(rowField(p,"RUN_NUMBER"))===latestRun)}
function getPick(name){if(!name||!st.picks.length)return null;ensureDerived();return derived.picksByNameLatest.get(normalizePlayerName(name))||null}

function firstValidPlayer(arr){
  if(!arr||!arr.length)return "";
  for(let i=0;i<Math.min(arr.length,30);i++){
    const row=arr[i];if(!row)continue;
    const n=row.player_name;
    if(n&&String(n).trim().length>1)return String(n).trim();
  }
  const first=arr[0];if(!first)return "";
  const key=Object.keys(first).find(k=>k.replace(/[^a-zA-Z_]/g,'').toLowerCase()==="player_name"||k.includes("player_name"));
  if(key){
    for(let i=0;i<Math.min(arr.length,30);i++){
      const v=arr[i]?.[key];
      if(v&&String(v).trim().length>1)return String(v).trim();
    }
  }
  console.warn("⚠️ Could not find player_name. Keys:",Object.keys(first).slice(0,5));
  return "";
}

let _restoring=false;
function saveFocus(){const el=document.activeElement;if(el&&el.id)return{id:el.id,pos:el.selectionStart,val:el.value};return null}
function restoreFocus(f){if(!f)return;const el=document.getElementById(f.id);if(el){_restoring=true;el.focus();if(f.val!==undefined)el.value=f.val;if(el.setSelectionRange&&f.pos!==undefined)try{el.setSelectionRange(f.pos,f.pos)}catch(e){}_restoring=false}}

function switchTab(t){st.activeTab=t==="gamelog"?"dashboard":t;render()}
function switchMode(m){
  st.mode=m;
  st.metric=m==="qb"?"PASS_YDS":"REC";
  st.line="";st.oppFilter="";st.showFullLog=false;st.playerSearch="";st.playerSuggestions=[];st.showPlayerSugs=false;
  const src=m==="qb"?st.pTonight:st.tonight;
  st.player=firstValidPlayer(src);
  console.log(`Mode → ${m}, default player: "${st.player}", source has ${src.length} entries`);
  render();
}
function switchPicksView(v){st.picksView=v;render()}
function toggleSurvivorTeam(team){
  const key=String(team||"").trim().toUpperCase();
  if(!key)return;
  if(st.survivorUsed.has(key))st.survivorUsed.delete(key);
  else st.survivorUsed.add(key);
  saveSurvivorUsed();
  render();
}
function setPropsMetric(m){st.propsMetric=m;render()}
function setPropsTeam(v){st.propsTeam=v;render()}
function setPropsSort(v){st.propsSort=v;render()}
function setPropsMinHit(v){st.propsMinHit=v;render()}
function setPropsMinEdge(v){st.propsMinEdge=v;render()}
function setGameMarketType(v){st.gameMarketType=v;render()}
function setGameMarketSort(v){st.gameMarketSort=v;render()}
function setWeeklyProjPos(v){st.weeklyProjPos=v;render()}
function setWeeklyProjTeam(v){st.weeklyProjTeam=String(v||"ALL");render()}
function getTeamRanking(teamAbbr){
  const target=String(teamAbbr||"").trim().toUpperCase();
  if(!target)return null;
  return (st.teamRankings||[]).find(row=>String(rowField(row,"TEAM_ABBR","team_abbr")||"").trim().toUpperCase()===target)||null;
}
function getTeamMeta(teamAbbr){
  const target=String(teamAbbr||"").trim().toUpperCase();
  if(!target)return null;
  return (st.teams||[]).find(row=>String(rowField(row,"team_abbr","TEAM_ABBR")||"").trim().toUpperCase()===target)||null;
}
function ordinalRank(value){
  const n=Math.round(toNum(value));
  if(!n)return"—";
  const mod100=n%100;
  const suffix=mod100>=11&&mod100<=13?"th":n%10===1?"st":n%10===2?"nd":n%10===3?"rd":"th";
  return`${n}${suffix}`;
}
function teamRankValue(row,valueKey,rankKey,{digits=2,suffix="",direction="most"}={}){
  if(!row)return"—";
  const raw=rowField(row,valueKey);
  const value=raw===""||raw===null||raw===undefined?NaN:Number(raw);
  const shown=Number.isFinite(value)?value.toFixed(digits):"—";
  const rank=ordinalRank(rowField(row,rankKey));
  return`${shown}${suffix}${rank!=="—"?` · ${rank} ${direction}`:""}`;
}
function teamDisplayName(teamAbbr){
  const abbr=String(teamAbbr||"").trim().toUpperCase();
  const meta=getTeamMeta(abbr);
  const row=getTeamRanking(abbr);
  return String(rowField(meta,"team_name","TEAM_NAME","TEAM")||rowField(row,"TEAM","TEAM_NAME","team_name")||abbr).trim();
}
function teamLogoUrl(teamAbbr){
  const meta=getTeamMeta(teamAbbr);
  return String(rowField(meta,"team_logo_espn","TEAM_LOGO_ESPN","team_logo")||"").trim();
}
function teamNickName(teamAbbr){
  const meta=getTeamMeta(teamAbbr);
  return String(rowField(meta,"team_nick","TEAM_NICK")||teamDisplayName(teamAbbr)||teamAbbr).trim();
}
function renderTeamLogo(teamAbbr,{size="sm",label="",className=""}={}){
  const abbr=String(teamAbbr||"").trim().toUpperCase();
  const logo=teamLogoUrl(abbr);
  const title=label||teamDisplayName(abbr)||abbr;
  if(logo)return `<img class="team-logo ${size}${className?` ${className}`:""}" src="${esc(logo)}" alt="${esc(title)} logo" loading="lazy"/>`;
  return `<span class="team-logo ${size} fallback${className?` ${className}`:""}" aria-label="${esc(title)}">${esc(abbr||"?")}</span>`;
}
function teamPairForRow(row){
  const away=String(rowField(row,"AWAY_TEAM","away_team","away_abbr")||"").trim().toUpperCase();
  const home=String(rowField(row,"HOME_TEAM","home_team","home_abbr")||"").trim().toUpperCase();
  if(away||home)return {away,home};
  const game=String(rowField(row,"GAME","game")||"").trim().toUpperCase();
  const match=game.match(/^([A-Z]{2,4})\s*@\s*([A-Z]{2,4})$/);
  return match?{away:match[1],home:match[2]}:{away:"",home:""};
}
function renderTeamLogoStack(awayTeam,homeTeam){
  const away=String(awayTeam||"").trim().toUpperCase();
  const home=String(homeTeam||"").trim().toUpperCase();
  return `<div class="team-logo-stack" aria-hidden="true">${renderTeamLogo(away,{size:"xs"})}${renderTeamLogo(home,{size:"xs",className:"stacked"})}</div>`;
}
function playerHeadshotUrl(name){
  const key=normalizePlayerName(name);
  if(!key)return "";
  for(const row of [...(st.tonight||[]),...(st.pTonight||[]),...(st.projections||[])]){
    const rowName=normalizePlayerName(rowField(row,"player_name","player_display_name","PLAYER_NAME"));
    if(rowName===key){
      const url=String(rowField(row,"headshot_url","HEADSHOT_URL")||"").trim();
      if(url)return url;
    }
  }
  return "";
}
function playerInitials(name){
  const parts=String(name||"").trim().split(/\s+/).filter(Boolean);
  return (parts[0]?.[0]||"")+(parts.at(-1)?.[0]||"")||"?";
}
function renderPlayerHeadshot(name,{size="sm",className=""}={}){
  const url=playerHeadshotUrl(name);
  const classes=`player-headshot ${size}${className?` ${className}`:""}`;
  const fallback=`<span class="player-headshot-fallback">${esc(playerInitials(name))}</span>`;
  if(!url)return `<span class="${classes}" aria-label="${esc(name)}">${fallback}</span>`;
  return `<span class="${classes}" aria-label="${esc(name)}"><img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove();this.nextElementSibling.hidden=false"/><span class="player-headshot-fallback" hidden>${esc(playerInitials(name))}</span></span>`;
}
function optionalRowNumber(row,key){
  const raw=rowField(row,key);
  if(raw===null||raw===undefined||raw==="")return null;
  const value=Number(raw);
  return Number.isFinite(value)?value:null;
}

function compactPct(value,{digits=0,signed=false}={}){
  const n=Number(value);
  if(!Number.isFinite(n))return "—";
  const shown=(n*100).toFixed(digits);
  return `${signed&&n>0?"+":""}${shown}%`;
}
function compactSignedNumber(value,{digits=1}={}){
  const n=Number(value);
  if(!Number.isFinite(n))return "—";
  return `${n>0?"+":""}${n.toFixed(digits)}`;
}
function formatLookupStat(value,{digits=1,suffix=""}={}){
  const n=Number(value);
  if(!Number.isFinite(n))return "—";
  return `${n.toFixed(digits)}${suffix}`;
}
function formatLookupDate(value){
  const normalized=normalizeDate(value);
  if(!normalized)return "Upcoming";
  const parsed=new Date(`${normalized}T12:00:00`);
  return Number.isNaN(parsed.getTime())
    ? normalized
    : parsed.toLocaleDateString("en-US",{month:"short",day:"numeric"});
}
function formatLookupGame(team,opp){
  const t=String(team||"").trim().toUpperCase();
  const o=String(opp||"").trim().toUpperCase();
  if(!t&&!o)return "No matchup loaded";
  return o?`${t} vs ${o}`:t;
}
function lookupTeamMap(){
  return getMemo("lookupTeamMap",()=>{
    const map=new Map();
    const add=(abbr,name,row=null)=>{
      const key=String(abbr||"").trim().toUpperCase();
      if(!key)return;
      const current=map.get(key)||{abbr:key,name:key,row:null};
      if(name&&(!current.name||current.name===current.abbr))current.name=String(name).trim();
      if(row&&!current.row)current.row=row;
      map.set(key,current);
    };
    (st.teams||[]).forEach(row=>{
      add(rowField(row,"team_abbr","TEAM_ABBR"),
          rowField(row,"team_name","TEAM_NAME","team_nick","TEAM_NICK"),
          row);
    });
    (st.teamRankings||[]).forEach(row=>{
      add(rowField(row,"TEAM_ABBR","team_abbr"),
          rowField(row,"TEAM","TEAM_NAME","team_name"),
          row);
    });
    (st.schedule||[]).forEach(row=>{
      add(rowField(row,"home_abbr","home_team","home_team_abbr"),
          rowField(row,"home_team_name","home_team_full_name","home_team"));
      add(rowField(row,"away_abbr","away_team","away_team_abbr"),
          rowField(row,"away_team_name","away_team_full_name","away_team"));
    });
    (st.projections||[]).forEach(row=>{
      add(rowField(row,"team_now","team"),rowField(row,"team_now","team"));
    });
    return map;
  });
}
function lookupTeams(){
  return [...lookupTeamMap().values()].sort((a,b)=>a.abbr.localeCompare(b.abbr));
}
function lookupPlayers(){
  return getMemo("lookupPlayers",()=>{
    const map=new Map();
    const touch=(name,patch={})=>{
      const clean=cleanName(name);
      const key=normalizePlayerName(clean);
      if(!key)return null;
      const current=map.get(key)||{key,name:clean,team:"",pos:"",projection:null,slate:null,qbSlate:null,pick:null,propsCount:0};
      if(clean&&!current.name)current.name=clean;
      Object.assign(current,patch);
      if(!current.team)current.team=patch.team||"";
      if(!current.pos)current.pos=patch.pos||"";
      map.set(key,current);
      return current;
    };
    (st.projections||[]).forEach(row=>{
      touch(rowField(row,"player_display_name"),{
        projection:row,
        team:String(rowField(row,"team_now","team_prior")||""),
        pos:String(rowField(row,"position")||"")
      });
    });
    (st.tonight||[]).forEach(row=>{
      touch(rowField(row,"player_name"),{
        slate:row,
        team:String(rowField(row,"team_abbr")||""),
        pos:String(rowField(row,"pos","position")||"")
      });
    });
    (st.pTonight||[]).forEach(row=>{
      touch(rowField(row,"player_name"),{
        qbSlate:row,
        team:String(rowField(row,"team_abbr")||""),
        pos:String(rowField(row,"pos","position")||"QB")
      });
    });
    (st.props||[]).forEach(row=>{
      const entry=touch(rowField(row,"PLAYER_NAME"));
      if(entry)entry.propsCount=(entry.propsCount||0)+1;
    });
    (st.picks||[]).forEach(row=>{
      touch(rowField(row,"player"),{pick:row});
    });
    return [...map.values()]
      .filter(player=>player.name)
      .sort((a,b)=>{
        const aProj=toNum(rowField(a.projection,"vorp","proj_ppr"));
        const bProj=toNum(rowField(b.projection,"vorp","proj_ppr"));
        if(aProj!==bProj)return bProj-aProj;
        return a.name.localeCompare(b.name);
      });
  });
}
function lookupPlayerByName(name){
  const key=normalizePlayerName(name);
  return lookupPlayers().find(player=>player.key===key)||null;
}
function lookupRecentLogs(name,isQb){
  return [...getPlayerLogs(name,!!isQb)].sort((a,b)=>{
    const seasonDiff=toNum(rowField(b,"season"))-toNum(rowField(a,"season"));
    if(seasonDiff)return seasonDiff;
    return toNum(rowField(b,"week"))-toNum(rowField(a,"week"));
  });
}
function lookupSearchResults(query){
  const q=normalizePlayerName(query);
  if(q.length<2)return [];
  const players=lookupPlayers().map(player=>{
    const name=normalizePlayerName(player.name);
    const team=normalizePlayerName(player.team);
    const pos=normalizePlayerName(player.pos);
    let score=0;
    if(name===q)score+=120;
    else if(name.startsWith(q))score+=80;
    else if(name.includes(q))score+=55;
    if(team===q)score+=28;
    else if(team.startsWith(q))score+=18;
    if(pos===q)score+=10;
    score+=Math.min(20,toNum(rowField(player.projection,"vorp")));
    return {...player,kind:"player",score};
  }).filter(result=>result.score>0);
  const teams=lookupTeams().map(team=>{
    const abbr=normalizePlayerName(team.abbr);
    const name=normalizePlayerName(team.name);
    let score=0;
    if(abbr===q)score+=110;
    else if(name.startsWith(q))score+=75;
    else if(name.includes(q)||abbr.startsWith(q))score+=50;
    return {...team,kind:"team",score};
  }).filter(result=>result.score>0);
  return [...players,...teams]
    .sort((a,b)=>b.score-a.score||String(a.name||a.abbr).localeCompare(String(b.name||b.abbr)))
    .slice(0,10);
}
function lookupTeamPlayers(teamAbbr){
  const target=String(teamAbbr||"").trim().toUpperCase();
  if(!target)return [];
  return lookupPlayers()
    .filter(player=>String(player.team||"").trim().toUpperCase()===target)
    .sort((a,b)=>toNum(rowField(b.projection,"proj_ppr","vorp"))-toNum(rowField(a.projection,"proj_ppr","vorp")))
    .slice(0,8);
}
function lookupNextGame(teamAbbr){
  const target=String(teamAbbr||"").trim().toUpperCase();
  if(!target)return null;
  const games=(st.schedule||[]).filter(row=>{
    const home=String(rowField(row,"home_abbr")).trim().toUpperCase();
    const away=String(rowField(row,"away_abbr")).trim().toUpperCase();
    return home===target||away===target;
  }).sort((a,b)=>{
    const aDate=parseStartMs(rowField(a,"game_date","gameday","game_time","gametime"))||0;
    const bDate=parseStartMs(rowField(b,"game_date","gameday","game_time","gametime"))||0;
    return aDate-bDate;
  });
  return games[0]||null;
}

function getDingerBoard(){
  return getMemo("dingerBoard",()=>{
  const rows=[];
  for(const p of st.tonight){
    const name=p.player_name;if(!name)continue;
    const logs=getPlayerLogs(name,false);
    if(!logs.length)continue;
    const tdByGame=logs.map(g=>toNum(rowField(g,"rushing_tds","RUSH_TDS"))+toNum(rowField(g,"receiving_tds","REC_TDS")));
    const totalTds=tdByGame.reduce((s,v)=>s+v,0);
    const gamesPlayed=logs.length;
    const tdRate=gamesPlayed>0?tdByGame.filter(v=>v>0).length/gamesPlayed:0;
    const l5Td=gamesPlayed?tdByGame.slice(0,5).reduce((s,v)=>s+v,0)/Math.min(5,gamesPlayed):0;
    const l10Td=gamesPlayed?tdByGame.slice(0,10).reduce((s,v)=>s+v,0)/Math.min(10,gamesPlayed):0;
    const targets=toNum(rowField(p,"targets","TGT","L5_TGT","Seas_TGT"));
    const carries=toNum(rowField(p,"carries","CARRIES","L5_CARRIES","Seas_CARRIES"));
    const targetShare=toNum(rowField(p,"target_share","TARGET_SHARE"));
    const snapPct=toNum(rowField(p,"snap_pct","SNAP_PCT","offense_pct"));
    const usageScore=(targets*2.2)+(carries*1.6)+(targetShare*25)+(snapPct*15);
    const tdProp=(st.props||[]).find(pr=>normalizePlayerName(pr.PLAYER_NAME)===normalizePlayerName(name)&&normalizePropMetric(pr.METRIC)==="ANY_TD")
      ||(st.props||[]).find(pr=>normalizePlayerName(pr.PLAYER_NAME)===normalizePlayerName(name)&&["REC_TDS","RUSH_TDS"].includes(normalizePropMetric(pr.METRIC)));
    const tdMetric=tdProp?normalizePropMetric(tdProp.METRIC):"ANY_TD";
    const dkLine=tdProp?tdProp.DK_LINE:null;
    const overOdds=tdProp?parseInt(tdProp.OVER_ODDS)||null:null;
    let score=0;
    score+=tdRate*55;
    score+=l5Td*22;
    score+=l10Td*12;
    score+=totalTds*2;
    score+=usageScore;
    if(overOdds&&overOdds<0)score+=10;
    if(overOdds&&overOdds>0&&overOdds<=200)score+=5;
    const legacyScore=score;
    const modelEdgeScore=optionalRowNumber(p,"ANY_TD_EDGE_SCORE");
    const modelOpponentAdjustment=optionalRowNumber(p,"ANY_TD_OPP_ADJ");
    score=modelEdgeScore===null?legacyScore:modelEdgeScore;
    rows.push({
      name,team:p.team_abbr||"",opp:p.opp_abbr_tonight||"",venue:p.venue_tonight||"",
      tdMetric,totalTds,tdRate,gamesPlayed,l5Td,l10Td,
      targets,carries,targetShare,snapPct,
      modelOpponentAdjustment,
      dkLine,overOdds,score
    });
  }
  rows.sort((a,b)=>b.score-a.score);
  return rows.slice(0,30);
  });
}

function getKsBoard(){
  return getMemo("ksBoard",()=>{
  const rows=[];
  const leaguePassYards=(st.teamRankings||[])
    .map(row=>optionalRowNumber(row,"passing_yards"))
    .filter(value=>value!==null&&value>0);
  const leaguePassYardsAvg=leaguePassYards.length
    ?leaguePassYards.reduce((sum,value)=>sum+value,0)/leaguePassYards.length
    :null;
  for(const p of st.pTonight){
    const name=p.player_name;if(!name)continue;
    const logs=getPlayerLogs(name,true);
    if(!logs.length)continue;
    const most=logs[0]||{};
    const passYardsByGame=logs.map(g=>toNum(rowField(g,"passing_yards","PASS_YDS")));
    const attemptsByGame=logs.map(g=>toNum(rowField(g,"attempts","ATT")));
    const totalPassYards=passYardsByGame.reduce((s,v)=>s+v,0);
    const totalAttempts=attemptsByGame.reduce((s,v)=>s+v,0);
    const gamesStarted=logs.length;
    if(gamesStarted===0)continue;
    const passYardsPerStart=totalPassYards/gamesStarted;
    const attemptsPerStart=totalAttempts/gamesStarted;
    const l3PassYds=passYardsByGame.slice(0,3).reduce((s,v)=>s+v,0)/Math.min(3,gamesStarted);
    const l7PassYds=passYardsByGame.slice(0,7).reduce((s,v)=>s+v,0)/Math.min(7,gamesStarted);
    const seasonBaseline=toNum(rowField(most,"Seas_PASS_YDS"))||passYardsPerStart;
    const projectedPassYards=(seasonBaseline*0.5)+(l7PassYds*0.3)+(l3PassYds*0.2);
    const opponentRanking=getTeamRanking(p.opp_abbr_tonight);
    const opponentPassYards=optionalRowNumber(opponentRanking,"passing_yards");
    const hasMatchupRate=opponentPassYards!==null&&opponentPassYards>0&&Number.isFinite(leaguePassYardsAvg)&&leaguePassYardsAvg>0;
    const matchupFactor=hasMatchupRate
      ?Math.max(0.82,Math.min(1.18,opponentPassYards/leaguePassYardsAvg))
      :1;
    const adjustedProjection=projectedPassYards*matchupFactor;
    const projectionAdjustment=adjustedProjection-projectedPassYards;
    const modelEdgeScore=optionalRowNumber(p,"PASS_YDS_EDGE_SCORE");
    const modelOpponentAdjustment=optionalRowNumber(p,"PASS_YDS_OPP_ADJ");
    const passProp=(st.props||[]).find(pr=>normalizePlayerName(pr.PLAYER_NAME)===normalizePlayerName(name)&&normalizePropMetric(pr.METRIC)==="PASS_YDS");
    const dkLine=passProp?passProp.DK_LINE:null;
    const overOdds=passProp?parseInt(passProp.OVER_ODDS)||null:null;
    let score=0;
    score+=passYardsPerStart*0.08;
    score+=attemptsPerStart*1.5;
    score+=l3PassYds*0.05;
    score+=l7PassYds*0.03;
    if(dkLine&&passYardsPerStart>parseFloat(dkLine))score+=8;
    if(overOdds&&overOdds<0)score+=5;
    const legacyScore=score;
    score=modelEdgeScore===null?legacyScore:modelEdgeScore;
    if(dkLine&&Number.isFinite(parseFloat(dkLine))){
      score+=(adjustedProjection-parseFloat(dkLine))*3;
    }
    rows.push({
      name,team:p.team_abbr||"",opp:p.opp_abbr_tonight||"",
      venue:p.venue_tonight||"",hand:p.throws||p.player_hand||"?",
      totalPassYards,attemptsPerStart,passYardsPerStart,gamesStarted,
      l3PassYds,l7PassYds,seasonBaseline,projectedPassYards,adjustedProjection,projectionAdjustment,
      opponentPassYards:hasMatchupRate?opponentPassYards:null,
      modelOpponentAdjustment,
      dkLine,overOdds,score
    });
  }
  rows.sort((a,b)=>b.score-a.score);
  return rows.slice(0,15);
  });
}

// ═══ +EV ENGINE ═══
function impliedProb(odds){
  if(!odds&&odds!==0)return null;
  const o=parseInt(odds);if(isNaN(o))return null;
  return o<0?Math.abs(o)/(Math.abs(o)+100):100/(o+100);
}
function computeMedian(arr){const vals=(arr||[]).map(Number).filter(Number.isFinite).sort((a,b)=>a-b);if(!vals.length)return null;const mid=Math.floor(vals.length/2);return vals.length%2?vals[mid]:(vals[mid-1]+vals[mid])/2}
function impliedToAmerican(p){const prob=Number(p);if(!Number.isFinite(prob)||prob<=0||prob>=1)return null;return prob>=0.5?Math.round(-100*prob/(1-prob)):Math.round(100*(1-prob)/prob)}
function americanCentsDiff(odds1,odds2){const a=parseInt(odds1),b=parseInt(odds2);if(!Number.isFinite(a)||!Number.isFinite(b))return null;return Math.abs(a-b)}

function getHitRate(name,metric,line,isP){
  const logs=getPlayerLogs(name,isP);
  if(logs.length<3)return null;
  const ln=parseFloat(line);if(isNaN(ln))return null;
  const combo=COMBO_STATS[metric];
  let over=0,under=0,push=0;
  for(const g of logs){
    const val=combo
      ?combo.reduce((s,k)=>s+toNum(rowField(g,k,propToLogCol(k))),0)
      :metric==="P_OUTS"
        ?toNum(g.IP_OUTS)
        :metric==="ANY_TD"
          ?toNum(rowField(g,"rushing_tds","RUSH_TDS"))+toNum(rowField(g,"receiving_tds","REC_TDS"))
          :toNum(rowField(g,metric,propToLogCol(metric)));
    if(val>ln)over++;
    else if(val<ln)under++;
    else push++;
  }
  const nonPush=over+under;
  return{
    overRate:nonPush?over/nonPush:0,
    underRate:nonPush?under/nonPush:0,
    pushRate:logs.length?push/logs.length:0,
    over,under,push,nonPush,total:logs.length
  };
}

function propToLogCol(metric){
  if(COMBO_STATS[metric])return metric;
  const map={
    H:"H",TB:"TB",HR:"HR",RBI:"RBI",R:"R",SB:"SB",BB:"BB","1B":"1B","2B":"2B",Batter_SO:"SO",
    REC:"receptions",REC_YDS:"receiving_yards",REC_TDS:"receiving_tds",
    RUSH_YDS:"rushing_yards",RUSH_TDS:"rushing_tds",CARRIES:"carries",
    TGT:"targets",ANY_TD:"rushing_tds",UD_FP:"fantasy_points_ppr",
    PASS_YDS:"passing_yards",PASS_TDS:"passing_tds",COMP:"completions",
    ATT:"attempts",INT:"passing_interceptions",
    P_SO:"SO",P_H:"H",P_BB:"BB",P_ER:"ER",P_OUTS:"P_OUTS"
  };
  return map[metric]||metric;
}

function isQuarterbackMarket(metric,name=""){return isQuarterbackProp(metric,name)}
function isActionableMarketEdgeSide(metric,lean,odds){
  if(metric==="HR"&&lean!=="OVER")return false;
  const price=Number(odds);
  return Number.isFinite(price)&&price>=MARKET_EDGE_MIN_ODDS;
}

function getMarketEdges(){
  return getConvictionLegs();
}
function getHistoricalMarketEdgesLegacy(){
  return getMemo("marketEdges",()=>{
  if(!st.props.length)return[];
  const bets=[];
  for(const p of st.props){
    const name=p.PLAYER_NAME;if(!name)continue;
    const metric=p.METRIC;
    const line=parseFloat(p.DK_LINE);if(isNaN(line))continue;
    const overOdds=parseInt(p.OVER_ODDS);
    const underOdds=parseInt(p.UNDER_ODDS);
    if(isNaN(overOdds)&&isNaN(underOdds))continue;

    const logCol=propToLogCol(metric);
    const isP=isQuarterbackMarket(metric,name);
    const hr=getHitRate(name,logCol,line,isP);
    if(!hr||hr.total<3||!hr.nonPush)continue;

    const overIP=impliedProb(overOdds);
    const underIP=impliedProb(underOdds);

    let overEdge=null,underEdge=null;
    if(overIP!==null)overEdge=hr.overRate-overIP;
    if(underIP!==null)underEdge=hr.underRate-underIP;

    const candidates=[];
    if(overEdge!==null&&isActionableMarketEdgeSide(metric,"OVER",overOdds))candidates.push({lean:"OVER",edge:overEdge,odds:overOdds,ip:overIP,hitRate:hr.overRate});
    if(underEdge!==null&&isActionableMarketEdgeSide(metric,"UNDER",underOdds))candidates.push({lean:"UNDER",edge:underEdge,odds:underOdds,ip:underIP,hitRate:hr.underRate});
    if(!candidates.length)continue;
    candidates.sort((a,b)=>b.edge-a.edge||b.hitRate-a.hitRate);
    const {lean,edge,odds,ip,hitRate}=candidates[0];

    const pT=getTonightPlayerRow(name,false)||getTonightPlayerRow(name,true)||{};

    const flags=getSampleFlags(name,isP);
    bets.push({
      name,metric,line,lean,edge,odds,
      impliedProb:ip,hitRate,
      hits:lean==="OVER"?hr.over:hr.under,
      total:hr.nonPush,
      team:pT.team_abbr||"",
      opp:pT.opp_abbr_tonight||"",
      pitcher:pT.opp_pitcher_name||"",
      hand:pT.opp_pitcher_hand||"",
      dkLine:p.DK_LINE,
      overOdds:p.OVER_ODDS,
      underOdds:p.UNDER_ODDS,
      prop:p,
      isP,
      teamSlot:`${pT.team_abbr||""}${isP?":P":":B"}`,
      returning:flags.returning,
      limitedSample:flags.limited
    });
  }
  bets.sort((a,b)=>(a.returning===b.returning?b.edge-a.edge:(a.returning?1:-1)));
  return bets;
  });
}

// ═══ SMART SLIP GENERATOR ═══
function compareModelCandidates(a,b){
  return b.edge-a.edge||b.total-a.total||a.name.localeCompare(b.name);
}
function getConvictionLegs(){
  // The public shortlist and slips are downstream of the production pick
  // board. Do not reconstruct candidates from raw historical line-clear
  // rates here: that was an uncalibrated parallel model.
  const shortlistPicks=(st.weeklyPicks&&st.weeklyPicks.length)?st.weeklyPicks:(st.picks||[]);
  const latestDate=getLatestPickDate();
  const latestRun=getLatestPickRun();
  const activePickRows=shortlistPicks===st.picks
    ?shortlistPicks.filter(pk=>normalizeDate(rowField(pk,"DATE"))===latestDate&&toNum(rowField(pk,"RUN_NUMBER"))===latestRun)
    :shortlistPicks;
  const streakMap=new Map();
  try{
    const streaks=getStreaks();
    streaks.forEach(s=>{const k=`${normalizePlayerName(s.player)}|${normalizePropMetric(s.stat)}`;streakMap.set(k,s)});
  }catch(e){reportNonFatal("Slip streak enrichment unavailable; continuing without streak context.",e)}

  const legs=[];
  for(const pick of activePickRows){
    if(String(rowField(pick,"SELECTION_METHOD")).toUpperCase()!=="VALIDATED_MODEL")continue;
    if(isGameMarketMetric(rowField(pick,"prop_type")))continue;
    const name=String(rowField(pick,"player")||"").trim();
    const metric=normalizePropMetric(rowField(pick,"prop_type"));
    const lean=normalizeLeanText(rowField(pick,"lean"));
    const odds=toNum(rowField(pick,"PICK_ODDS"));
    const edge=toNum(rowField(pick,"MODEL_EV_PCT"))/100;
    const hitRate=toNum(rowField(pick,"MODEL_HIT_RATE"));
    const impliedProb=toNum(rowField(pick,"MARKET_PROBABILITY")||rowField(pick,"IMPLIED_PROBABILITY"));
    const total=toNum(rowField(pick,"EVIDENCE_GAMES"));
    const team=String(rowField(pick,"team")||"").trim();
    const opp=String(rowField(pick,"opponent")||"").trim();
    const recommendationStatus=String(rowField(pick,"RECOMMENDATION_STATUS")||"").toUpperCase();
    if(!name||!metric||!lean||!Number.isFinite(odds)||!Number.isFinite(edge)||edge<=0||!Number.isFinite(hitRate)||hitRate<=0||hitRate>=1||!Number.isFinite(impliedProb)||impliedProb<=0||impliedProb>=1||!Number.isFinite(total)||total<=0)continue;
    const isP=isQuarterbackProp(metric,name);
    if(isPickStarted(pick,isP))continue;
    const flags=getSampleFlags(name,isP);
    const nl=normalizePlayerName(name);
    let streakScore=0;
    const logCol=propToLogCol(metric);
    const sk=`${nl}|${normalizePropMetric(logCol)}`;
    const streak=streakMap.get(sk);
    if(streak){
      if(streak.streak>=7)streakScore=3;
      else if(streak.streak>=5)streakScore=2;
      else if(streak.streak>=3)streakScore=1;
    }
    const evScore=Math.min(edge*40,10);
    const reliabilityScore=Math.min(total/12,2);
    const probabilityScore=hitRate>=0.58?2:hitRate>=0.54?1:0;
    const conviction=edge;
    const signals=["Model estimate"];

    const scheduleRow=getScheduleRow(team,opp)||{};
    const gameTotal=toNum(scheduleRow.over_under||scheduleRow.game_total);
    const gameKey=[team,opp].sort().join("|");
    legs.push({name,metric,lean,odds,edge,hitRate,impliedProb,total,team,opp,dkLine:String(rowField(pick,"line")||""),prop:pick,isP,returning:flags.returning,limitedSample:flags.limited,conviction,evScore,selectionMethod:"VALIDATED_MODEL",recommendationStatus,streakScore,reliabilityScore,probabilityScore,signals,hasAI:false,aiConfidence:"VALIDATED",hasAIConflict:false,lineupRisk:false,hasStreak:!!streak,streakLength:streak?.streak||0,teamSlot:`${team}${isP?":P":":B"}`,gameTotal,gameKey});
  }
  legs.sort(compareModelCandidates);
  return legs;
}

function getShortlistMatchupEvidence(leg){
  const opponent=getTeamRanking(leg.opp);
  if(!opponent)return `${leg.opp||"Opponent"} profile available on player page`;
  const offense=getTeamRanking(leg.team);
  const split=["RUSH_YDS","RUSH_TDS","CARRIES"].includes(leg.metric)?"rush":"pass";
  const offRank=toNum(rowField(offense||{},`off_${split}_rank`));
  const defRank=toNum(rowField(opponent,`def_${split}_rank`));
  if(offRank&&defRank)return `${leg.team} ${split} offense #${offRank} vs ${leg.opp} ${split} defense #${defRank}`;
  if(["PASS_YDS","PASS_TDS","COMP","ATT"].includes(leg.metric))return `${leg.opp} pass defense ${teamRankValue(opponent,"passing_yards","passing_yards_rank",{digits:1,direction:"allowed"})}`;
  if(["RUSH_YDS","CARRIES","ANY_TD"].includes(leg.metric))return `${leg.opp} rush defense ${teamRankValue(opponent,"rushing_yards","rushing_yards_rank",{digits:1,direction:"allowed"})}`;
  if(["REC","REC_YDS","TGT"].includes(leg.metric))return `${leg.opp} coverage unit ${teamRankValue(opponent,"passing_yards","passing_yards_rank",{digits:1,direction:"allowed"})}`;
  if(leg.metric==="UD_FP")return `${leg.opp} overall defense ${teamRankValue(opponent,leg.isP?"passing_yards":"rushing_yards",leg.isP?"passing_yards_rank":"rushing_yards_rank",{digits:1,direction:"allowed"})}`;
  return `${leg.opp} profile available on player page`;
}

function getShortlistOpponentEffect(leg){
  const modelAdjustment=optionalRowNumber(leg.prop,"MATCHUP_PROB_ADJ");
  if(modelAdjustment!==null){
    const effect=modelAdjustment*100*(leg.lean==="UNDER"?-1:1);
    const label=effect>=1?"Favorable matchup":effect<=-1?"Tough matchup":"Neutral matchup";
    return{effect,label};
  }
  const source=(leg.isP?st.pTonight:st.tonight).find(row=>normalizePlayerName(row.player_name)===normalizePlayerName(leg.name));
  if(!source)return null;
  const raw=getPropOpponentAdjustment(source,leg.metric);
  if(raw===null)return null;
  const effect=leg.lean==="UNDER"?-raw:raw;
  const label=effect>=2?"Favorable matchup":effect<=-2?"Tough matchup":"Neutral matchup";
  return{effect,label};
}

function getTonightShortlist(){
  return getMemo("tonightShortlist",()=>{
    const qualified=getConvictionLegs().filter(leg=>
      leg.recommendationStatus==="PLAYABLE"&&
      leg.edge>0&&
      leg.total>0&&
      !!leg.team&&
      !!leg.opp&&
      !leg.returning&&
      !leg.limitedSample&&
      !leg.hasAIConflict&&
      !leg.lineupRisk
    );
    const bestByPlayer=new Map();
    for(const leg of qualified){
      const key=normalizePlayerName(leg.name);
      const current=bestByPlayer.get(key);
      if(!current||compareModelCandidates(leg,current)<0)bestByPlayer.set(key,leg);
    }
    return [...bestByPlayer.values()]
      .map(leg=>({...leg,opponentEffect:getShortlistOpponentEffect(leg)}))
      .sort(compareModelCandidates);
  });
}

function shortlistLegKey(item){return`${normalizePlayerName(item.name)}|${normalizePropMetric(item.metric)}|${item.dkLine}|${item.lean}`}
function currentShortlistSlateKey(){return getLatestPickDate()||"current"}
function persistShortlistTray(){localStorage.setItem(SHORTLIST_TRAY_KEY,JSON.stringify(st.shortlistTray||[]))}
function getActiveShortlistTray(){
  const slateKey=currentShortlistSlateKey();
  const active=(st.shortlistTray||[]).filter(item=>item.slateKey===slateKey);
  if(active.length!==(st.shortlistTray||[]).length){st.shortlistTray=active;persistShortlistTray()}
  return active;
}
function isInShortlistTray(row){const key=shortlistLegKey(row);return getActiveShortlistTray().some(item=>shortlistLegKey(item)===key)}
function toggleShortlistTray(name,metric,line,lean){
  const row=getTonightShortlist().find(item=>normalizePlayerName(item.name)===normalizePlayerName(name)&&normalizePropMetric(item.metric)===normalizePropMetric(metric)&&String(item.dkLine)===String(line)&&item.lean===lean);
  if(!row)return;
  const items=getActiveShortlistTray();
  const key=shortlistLegKey(row);
  const existing=items.findIndex(item=>shortlistLegKey(item)===key);
  if(existing>=0){items.splice(existing,1);st.shortlistTray=items;st.shortlistTrayNotice="";persistShortlistTray();render();return}
  if(items.some(item=>normalizePlayerName(item.name)===normalizePlayerName(row.name))){st.shortlistTrayNotice=`${row.name} already has a leg in the tray.`;render();return}
  if(items.length>=8){st.shortlistTrayNotice="The tray is capped at eight legs.";render();return}
  const book=String(rowField(row.prop,"PICK_BOOK")||"");
  items.push({slateKey:currentShortlistSlateKey(),name:row.name,metric:row.metric,dkLine:row.dkLine,lean:row.lean,odds:row.odds,book:book?formatBookName(book):"Book unavailable",edge:row.edge,hitRate:row.hitRate,team:row.team,opp:row.opp,isP:row.isP});
  st.shortlistTray=items;st.shortlistTrayNotice="";persistShortlistTray();render();
}
function removeShortlistTrayLeg(key){st.shortlistTray=getActiveShortlistTray().filter(item=>shortlistLegKey(item)!==key);st.shortlistTrayNotice="";persistShortlistTray();render()}
function clearShortlistTray(){st.shortlistTray=[];st.shortlistTrayNotice="";persistShortlistTray();render()}
function shortlistTrayCopyText(items){
  return`NFL Research List — ${items.length} selections\n${items.map((item,index)=>`${index+1}. ${item.name} — ${propTypeLabel(item.metric)} ${item.lean} ${item.dkLine} (${fmtOdds(item.odds)}, ${item.book}; captured price)`).join("\n")}\nSaved selections, not a sportsbook ticket. Recheck availability, injuries and prices. No combined payout is quoted.\nBuilt ${new Date().toLocaleString()}`;
}
function copyShortlistTray(){
  const items=getActiveShortlistTray();if(!items.length)return;
  const text=shortlistTrayCopyText(items);
  const done=()=>{window.__shortlistTrayCopied=true;render();setTimeout(()=>{window.__shortlistTrayCopied=false;render()},1200)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done).catch(()=>entryShowCopyFallback(text));
  else entryShowCopyFallback(text);
}
function renderShortlistTray(){
  const items=getActiveShortlistTray();
  if(!items.length)return`<aside class="shortlist-tray"><div class="shortlist-tray-head"><div><div class="shortlist-tray-title">My Shortlist Tray <span>0</span></div><div class="shortlist-tray-empty">Use Add to tray to save a selection. One selection per player.</div></div></div>${st.shortlistTrayNotice?`<div class="shortlist-tray-body"><div class="shortlist-tray-notice">${esc(st.shortlistTrayNotice)}</div></div>`:""}</aside>`;
  const books=[...new Set(items.map(item=>item.book).filter(Boolean))];
  const gameCounts=new Map();
  items.forEach(item=>{const key=[item.team,item.opp].sort().join("|");gameCounts.set(key,(gameCounts.get(key)||0)+1)});
  const correlated=[...gameCounts.values()].some(count=>count>1);
  const warnings=[];
  if(correlated)warnings.push("Same-game selections share risk; do not treat them as independent.");
  if(books.length>1)warnings.push(`Prices come from different books: ${books.join(", ")}. This is not one executable ticket.`);
  return`<aside class="shortlist-tray"><div class="shortlist-tray-head"><div class="shortlist-tray-title">Saved selections <span>${items.length}</span></div><div class="shortlist-tray-actions"><button class="shortlist-tray-btn" onclick="clearShortlistTray()">Clear</button><button class="shortlist-tray-btn primary" onclick="copyShortlistTray()">${window.__shortlistTrayCopied?"Copied":"Copy list"}</button></div></div><div class="shortlist-tray-body"><div class="shortlist-tray-legs">${items.map(item=>`<div class="shortlist-tray-leg"><strong>${esc(item.name)}</strong><span>${esc(propTypeLabel(item.metric))} ${esc(item.lean)} ${esc(item.dkLine)} · ${fmtOdds(item.odds)} · ${esc(item.book||"Book unavailable")}</span><button class="shortlist-tray-remove" title="Remove ${esc(item.name)}" onclick="removeShortlistTrayLeg('${esc(shortlistLegKey(item))}')">×</button></div>`).join("")}</div><p class="shortlist-estimate-note">Saved for research, not placed bets. Recheck prices and player availability at your book. Combined payouts are not estimated.</p>${warnings.map(warning=>`<div class="shortlist-tray-warning">${icon("warn")}${esc(warning)}</div>`).join("")}${st.shortlistTrayNotice?`<div class="shortlist-tray-notice">${esc(st.shortlistTrayNotice)}</div>`:""}</div></aside>`;
}

function latestPreseasonGamePicks(){
  const latestDate=getLatestPickDate();
  const latestRun=getLatestPickRun();
  const latestRows=latestDate
    ?(st.picks||[]).filter(p=>normalizeDate(rowField(p,"DATE"))===latestDate&&toNum(rowField(p,"RUN_NUMBER"))===latestRun)
    :(st.picks||[]);
  return latestRows.filter(p=>isGameMarketMetric(rowField(p,"prop_type")));
}
function gameMarketPickKey(game,marketType,selection){
  return [
    normalizePlayerName(game),
    normalizePropMetric(marketType),
    normalizePlayerName(selection)
  ].join("|");
}
function preseasonGamePickMap(){
  const map=new Map();
  latestPreseasonGamePicks().forEach(pk=>{
    const key=gameMarketPickKey(rowField(pk,"game"),rowField(pk,"prop_type"),pickDisplaySelection(pk));
    if(key&&!map.has(key))map.set(key,pk);
  });
  return map;
}
function latestPlayerPropPicks(){
  const latestDate=getLatestPickDate();
  const latestRun=getLatestPickRun();
  const latestRows=latestDate
    ?(st.picks||[]).filter(p=>normalizeDate(rowField(p,"DATE"))===latestDate&&toNum(rowField(p,"RUN_NUMBER"))===latestRun)
    :(st.picks||[]);
  return latestRows.filter(p=>!isGameMarketMetric(rowField(p,"prop_type")));
}

function renderPreseasonShortlist(rows){
  const markets=new Set(rows.map(row=>normalizePropMetric(rowField(row,"prop_type")))).size;
  return `<section class="shortlist-shell"><div class="shortlist-head"><div><div class="analysis-eyebrow">This week's decision board</div><div class="shortlist-title">Preseason Shortlist</div><div class="shortlist-sub">Player props are still thin, so the board is leading with the cleanest team-side markets until books open a real player board.</div></div><div class="shortlist-rule">Preseason mode · team markets ranked</div></div><div class="shortlist-summary-row"><span><strong>${rows.length}</strong> qualified</span><span><strong>${markets}</strong> market types</span><span><strong>${rows.filter(r=>normalizeConfidence(rowField(r,"confidence"))==="STRONG").length}</strong> strong</span><span><strong>${rows.filter(r=>rowField(r,"PICK_ODDS")!==""&&rowField(r,"PICK_ODDS")!=null).length}</strong> priced</span></div><div class="shortlist-grid">${rows.map((row,index)=>{const tier=tierClassForConfidence(rowField(row,"confidence"));const selection=pickDisplaySelection(row)||rowField(row,"game")||"Game market";const odds=rowField(row,"PICK_ODDS");const book=rowField(row,"PICK_BOOK")||"opening board";const teams=teamPairForRow(row);return`<article class="shortlist-card ${tier}${index===0?" top":""}"><div class="shortlist-topline"><div class="shortlist-rank">${index===0?"Top play":`#${String(index+1).padStart(2,"0")}`}</div><div class="shortlist-tier ${tier}">${esc(normalizeConfidence(rowField(row,"confidence"))||"LEAN")}</div></div><div><div class="shortlist-name-row">${renderTeamLogoStack(teams.away,teams.home)}<div class="shortlist-name">${esc(selection)}</div></div><div class="shortlist-meta">${esc(rowField(row,"game")||"")} · ${esc(propTypeLabel(rowField(row,"prop_type")))}</div></div><div class="shortlist-call"><strong class="shortlist-call-line">${esc(oddsMetaText(odds))}</strong><span>${esc(teamMarketEdgeLabel(row))}</span></div><div class="shortlist-evidence"><span>${esc(rowField(row,"rationale")||"Opening preseason market signal.")}</span><span>${esc(teamMarketSummary(row))}</span></div><div class="shortlist-footer"><div class="shortlist-footer-meta">${esc(book)} · ${esc(propTypeLabel(rowField(row,"prop_type")))} · ${esc(selectionMethodLabel(rowField(row,"SELECTION_METHOD")||"VALIDATED_MODEL"))}</div></div></article>`}).join("")}</div></section>`;
}

function quoteAgeLabel(value,now=Date.now()){
  const text=String(value||"").trim();
  if(!/(Z|[+-]\d{2}:?\d{2})$/i.test(text))return{label:"Quote time unknown",stale:true};
  const age=(now-Date.parse(text))/60000;
  if(!Number.isFinite(age)||age<0)return{label:"Quote time unknown",stale:true};
  const minutes=Math.floor(age);
  const elapsed=minutes<60?`${minutes}m`:`${Math.floor(minutes/60)}h ${minutes%60}m`;
  return{label:age>120?`Recheck price · ${elapsed} old`:`Captured ${elapsed} ago`,stale:age>120};
}
function renderShortlistEstimateRow(row,index){
  const book=String(rowField(row.prop,"PICK_BOOK")||"");
  const captured=String(rowField(row.prop,"RUN_TIME")||rowField(row.prop,"DATE")||"");
  const currentGames=optionalRowNumber(row.prop,"CURRENT_SEASON_GAMES");
  const marketProbability=optionalRowNumber(row.prop,"MARKET_PROBABILITY");
  const comparisonLabel=marketProbability===null?"Price break-even":"Market estimate";
  const comparison=marketProbability===null?row.impliedProb:marketProbability;
  const gameTime=[rowField(row.prop,"GAME_DATE"),rowField(row.prop,"GAME_TIME")].filter(Boolean).join(" · ")||"Kickoff unavailable";
  const inTray=isInShortlistTray(row);
  const effect=row.opponentEffect;
  const args=[row.name,row.metric,row.dkLine,row.lean].map(v=>esc(JSON.stringify(String(v)))).join(",");
  const quoteAge=quoteAgeLabel(rowField(row.prop,"QUOTE_UPDATED_AT"));
  return `<article class="shortlist-estimate-row">
    <div class="shortlist-estimate-main">
      <span class="shortlist-rank">${String(index+1).padStart(2,"0")}</span>
      <div class="shortlist-name-row">${renderPlayerHeadshot(row.name)}<div><div class="shortlist-name">${playerLink(row.name,row.metric,row.dkLine)}</div><div class="shortlist-meta">${esc(row.team)} vs ${esc(row.opp)} · ${esc(gameTime)}</div></div></div>
      <div class="shortlist-call"><strong class="shortlist-call-line">${esc(row.lean)} ${esc(row.dkLine)}</strong><span>${esc(propTypeLabel(row.metric))}</span></div>
      <div class="shortlist-estimate-price"><strong>${fmtOdds(row.odds)}</strong><span>${esc(book?formatBookName(book):"Book unavailable")} · captured price</span><span class="${quoteAge.stale?"quote-recheck":""}">${esc(quoteAge.label)}</span></div>
      <button class="shortlist-action${inTray?" added":""}" onclick="toggleShortlistTray(${args})">${inTray?"Remove":"Add to tray"}</button>
    </div>
    <details class="shortlist-estimate-detail"><summary>Evidence and model assumptions</summary>
      <div class="shortlist-evidence">
        <span><strong>Estimated probability:</strong> ${(row.hitRate*100).toFixed(1)}%</span>
        <span><strong>${comparisonLabel}:</strong> ${(comparison*100).toFixed(1)}%</span>
        <span><strong>Estimated return:</strong> ${(row.edge*100).toFixed(1)}% per unit staked at the captured price</span>
        <span><strong>Sample:</strong> ${currentGames===null?"Current-season count unavailable":`${currentGames} current-season games`} · ${row.total.toFixed(1)} weighted observations, not independent games</span>
        <span><strong>Matchup:</strong> ${esc(getShortlistMatchupEvidence(row))}</span>
        <span><strong>Role:</strong> ${esc(rowField(row.prop,'ROLE_REASON')||'Usage assessment unavailable')} ${esc(rowField(row.prop,'USAGE_METRIC'))} ${esc(rowField(row.prop,'RECENT_USAGE'))}</span>
        <span><strong>Quote updated:</strong> ${esc(rowField(row.prop,'QUOTE_UPDATED_AT')||'Unknown')} · ${esc(rowField(row.prop,'QUOTE_BOOK_COUNT')||'Unknown')} supporting books at this line. Freshness was checked at publication, not continuously.</span>
        ${effect?`<span><strong>Matchup adjustment:</strong> ${effect.effect>=0?"+":""}${effect.effect.toFixed(1)} percentage points, already included</span>`:""}
        <span><strong>Pick generated:</strong> ${esc(captured||"Time unavailable")}. Price may have changed.</span>
      </div>
    </details>
  </article>`;
}
function renderShortlistEmptyState(){
  return `<div class="shortlist-estimate-note" role="status"><strong>No Shortlist selections right now.</strong><p>The Shortlist uses stricter filters, so it can be empty even when the Picks board has selections.</p><button type="button" class="sub-tab" onclick="switchPicksView('picks')">View ${esc(weeklyPickLabel())}</button></div>`;
}
function renderTonightShortlist(){
  const rows=getTonightShortlist();
  if(!rows.length){
    const hasLivePlayerProps=!!(st.props||[]).length;
    const livePlayerPickRows=latestPlayerPropPicks();
    const preseasonPickRows=latestPreseasonGamePicks();
    if(preseasonPickRows.length&&!hasLivePlayerProps&&!livePlayerPickRows.length)return renderPreseasonShortlist(preseasonPickRows);
    const preseasonMarketsLive=!hasLivePlayerProps&&hasLiveSportsbookGameMarkets(st.gameMarkets);
    return `<section class="shortlist-shell"><div class="shortlist-head"><div class="shortlist-title">This Week's Shortlist</div></div>${renderShortlistEmptyState()}${preseasonMarketsLive?`<p class="shortlist-estimate-note">Team markets are available below.</p>${renderGameMarketsBoard(st.propsTeam,st.gameMarkets)}`:""}${renderShortlistTray()}</section>`;
  }
  return `<section class="shortlist-shell shortlist-estimates"><div class="shortlist-head"><div><div class="shortlist-title">This Week's Shortlist</div><div class="shortlist-sub">${rows.length} selections passing the model's filters. Ordered by estimated return at the captured price.</div></div></div><p class="shortlist-estimate-note">Probabilities and returns are model estimates. Passing the filters does not establish a profitable betting edge.</p><div class="shortlist-estimate-list">${rows.map(renderShortlistEstimateRow).join("")}</div>${renderShortlistTray()}</section>`;
}

function generateSlips(legs,legCount){
  if(legs.length<legCount)return[];
  const slips=[];
  const maxIter=legCount<=3?500:300;

  function gen(start,current,usedPlayers,teamCounts){
    if(current.length===legCount){
      let score=current.reduce((s,l)=>s+l.conviction,0);
      const avgEdge=current.reduce((s,l)=>s+l.edge,0)/legCount;
      const avgHitRate=current.reduce((s,l)=>s+l.hitRate,0)/legCount;
      const teams=[...new Set(current.map(l=>l.teamSlot||l.team))];
      const signals=current.reduce((s,l)=>s+l.signals.length,0);
      const slipTags=[];
      for(let i=0;i<current.length;i++){for(let j=i+1;j<current.length;j++){const a=current[i],b=current[j];if(a.gameKey&&a.gameKey===b.gameKey&&a.team!==b.team&&Math.max(toNum(a.gameTotal),toNum(b.gameTotal))>9.5){score*=1.10;slipTags.push("⚡ GAME STACK")}}}
      slips.push({legs:current.slice(),score,avgEdge,avgHitRate,teams,signalCount:signals,legCount,slipTags:[...new Set(slipTags)]});
      return;
    }
    for(let i=start;i<pool.length&&slips.length<maxIter;i++){
      const leg=pool[i];
      if(usedPlayers.has(leg.name.toLowerCase()))continue;
      const slot=leg.teamSlot||leg.team;
      const tc=teamCounts.get(slot)||0;
      if(tc>=2)continue;

      usedPlayers.add(leg.name.toLowerCase());
      teamCounts.set(slot,(tc||0)+1);
      current.push(leg);
      gen(i+1,current,usedPlayers,teamCounts);
      current.pop();
      usedPlayers.delete(leg.name.toLowerCase());
      teamCounts.set(slot,tc);
    }
  }
  const pool=legs.slice(0,legCount<=3?15:legCount<=4?18:20);
  gen(0,[],new Set(),new Map());
  slips.sort((a,b)=>b.score-a.score);

  // Player diversity: try strictest cap first, relax only as needed to hit 8 slips.
  const MAX_SLIPS=8;
  let selected=[];
  for(let cap=2;cap<=MAX_SLIPS;cap++){
    selected=[];
    const playerUsageCount=new Map();
    for(const slip of slips){
      if(selected.length>=MAX_SLIPS)break;
      const overUsed=slip.legs.some(l=>(playerUsageCount.get(l.name.toLowerCase())||0)>=cap);
      if(overUsed)continue;
      selected.push(slip);
      slip.legs.forEach(l=>{
        const n=l.name.toLowerCase();
        playerUsageCount.set(n,(playerUsageCount.get(n)||0)+1);
      });
    }
    if(selected.length>=MAX_SLIPS)break;
  }
  return selected.slice(0,MAX_SLIPS);
}

function getSmartSlips(){
  return getMemo("smartSlips",()=>{
  const legs=getConvictionLegs();
  if(!legs.length)return{legs:[],slips3:[],slips4:[],slips5:[]};
  return{
    legs,
    slips3:generateSlips(legs,3),
    slips4:generateSlips(legs,4),
    slips5:generateSlips(legs,5)
  };
  });
}

function pickDashPlayer(name){
  st.player=name;st.oppFilter="";st.showFullLog=false;
  console.log("Selected:",name);
  render();
}

function toggleFullLog(){st.showFullLog=!st.showFullLog;render()}
function setStreakFilter(f){st.streakFilter=f;render()}
function setSlipLegs(n){st.slipLegs=n;render()}
function toggleDrafted(name){if(st.drafted.has(name))st.drafted.delete(name);else st.drafted.add(name);render()}
function resetDrafted(){st.drafted.clear();render()}
function streakToDash(name,metric,line){
  const metricKey=String(metric||"").toUpperCase();
  const qbMetric=isQuarterbackProp(metricKey,name);
  const b=st.tonight.find(t=>normalizePlayerName(t.player_name)===normalizePlayerName(name));
  const p=st.pTonight.find(t=>normalizePlayerName(t.player_name)===normalizePlayerName(name));
  if(qbMetric){
    st.mode="qb";
    st.metric=metricKey==="P_SO"?"SO":metricKey||"PASS_YDS";
    st.player=p?.player_name||name;
  }else if(b){
    st.mode="skill";st.metric=metric||"REC";st.player=b.player_name;
  }else if(p){
    st.mode="qb";st.metric=metric||"PASS_YDS";st.player=p.player_name;
  }
  if(line!==undefined&&line!=="")st.line=String(line);
  else st.line="";
  st.activeTab="dashboard";render();
}
function playerLink(name,metric="",line="",label=""){const n=cleanName(label||name||"");return `<span class="player-link" onclick="event.stopPropagation();streakToDash('${esc(name)}','${esc(metric)}','${esc(line)}')">${esc(n)}</span>`}

// ═══ STREAKS ═══
function getStreakHeat(s){if(s>=10)return{l:"INFERNO",c:"var(--under)",cls:"inferno"};if(s>=5)return{l:"ON FIRE",c:"#ff6b35",cls:"fire"};if(s>=3)return{l:"HOT",c:"#ffaa00",cls:"hot"};return{l:"WARM",c:"#ffd966",cls:"warm"}}
function miniChart(vals,thr){const mx=Math.max(...vals,thr+1);return vals.slice().reverse().map(v=>{const h=Math.max(3,(v/mx)*26);return`<div class="streak-chart-bar" style="height:${h}px;background:${v>=thr?'var(--over)':'var(--under)'};opacity:.85"></div>`}).join("")}

function getStreaks(){
  return getMemo("streaks",()=>{
  const streaks=[];
  const BAT=[
    {key:"REC",threshold:4,label:"Catch Streak",emoji:"🔥",desc:"games with 4+ catches"},
    {key:"REC_YDS",threshold:50,label:"Receiving Heater",emoji:"⚡",desc:"games with 50+ receiving yards"},
    {key:"RUSH_YDS",threshold:60,label:"Ground Game",emoji:"🏃",desc:"games with 60+ rushing yards"},
    {key:"ANY_TD",threshold:1,label:"Touchdown Streak",emoji:"💰",desc:"games with a touchdown"},
    {key:"TGT",threshold:6,label:"Target Magnet",emoji:"🎯",desc:"games with 6+ targets"}
  ];
  const tonightNames=new Set(st.tonight.map(p=>p.player_name).filter(Boolean));
  for(const sType of BAT){for(const name of tonightNames){
    const logs=getPlayerLogs(name,false);
    if(logs.length<3)continue;let streak=0;
    for(const g of logs){if(getMetricVal(g,sType.key)>=sType.threshold)streak++;else break}
    if(streak<3)continue;
    const pT=getTonightPlayerRow(name,false)||{};
    const recentVals=logs.slice(0,7).map(g=>getMetricVal(g,sType.key));
    const avgDuring=(logs.slice(0,streak).reduce((s,g)=>s+getMetricVal(g,sType.key),0)/streak)||0;
    const seasAvg=sType.key==="ANY_TD"
      ?(logs.reduce((s,g)=>s+getMetricVal(g,"ANY_TD"),0)/logs.length)||0
      :toNum(rowField(logs[0],`Seas_${sType.key}`,propToLogCol(sType.key)));
    const prop=st.props.find(pr=>normalizePlayerName(pr.PLAYER_NAME)===normalizePlayerName(name)&&normalizePropMetric(pr.METRIC)===normalizePropMetric(sType.key));
    streaks.push({player:name,team:pT.team_abbr||"",opp:pT.opp_abbr_tonight||"",venue:pT.venue_tonight||"",stat:sType.key,threshold:sType.threshold,streak,label:sType.label,emoji:sType.emoji,propType:"skill",desc:sType.desc,avgDuring:avgDuring.toFixed(2),seasAvg:seasAvg.toFixed(2),recentVals,dkLine:prop?prop.DK_LINE:null,overOdds:prop?parseInt(prop.OVER_ODDS)||null:null});
  }}
  const PITCH=[
    {key:"PASS_YDS",threshold:225,label:"Passing Volume",emoji:"🔥",desc:"games with 225+ pass yards"},
    {key:"PASS_TDS",threshold:2,label:"TD Tosses",emoji:"⚡",desc:"games with 2+ pass TD"},
    {key:"COMP",threshold:20,label:"Completion Floor",emoji:"🎯",desc:"games with 20+ completions"},
    {key:"ATT",threshold:30,label:"Dropback Run",emoji:"👑",desc:"games with 30+ attempts"}
  ];
  const pNames=new Set(st.pTonight.map(p=>p.player_name).filter(Boolean));
  for(const sType of PITCH){for(const name of pNames){
    const logs=getPlayerLogs(name,true);
    if(logs.length<2)continue;let streak=0;
    for(const g of logs){const v=getMetricVal(g,sType.key);if(v>=sType.threshold)streak++;else break}
    if(streak<2)continue;
    const pT=getTonightPlayerRow(name,true)||{};
    const recentVals=logs.slice(0,7).map(g=>getMetricVal(g,sType.key));
    const avgDuring=(logs.slice(0,streak).reduce((s,g)=>s+getMetricVal(g,sType.key),0)/streak)||0;
    const seasAvg=toNum(rowField(logs[0],`Seas_${sType.key}`,propToLogCol(sType.key)))||toNum(rowField(logs[0],`L7_${sType.key}`,propToLogCol(sType.key)));
    const prop=st.props.find(pr=>normalizePlayerName(pr.PLAYER_NAME)===normalizePlayerName(name)&&normalizePropMetric(pr.METRIC)===normalizePropMetric(sType.key));
    streaks.push({player:name,team:pT.team_abbr||"",opp:pT.opp_abbr_tonight||"",venue:pT.venue_tonight||"",stat:sType.key,threshold:sType.threshold,streak,label:sType.label,emoji:sType.emoji,propType:"qb",desc:sType.desc,avgDuring:avgDuring.toFixed(2),seasAvg:seasAvg.toFixed(2),recentVals,dkLine:prop?prop.DK_LINE:null,overOdds:prop?parseInt(prop.OVER_ODDS)||null:null});
  }}
  const best={};for(const s of streaks){const k=`${s.player}|${s.stat}`;if(!best[k]||s.streak>best[k].streak||(s.streak===best[k].streak&&s.threshold>best[k].threshold))best[k]=s}
  const result=Object.values(best);result.sort((a,b)=>b.streak-a.streak);
  return result;
  });
}

function getConvergenceBoard(){
  return getMemo("convergenceBoard",()=>{
  const board=new Map();
  const latestDate=getLatestPickDate();
  const latestRun=getLatestPickRun();
  const allowed=new Set(st.picks.filter(p=>normalizeDate(rowField(p,"DATE"))===latestDate&&toNum(rowField(p,"RUN_NUMBER"))===latestRun).map(p=>normalizePlayerName(p.player)).filter(Boolean));
  const add=(name,source,boost=0,meta={})=>{
    if(!name)return;
    const key=normalizePlayerName(name);
    if(allowed.size && !allowed.has(key))return;
    if(!board.has(key))board.set(key,{name,sources:new Set(),score:0,team:meta.team||"",opp:meta.opp||"",detail:""});
    const row=board.get(key);
    row.sources.add(source);
    row.score+=boost;
    if(!row.team&&meta.team)row.team=meta.team;
    if(!row.opp&&meta.opp)row.opp=meta.opp;
    if(!row.detail&&meta.detail)row.detail=meta.detail;
  };
  const marketEdgeMap=new Map();
  getMarketEdges().filter(b=>b.edge>=0.05).slice(0,20).forEach(b=>{
    marketEdgeMap.set(normalizePlayerName(b.name),b);
    add(b.name,"Market Edge",2+Math.min(b.edge*20,3),{team:b.team,opp:b.opp,detail:`${b.lean} ${b.metric} ${b.dkLine}`});
  });
  st.picks.filter(p=>normalizeDate(rowField(p,"DATE"))===latestDate&&toNum(rowField(p,"RUN_NUMBER"))===latestRun).forEach(pk=>{
    const marketEdge=marketEdgeMap.get(normalizePlayerName(pk.player));
    if(!aiAgreesWithBet(pk,marketEdge))return;
    const conf=normalizeConfidence(pk.confidence);
    add(pk.player,"AI",conf==="SMASH"?4:conf==="STRONG"?3:2,{detail:`${pk.lean||""} ${pk.prop_type||""} ${pk.line||""}`.trim()});
  });
  getStreaks().slice(0,20).forEach(s=>add(s.player,"Streaks",s.streak>=7?3:s.streak>=5?2.5:2,{team:s.team,opp:s.opp,detail:`${s.streak}G ${s.stat}`}));
  getDingerBoard().slice(0,15).forEach(d=>add(d.name,"TD Board",1.5+(d.tdRate||0)*3,{team:d.team,opp:d.opp,detail:`${(d.tdRate*100).toFixed(1)}% TD game rate`}));
  return [...board.values()].map(r=>({...r,sourceCount:r.sources.size,sourceList:[...r.sources]})).filter(r=>r.sourceCount>=2).sort((a,b)=>b.sourceCount-a.sourceCount||b.score-a.score).slice(0,5);
  });
}

function renderConvergenceHTML(){
  const board=getConvergenceBoard();
  if(!board.length)return"";
  const top=board[0];
  return `<div class="convergence-shell"><details class="convergence-details"><summary class="convergence-toggle"><div class="convergence-title"><div style="color:var(--accent);font-size:var(--t-sm);font-weight:700">${icon("picks")}Players of the Day</div><div style="color:var(--ink-muted);font-size:var(--t-xs)">Cross-tab convergence from market edge, model picks, Streaks, and TDs.</div></div><div class="convergence-kpis"><span class="convergence-chip"><strong style="color:var(--accent)">${top.sourceCount}</strong> top</span><span class="convergence-chip"><strong>${board.length}</strong> 2+</span><span class="convergence-chip"><strong style="color:var(--over)">${board.filter(p=>p.sourceCount>=3).length}</strong> 3+</span></div></summary><div class="convergence-body"><div class="bet-summary">
    <div class="bs-card"><div class="bs-val" style="color:var(--accent)">${top.sourceCount}</div><div class="bs-lbl">TOP SIGNALS</div></div>
    <div class="bs-card"><div class="bs-val">${board.length}</div><div class="bs-lbl">2+ SURFACES</div></div>
    <div class="bs-card"><div class="bs-val" style="color:var(--over)">${board.filter(p=>p.sourceCount>=3).length}</div><div class="bs-lbl">3+ MATCHES</div></div>
  </div>
  <div class="cards-grid">
    ${board.map((p,i)=>`<div class="bet-card ${i===0?"elite":"mid"}" style="cursor:pointer;border-color:${i===0?"var(--accent)":"var(--border-1)"}" onclick="streakToDash('${esc(p.name)}')"><div class="bet-left"><div class="bet-name">${playerLink(p.name)}</div><div class="bet-meta">${esc(p.team||"")} ${p.opp?`vs ${esc(p.opp)}`:""}</div>${p.detail?`<div class="bet-prop"><span class="prop-metric" style="font-size:var(--t-xs)">Lead</span><span style="color:var(--ink-1);font-size:var(--t-xs)">${esc(p.detail)}</span></div>`:""}<div class="draft-tags" style="margin-top:6px">${p.sourceList.map(s=>`<span class="draft-tag" style="background:var(--surface-2);color:${s==="AI"?"var(--accent)":s==="Market Edge"?"var(--accent-soft)":s==="Streaks"?"#ffaa00":"var(--under)"}">${esc(s==="AI"?"Model":s)}</span>`).join("")}</div></div><div class="bet-right"><div class="bet-edge pos">${p.sourceCount}x</div><div class="bet-sub">signals</div></div></div>`).join("")}
  </div></div></details></div>`;
}

// ═══ STAT PARLAY ENGINE ═══
function getNflMatchupFallbackScore(oppTeam,metric,isQb){
  const oppRow=getTeamRanking(oppTeam);
  if(!oppRow)return 0;
  const normalized=normalizePropMetric(metric);
  const rankKey=["PASS_YDS","PASS_TDS","COMP","ATT","INT"].includes(normalized)
    ?"passing_yards_rank"
    :["REC","REC_YDS","REC_TDS","TGT"].includes(normalized)
      ?"passing_yards_rank"
      :["RUSH_YDS","RUSH_TDS","CARRIES","ANY_TD"].includes(normalized)
        ?"rushing_yards_rank"
        :normalized==="UD_FP"
          ?(isQb?"passing_yards_rank":"rushing_yards_rank")
          :null;
  const rank=toNum(rowField(oppRow,rankKey));
  if(!rank)return 0;
  if(rank>=26)return 2;
  if(rank>=20)return 1;
  if(rank<=8)return -1;
  return 0;
}
function getPropOpponentAdjustment(player,metric){
  const normalized=normalizePropMetric(metric);
  const candidates=[
    `${normalized}_OPP_ADJ`,
    normalized==="ANY_TD"?"TD_OPP_ADJ":"",
    ["REC","REC_YDS","TGT"].includes(normalized)?"REC_OPP_ADJ":"",
    ["RUSH_YDS","RUSH_TDS","CARRIES"].includes(normalized)?"RUSH_OPP_ADJ":"",
    ["PASS_YDS","PASS_TDS","COMP","ATT","INT"].includes(normalized)?"PASS_OPP_ADJ":"",
    normalized==="UD_FP"?"UD_FP_OPP_ADJ":"",
    normalized==="H"?"H_OPP_ADJ":"",
    ["HR","TB"].includes(normalized)?"POWER_OPP_ADJ":"",
    normalized==="P_SO"?"P_SO_OPP_ADJ":"",
    normalized==="P_ER"?"P_ER_OPP_ADJ":""
  ].filter(Boolean);
  for(const field of candidates){
    const value=optionalRowNumber(player,field);
    if(value!==null)return value;
  }
  return null;
}
function getStatParlayBoard(stat){
  return getMemo(`statParlay:${stat}`,()=>{
  const rows=[];
  const logCol=propToLogCol(stat);
  const src=[...st.tonight,...st.pTonight];

  for(const p of src){
    const name=p.player_name;if(!name)continue;
    const isPS=isQuarterbackProp(stat,name);
    const logs=getPlayerLogs(name,isPS);
    if(logs.length<3)continue;
    const most=logs[0]||{};

    // Find DK prop for this stat
    const prop=st.props.find(pr=>normalizePlayerName(pr.PLAYER_NAME)===normalizePlayerName(name)&&normalizePropMetric(pr.METRIC)===normalizePropMetric(stat));
    if(!prop)continue; // need a prop line to parlay

    const dkLine=parseFloat(prop.DK_LINE);if(isNaN(dkLine))continue;
    const overOdds=parseInt(prop.OVER_ODDS);
    const underOdds=parseInt(prop.UNDER_ODDS);

    // Hit rate over the line
    const combo=COMBO_STATS[logCol];
    const hitsOver=combo
      ?logs.filter(g=>combo.reduce((s,k)=>s+toNum(rowField(g,k,propToLogCol(k))),0)>dkLine).length
      :stat==="ANY_TD"
        ?logs.filter(g=>(toNum(rowField(g,"rushing_tds","RUSH_TDS"))+toNum(rowField(g,"receiving_tds","REC_TDS")))>dkLine).length
        :logs.filter(g=>toNum(rowField(g,logCol,stat,propToLogCol(stat)))>dkLine).length;
    const hitRate=hitsOver/logs.length;

    // EV edge
    const overIP=impliedProb(overOdds);
    const edge=overIP!==null?hitRate-overIP:0;

    // Season and recent averages
    const seasAvg=getRollingVal(most,"Seas_",logCol);
    const l7Avg=isPS?getRollingVal(most,"L3_",logCol):getRollingVal(most,"L7_",logCol);

    // Matchup score
    const matchupScore=getNflMatchupFallbackScore(p.opp_abbr_tonight||"",stat,isPS);
    const opponentAdjustment=getPropOpponentAdjustment(p,stat);

    // Composite score: hit rate is king, edge matters, matchup bonus
    const matchupComponent=opponentAdjustment!==null?opponentAdjustment:matchupScore*3;
    const score=hitRate*40+Math.max(edge,0)*30+matchupComponent+(l7Avg>seasAvg?5:0);

    rows.push({
      name,team:p.team_abbr||"",opp:p.opp_abbr_tonight||"",
      pitcher:p.opp_pitcher_name||p.opp_starter||"TBD",
      hand:p.opp_pitcher_hand||"?",
      venue:p.venue_tonight||"",
      stat,dkLine,overOdds,underOdds,
      hitRate,hitsOver,total:logs.length,
      edge,seasAvg,l7Avg,matchupScore,opponentAdjustment,matchupComponent,score
    });
  }
  rows.sort((a,b)=>b.score-a.score);
  return rows;
  });
}

function getRankedPropsBoard(){
  return getMemo("rankedPropsBoard",()=>{
    const metricBoards=new Map();
    [...new Set(st.props.map(p=>p.METRIC).filter(Boolean))].forEach(metric=>{
      const byPlayer=new Map();
      getStatParlayBoard(metric).forEach(row=>byPlayer.set(`${normalizePlayerName(row.name)}|${row.dkLine}`,row));
      metricBoards.set(metric,byPlayer);
    });
    return st.props.map((prop,index)=>{
      const isP=isQuarterbackMarket(prop.METRIC,prop.PLAYER_NAME);
      const source=isP?st.pTonight:st.tonight;
      const playerKey=normalizePlayerName(prop.PLAYER_NAME);
      const player=source.find(row=>normalizePlayerName(row.player_name)===playerKey)||{};
      const ranked=metricBoards.get(prop.METRIC)?.get(`${playerKey}|${parseFloat(prop.DK_LINE)}`)||null;
      const logCol=propToLogCol(prop.METRIC);
      const hitRateData=getHitRate(prop.PLAYER_NAME,logCol,parseFloat(prop.DK_LINE),isP);
      const overIP=impliedProb(parseInt(prop.OVER_ODDS));
      const underIP=impliedProb(parseInt(prop.UNDER_ODDS));
      const overEdge=hitRateData&&overIP!==null?hitRateData.overRate-overIP:null;
      const underEdge=hitRateData&&underIP!==null?hitRateData.underRate-underIP:null;
      let side=null,hitRate=null,edge=null,odds=null;
      const sideCandidates=[];
      if(overEdge!==null)sideCandidates.push({side:"OVER",hitRate:hitRateData.overRate,edge:overEdge,odds:parseInt(prop.OVER_ODDS)});
      if(underEdge!==null&&prop.METRIC!=="HR")sideCandidates.push({side:"UNDER",hitRate:hitRateData.underRate,edge:underEdge,odds:parseInt(prop.UNDER_ODDS)});
      sideCandidates.sort((a,b)=>b.edge-a.edge||b.hitRate-a.hitRate);
      if(sideCandidates.length)({side,hitRate,edge,odds}=sideCandidates[0]);
      const hitComponent=hitRate!==null?hitRate*20:0;
      const edgeComponent=edge!==null?Math.max(edge,0)*60:0;
      const formComponent=ranked&&side?(side==="OVER"?ranked.l7Avg>ranked.seasAvg:ranked.l7Avg<ranked.seasAvg)?5:0:0;
      const matchupComponent=ranked&&side
        ?ranked.opponentAdjustment!==null
          ?(side==="OVER"?ranked.opponentAdjustment:-ranked.opponentAdjustment)
          :side==="OVER"
            ?(ranked.matchupScore||0)*3
            :0
        :0;
      const score=hitComponent+edgeComponent+formComponent+matchupComponent;
      const team=String(player.team_abbr||"").toUpperCase();
      return {prop,index,isP,player,team,teamName:teamDisplayName(team),opp:String(player.opp_abbr_tonight||"").toUpperCase(),side,odds,hitRate,edge,score,components:{hit:hitComponent,edge:edgeComponent,form:formComponent,matchup:matchupComponent}};
    });
  });
}

function renderPropsTeamBoard(team,rows){
  if(!team||team==="ALL")return"";
  const teamRows=rows.filter(row=>row.team===team&&row.side);
  const context=teamRows[0]?.player||st.tonight.find(row=>String(row.team_abbr||"").toUpperCase()===team)||{};
  const opp=String(context.opp_abbr_tonight||teamRows[0]?.opp||"").toUpperCase();
  const markets=[
    {key:"REC",label:"Receptions"},
    {key:"REC_YDS",label:"Receiving Yards"},
    {key:"RUSH_YDS",label:"Rushing Yards"},
    {key:"PASS_YDS",label:"Passing Yards"},
    {key:"ANY_TD",label:"Anytime Touchdown"}
  ];
  const cards=markets.map(market=>{
    const picks=teamRows.filter(row=>row.prop.METRIC===market.key).sort((a,b)=>b.score-a.score).slice(0,3);
    return `<div class="team-market-card"><div class="team-market-title"><span>${market.label}</span><span>${picks.length}</span></div>${picks.length?picks.map(row=>`<div class="team-market-row" onclick="streakToDash('${esc(row.prop.PLAYER_NAME)}','${propToLogCol(row.prop.METRIC)}','${row.prop.DK_LINE}')"><div class="team-market-player">${esc(row.prop.PLAYER_NAME)}</div><div class="team-market-call"><span class="props-side ${row.side.toLowerCase()}">${row.side} ${esc(row.prop.DK_LINE)}</span><span>${(row.hitRate*100).toFixed(0)}% · ${row.score.toFixed(1)}</span></div></div>`).join(""):`<div style="padding-top:8px;color:var(--ink-muted);font-size:var(--t-xs)">No market</div>`}</div>`;
  }).join("");
  return `<section class="team-props-board"><div class="team-props-head"><div><div class="analysis-eyebrow">Team matchup board</div><div class="team-props-name">${esc(teamDisplayName(team))}</div><div class="team-props-context">${esc(team)} vs ${esc(opp||"TBD")} · best current NFL prop spots</div></div></div><div class="team-market-grid">${cards}</div></section>`;
}

function gameMarketMatchesTeam(row,team){
  if(!team||team==="ALL")return true;
  const target=String(team).trim().toUpperCase();
  return [rowField(row,"TEAM"),rowField(row,"HOME_TEAM"),rowField(row,"AWAY_TEAM")]
    .map(v=>String(v||"").trim().toUpperCase())
    .includes(target);
}

function teamDecisionContext(away,home){
  const canonical=t=>({LAR:'LA',JAC:'JAX',WSH:'WAS'}[t]||t);
  const read=t=>getTeamRanking(t)||getTeamRanking(canonical(t));
  const rank=(r,k)=>{const v=rowField(r||{},k);return v!==''&&v!=null&&Number.isFinite(Number(v))?`#${Number(v)}`:'unavailable';};
  const match=(off,def)=>{
    const a=read(off),b=read(def);
    return ['pass','rush'].map(split=>{
      const n=rowField(a||{},`off_${split}_current_plays`);
      return `<div><strong>${esc(off)} ${split==='pass'?'passing':'rushing'}</strong><span>Offense ${esc(rank(a,`off_${split}_rank`))} vs ${esc(def)} defense ${esc(rank(b,`def_${split}_rank`))}</span><small>${esc(n!==''&&n!=null?n:'Unknown')} current-season offensive plays</small></div>`;
    }).join('');
  };
  return `<div class="team-decision-context"><div class="team-decision-verdict"><strong>Research only · no team recommendation</strong><p>Efficiency ranks describe the matchup, not a projected spread or a betting edge. #1 is strongest on both sides. Quarterback and injury availability is not verified here.</p></div><div class="team-matchup-grid">${match(away,home)}${match(home,away)}</div></div>`;
}

function bestIdenticalGameQuotes(rows){
  const groups=new Map();
  for(const row of rows){
    const key=JSON.stringify([rowField(row,'MARKET_TYPE'),gameMarketSelectionText(row),rowField(row,'LINE')]);
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(row);
  }
  return [...groups.values()].map(group=>{
    const decimal=r=>{const o=Number(rowField(r,'ODDS'));return Number.isFinite(o)&&Math.abs(o)>=100?(o>0?1+o/100:1+100/Math.abs(o)):-Infinity;};
    return group.slice().sort((a,b)=>decimal(b)-decimal(a))[0];
  });
}

function renderGameMarketsBoard(team,rows,options={}){
  const {showHeader=true}=options;
  const query=normalizePlayerName(st.propsSearch);
  const typeFilter=String(st.gameMarketType||"ALL").toUpperCase();
  const totalRows=(rows||[]).filter(row=>gameMarketMatchesTeam(row,team));
  if(!totalRows.length)return "";
  // Team forecasts are not validated for live recommendations yet.
  const pickMap=new Map();
  const hasLiveBookRows=hasLiveSportsbookGameMarkets(totalRows);

  const marketRows=totalRows.filter(row=>{
    if(typeFilter!=="ALL"&&String(rowField(row,"MARKET_TYPE")).trim().toUpperCase()!==typeFilter)return false;
    if(!query)return true;
    const haystack=[
      rowField(row,"GAME"),
      rowField(row,"SELECTION"),
      rowField(row,"TEAM"),
      rowField(row,"HOME_TEAM"),
      rowField(row,"AWAY_TEAM")
    ].map(v=>String(v||"")).join(" ");
    return normalizePlayerName(haystack).includes(query);
  });

  const summaryCounts={
    SPREAD: totalRows.filter(row=>String(rowField(row,"MARKET_TYPE")).trim().toUpperCase()==="SPREAD").length,
    MONEYLINE: totalRows.filter(row=>String(rowField(row,"MARKET_TYPE")).trim().toUpperCase()==="MONEYLINE").length,
    TOTAL: totalRows.filter(row=>String(rowField(row,"MARKET_TYPE")).trim().toUpperCase()==="TOTAL").length
  };
  const sortMode=String(st.gameMarketSort||"KICKOFF").toUpperCase();
  const gameMap=new Map();
  marketRows.forEach(row=>{
    const key=String(rowField(row,"GAME")).trim();
    if(!key)return;
    if(!gameMap.has(key))gameMap.set(key,[]);
    gameMap.get(key).push(row);
  });
  const gameEntries=[...gameMap.entries()].map(([game,gameRows])=>{
    const bestPick=gameRows
      .map(row=>pickMap.get(gameMarketPickKey(rowField(row,"GAME"),rowField(row,"MARKET_TYPE"),gameMarketSelectionText(row))))
      .filter(Boolean)
      .sort((a,b)=>toNum(rowField(a,"rank"))-toNum(rowField(b,"rank")))[0]||null;
    return {game,rows:gameRows,first:gameRows[0],bestPick};
  });
  gameEntries.sort((a,b)=>{
    const aMs=gameMarketKickoffMs(a.first),bMs=gameMarketKickoffMs(b.first);
    const aRank=toNum(rowField(a.bestPick,"rank"));
    const bRank=toNum(rowField(b.bestPick,"rank"));
    if(Number.isFinite(aRank)||Number.isFinite(bRank)){
      if(!Number.isFinite(aRank))return 1;
      if(!Number.isFinite(bRank))return -1;
      if(aRank!==bRank)return aRank-bRank;
    }
    if(sortMode==="MARKETS")return b.rows.length-a.rows.length||(aMs??Infinity)-(bMs??Infinity)||a.game.localeCompare(b.game);
    return (aMs??Infinity)-(bMs??Infinity)||a.game.localeCompare(b.game);
  });

  const typeChips=["ALL","SPREAD","MONEYLINE","TOTAL"].map(type=>{
    const active=typeFilter===type;
    const count=type==="ALL"?totalRows.length:summaryCounts[type];
    const label=type==="ALL"?"All Markets":gameMarketTypeShortLabel(type);
    return `<div class="pf-btn ${active?"active":""}" onclick="setGameMarketType('${type}')">${esc(label)}${count?` <span>${count}</span>`:""}</div>`;
  }).join("");

  const cards=gameEntries.map(({game,rows:gameRows,first,bestPick})=>{
    const kickoff=gameMarketDisplayTime(first);
    const book=String(rowField(first,"BOOK")||"baseline").trim();
    const isBaselineBook=!book||book.toLowerCase()==="baseline";
    const home=String(rowField(first,"HOME_TEAM")||"").trim().toUpperCase();
    const away=String(rowField(first,"AWAY_TEAM")||"").trim().toUpperCase();
    const featuredSelection=bestPick?pickDisplaySelection(bestPick):"";
    const featuredConfidence=bestPick?normalizeConfidence(rowField(bestPick,"confidence")):"";
    const featuredReason=bestPick?String(rowField(bestPick,"rationale")||"").trim():"";
    const featuredSource=bestPick?selectionMethodLabel(rowField(bestPick,"SELECTION_METHOD")||"VALIDATED_MODEL"):"";
    const marketRowsHTML=bestIdenticalGameQuotes(gameRows)
      .slice()
      .sort((a,b)=>{
        const aType=String(rowField(a,"MARKET_TYPE")).trim().toUpperCase();
        const bType=String(rowField(b,"MARKET_TYPE")).trim().toUpperCase();
        const order={MONEYLINE:0,SPREAD:1,TOTAL:2};
        const aSelected=!!pickMap.get(gameMarketPickKey(rowField(a,"GAME"),rowField(a,"MARKET_TYPE"),gameMarketSelectionText(a)));
        const bSelected=!!pickMap.get(gameMarketPickKey(rowField(b,"GAME"),rowField(b,"MARKET_TYPE"),gameMarketSelectionText(b)));
        if(aSelected!==bSelected)return aSelected?-1:1;
        if((order[aType]??9)!==(order[bType]??9))return (order[aType]??9)-(order[bType]??9);
        return gameMarketSelectionText(a).localeCompare(gameMarketSelectionText(b));
      })
      .map(row=>{
        const type=String(rowField(row,"MARKET_TYPE")).trim().toUpperCase();
        const selection=gameMarketSelectionText(row);
        const odds=rowField(row,"ODDS");
        const rowBook=String(rowField(row,"BOOK")||book||"baseline").trim();
        const rowIsBaseline=!rowBook||rowBook.toLowerCase()==="baseline";
        const matchingPick=pickMap.get(gameMarketPickKey(rowField(row,"GAME"),rowField(row,"MARKET_TYPE"),selection));
        const isPreferred=!!matchingPick;
        const confidence=matchingPick?normalizeConfidence(rowField(matchingPick,"confidence")):"";
        const tierClass=confidence==="SMASH"?"smash":confidence==="STRONG"?"strong":confidence==="LEAN"?"lean":"";
        const edge=matchingPick?teamMarketEdgeLabel(matchingPick):"";
        const modelHit=matchingPick?Number(rowField(matchingPick,"MODEL_HIT_RATE")):NaN;
        const implied=matchingPick?Number(rowField(matchingPick,"IMPLIED_PROBABILITY")):NaN;
        const fairOdds=matchingPick?rowField(matchingPick,"FAIR_ODDS","FAIR_LINE"):"";
        const rationale=matchingPick?String(rowField(matchingPick,"rationale")||"").trim():"";
        const bookLabel=rowIsBaseline?"Opening board":rowBook;
        const oddsText=rowIsBaseline
          ?type==="MONEYLINE"?"Baseline":"Baseline line"
          :gameMarketOddsLabel(odds);
        const edgeText=edge||"No ranked lean";
        const modelText=Number.isFinite(modelHit)?`${Math.round(modelHit*100)}% model`:"Model pending";
        const marketText=Number.isFinite(implied)?`${Math.round(implied*100)}% market`:"Market pending";
        const fairText=fairOdds!==""&&fairOdds!=null?`fair ${fmtOdds(fairOdds)}`:"";
        const stamp=rowField(row,'LAST_UPDATED','_generated_at');
        const detailText=rationale||teamMarketSummary(matchingPick)||`Best captured price for this exact selection and line. Snapshot: ${stamp||'unknown'}. Recheck availability and price with the sportsbook; this is not a recommendation.`;
        const teamMeta=type==="TOTAL"?"Game total":String(rowField(row,"TEAM")||"").trim().toUpperCase()||"Team side";
        return `<details class="game-market-matrix-row${isPreferred?" preferred":""}${tierClass?` ${tierClass}`:""}">
          <summary class="game-market-matrix-summary">
            <span class="game-market-cell game-market-cell-type">${esc(gameMarketTypeShortLabel(type))}</span>
            <span class="game-market-cell game-market-cell-selection">${esc(selection)}</span>
            <span class="game-market-cell game-market-cell-team">${esc(teamMeta)}</span>
            <span class="game-market-cell game-market-cell-price">${esc(oddsText)}</span>
            <span class="game-market-cell game-market-cell-edge">${esc(edgeText)}</span>
            <span class="game-market-cell game-market-cell-book">${esc(bookLabel)}</span>
            <span class="game-market-cell game-market-cell-status">${isPreferred?`<span class="market-status-dot ${tierClass||"preferred"}"></span>`:"<span class=\"market-status-dot idle\"></span>"}</span>
          </summary>
          <div class="game-market-matrix-detail">
            <div class="game-market-matrix-detail-grid">
              <div>${esc(detailText)}</div>
              <div class="game-market-detail-metrics">${esc([modelText,marketText,fairText].filter(Boolean).join(" · "))}</div>
            </div>
            ${featuredSource&&matchingPick?`<div class="game-market-detail-source">${esc(featuredSource)}${confidence?` · ${esc(confidence)}`:""}</div>`:""}
          </div>
        </details>`;
      }).join("");
    const featuredSummary=bestPick
      ?`<div class="game-market-hero"><div class="game-market-hero-main"><div class="game-market-hero-label">Top play</div><div class="game-market-hero-selection">${esc(featuredSelection||game)}</div><div class="game-market-hero-reason">${esc(featuredReason||"Current preseason board lean.")} ${esc(teamMarketSummary(bestPick))}.${featuredSource?` ${featuredSource}.`:""}</div></div><div class="game-market-hero-side"><div class="game-market-hero-tier">${esc(featuredConfidence||"LEAN")}</div><div class="game-market-hero-rank">#${esc(String(rowField(bestPick,"rank")||"—"))}</div></div></div>`
      :"";
    return `<section class="game-market-shell">
      <div class="game-market-shell-head">
        <div>
          <div class="analysis-eyebrow">Game markets</div>
          <div class="game-market-shell-title-row">${renderTeamLogoStack(away,home)}<div class="game-market-shell-title">${esc(game)}</div></div>
          <div class="game-market-shell-meta">${esc(kickoff)}</div>
        </div>
        <div class="game-market-shell-tape">
          <span>${esc(away||"AWAY")} @ ${esc(home||"HOME")}</span>
          <span>${esc(isBaselineBook?"Opening board":book)}</span>
          <span>${gameRows.length} rows</span>
        </div>
      </div>
      ${featuredSummary}
      ${teamDecisionContext(away,home)}
      <div class="game-market-matrix">
        <div class="game-market-matrix-head">
          <span>Market</span>
          <span>Selection</span>
          <span>Side</span>
          <span>Price</span>
          <span>Edge</span>
          <span>Book</span>
          <span></span>
        </div>
        ${marketRowsHTML}
      </div>
    </section>`;
  }).join("");

  const boardContext=hasLiveBookRows
    ?"Live sportsbook prices are posted for these preseason team markets."
    :"Only baseline schedule-market context is available right now. Live sportsbook prices have not loaded yet.";

  return `<section class="game-market-explorer">
    ${showHeader?`<div class="game-market-explorer-head">
      <div>
        <div class="analysis-eyebrow">Preseason board</div>
        <div class="game-market-explorer-title">Game Markets</div>
        <div class="game-market-explorer-copy">Spreads, moneylines, and totals are live even before player props open. Use this as the preseason market board instead of waiting on a player-prop feed.</div>
        <div class="game-market-explorer-copy" style="margin-top:6px">${esc(boardContext)}</div>
      </div>
      <div class="game-market-summary">
        <div class="game-market-summary-pill"><strong>${gameEntries.length}</strong><span>Games</span></div>
        <div class="game-market-summary-pill"><strong>${summaryCounts.SPREAD}</strong><span>Spreads</span></div>
        <div class="game-market-summary-pill"><strong>${summaryCounts.MONEYLINE}</strong><span>Moneylines</span></div>
        <div class="game-market-summary-pill"><strong>${summaryCounts.TOTAL}</strong><span>Totals</span></div>
      </div>
    </div>`:`<div class="game-market-summary" style="padding:0 16px 18px">
      <div class="game-market-summary-pill"><strong>${gameEntries.length}</strong><span>Games</span></div>
      <div class="game-market-summary-pill"><strong>${summaryCounts.SPREAD}</strong><span>Spreads</span></div>
      <div class="game-market-summary-pill"><strong>${summaryCounts.MONEYLINE}</strong><span>Moneylines</span></div>
      <div class="game-market-summary-pill"><strong>${summaryCounts.TOTAL}</strong><span>Totals</span></div>
    </div>`}
    <div class="props-toolbar" style="padding-top:6px">
      <div class="props-control">
        <label for="gameMarketSortSelect">Game market sort</label>
        <select id="gameMarketSortSelect"><option value="KICKOFF" ${sortMode==="KICKOFF"?"selected":""}>Kickoff</option><option value="MARKETS" ${sortMode==="MARKETS"?"selected":""}>Most rows</option></select>
      </div>
    </div>
    <div class="props-filter">${typeChips}</div>
    ${gameEntries.length?cards:`<div class="props-pass"><div class="props-pass-title">No game markets match these filters</div><div class="props-pass-copy">${hasLiveBookRows?"Try a different team or clear the search. Live preseason team markets exist, but this slice of the board is empty.":"Try a different team or clear the search. Only baseline market context is available right now, so a live sportsbook slice may still be empty."}</div></div>`}
  </section>`;
}

function getStatParlayCombos(board,legs){
  if(board.length<legs)return[];
  const combos=[];
  const pool=board.slice(0,legs<=2?12:15);
  function gen(start,current){
    if(current.length===legs){
      const teams=current.map(d=>d.team);
      const uniqueTeams=new Set(teams);
      // Max 2 from same team
      const teamCounts={};
      for(const t of teams){teamCounts[t]=(teamCounts[t]||0)+1;if(teamCounts[t]>2)return}
      const score=current.reduce((s,d)=>s+d.score,0);
      const avgHitRate=current.reduce((s,d)=>s+d.hitRate,0)/legs;
      const avgEdge=current.reduce((s,d)=>s+d.edge,0)/legs;
      combos.push({players:current.slice(),score,avgHitRate,avgEdge,teams:[...uniqueTeams]});
      return;
    }
    for(let i=start;i<pool.length&&combos.length<300;i++){
      // Unique players
      if(current.some(c=>c.name===pool[i].name))continue;
      current.push(pool[i]);
      gen(i+1,current);
      current.pop();
    }
  }
  gen(0,[]);
  combos.sort((a,b)=>b.score-a.score);
  return combos.slice(0,8);
}

function renderMarketParlays(stat,label){
  const rawBoard=getStatParlayBoard(stat);
  const board=rawBoard.filter(player=>player.edge>=0.05);
  const combos2=getStatParlayCombos(board,2);
  const combos3=getStatParlayCombos(board,3);
  let html=`<section class="combo-section" style="margin-top:12px;border-top:1px solid var(--border-1);padding-top:16px"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px"><div class="combo-title">${label} Parlays</div><div style="color:var(--ink-muted);font-size:var(--t-xs)">${board.length} positive-edge candidates</div></div><div style="color:var(--ink-muted);font-size:var(--t-xs);margin:-2px 0 10px">Combination recommendations from this board. Every leg must clear the +5% edge floor.</div>`;
  if(board.length<2){
    const reason=rawBoard.length?`${rawBoard.length} OVER candidate${rawBoard.length===1?" is":"s are"} available, but fewer than two clear +5% edge. Pass this market.`:"No eligible player props with 3+ games of data.";
    return html+`<div class="empty" style="padding:22px 8px">No positive-edge ${label.toLowerCase()} parlay is available. ${reason}</div></section>`;
  }
  const renderCombos=(combos,legs)=>combos.length?`<div style="margin-top:12px"><div class="combo-title">Best ${legs}-Leg Combinations</div><div class="combo-grid">${combos.map((combo,i)=>`<div class="combo-card ${i===0?"best":""}"><span class="combo-rank">#${i+1}</span><span class="combo-players">${combo.players.map(player=>playerLink(player.name,stat,player.dkLine||"")).join(" + ")}</span><span class="combo-score">${(combo.avgHitRate*100).toFixed(0)}% avg</span><div class="combo-teams">${combo.teams.join(" · ")} · Avg edge: +${(combo.avgEdge*100).toFixed(0)}%</div></div>`).join("")}</div></div>`:"";
  return html+renderCombos(combos2,2)+renderCombos(combos3,3)+`</section>`;
}

function draftGameId(row){
  const gamePk=String(rowField(row,"game_pk","GAME_PK","game_id","GAME_ID")||"").trim();
  if(gamePk)return`pk:${gamePk}`;
  const home=String(rowField(row,"home_abbr","HOME_ABBR")||"").trim().toUpperCase();
  const away=String(rowField(row,"away_abbr","AWAY_ABBR")||"").trim().toUpperCase();
  const pair=entryPairId(home,away);
  return pair?`pair:${pair}`:"";
}

function getDraftSlateGames(){
  return getMemo("draftSlateGames",()=>{
    const nowMs=Date.now();
    const cutoffMs=nowMs+(DRAFT_SLATE_WINDOW_DAYS*24*60*60*1000);
    const games=[];const seen=new Set();
    for(const row of st.schedule||[]){
      const id=draftGameId(row);
      const startMs=scheduleRowStartMs(row);
      if(!id||seen.has(id)||!Number.isFinite(startMs)||startMs<nowMs||startMs>cutoffMs)continue;
      seen.add(id);
      const home=String(rowField(row,"home_abbr","HOME_ABBR")||"").trim().toUpperCase();
      const away=String(rowField(row,"away_abbr","AWAY_ABBR")||"").trim().toUpperCase();
      games.push({id,home,away,label:`${away} @ ${home}`,startMs,started:!!(startMs&&Date.now()>=startMs)});
    }
    if(!games.length){
      for(const row of [...(st.tonight||[]),...(st.pTonight||[])]){
        const team=String(rowField(row,"team_abbr")||"").trim().toUpperCase();
        const opp=String(rowField(row,"opp_abbr_tonight","tonight_opp","opp_abbr")||"").trim().toUpperCase();
        const pair=entryPairId(team,opp);
        const id=pair?`pair:${pair}`:"";
        if(!id||seen.has(id))continue;
        seen.add(id);
        const startMs=getScheduleStartMs(team,opp);
        if(Number.isFinite(startMs)&&(startMs<nowMs||startMs>cutoffMs))continue;
        games.push({id,home:"",away:"",label:`${team} vs ${opp}`,startMs,started:!!(startMs&&Date.now()>=startMs)});
      }
    }
    return games.sort((a,b)=>(a.startMs||Number.MAX_SAFE_INTEGER)-(b.startMs||Number.MAX_SAFE_INTEGER)||a.label.localeCompare(b.label));
  });
}

function draftSlateSignature(games=getDraftSlateGames()){return games.map(game=>game.id).sort().join("|")}
function persistDraftSlate(){
  localStorage.setItem(DRAFT_SLATE_KEY,JSON.stringify({
    signature:st.draftSlate.signature,
    selectedIds:[...st.draftSlate.selectedIds]
  }));
}
function syncDraftSlateSelection(){
  const games=getDraftSlateGames();
  const signature=draftSlateSignature(games);
  const valid=new Set(games.map(game=>game.id));
  if(st.draftSlate.signature!==signature){
    st.draftSlate.signature=signature;
    st.draftSlate.selectedIds=new Set(valid);
    st.drafted.clear();
  }else{
    st.draftSlate.selectedIds=new Set([...st.draftSlate.selectedIds].filter(id=>valid.has(id)));
  }
  persistDraftSlate();
}
function draftSlateSelection(){
  const games=getDraftSlateGames();
  if(!st.draftSlate.signature)return new Set(games.map(game=>game.id));
  return st.draftSlate.selectedIds;
}
function draftRowGameId(row){
  const direct=draftGameId(row);
  if(direct)return direct;
  const team=String(rowField(row,"team_abbr")||"").trim().toUpperCase();
  const opp=String(rowField(row,"opp_abbr_tonight","tonight_opp","opp_abbr")||"").trim().toUpperCase();
  const pair=entryPairId(team,opp);
  const games=getDraftSlateGames();
  const matches=games.filter(game=>entryPairId(game.home,game.away)===pair);
  if(matches.length)return matches[0].id;
  // Existing sheets may still contain a player's last historical opponent.
  // A single selected game for their team is enough to place them safely.
  const teamMatches=games.filter(game=>game.home===team||game.away===team);
  return teamMatches.length===1?teamMatches[0].id:(pair?`pair:${pair}`:"");
}
function draftRowInSlate(row){return draftSlateSelection().has(draftRowGameId(row))}
function draftSlateMemoKey(){return [...draftSlateSelection()].sort().join(",")||"none"}
function applyDraftSlateSelection(ids){
  st.draftSlate.signature=draftSlateSignature();
  st.draftSlate.selectedIds=new Set(ids);
  st.drafted.clear();
  persistDraftSlate();
  render();
}
function toggleDraftSlatePanel(){st.draftSlate.panelOpen=!st.draftSlate.panelOpen;render()}
function toggleDraftSlateGame(id){
  const selected=new Set(draftSlateSelection());
  if(selected.has(id))selected.delete(id);else selected.add(id);
  applyDraftSlateSelection(selected);
}
function draftEasternHour(startMs){
  if(!startMs)return null;
  const hour=Number(new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"numeric",hour12:false}).format(new Date(startMs)));
  return Number.isFinite(hour)?hour:null;
}
function setDraftSlatePreset(preset){
  const games=getDraftSlateGames();
  let selected=[];
  if(preset==="all")selected=games.map(game=>game.id);
  else if(preset==="open")selected=games.filter(game=>!game.started).map(game=>game.id);
  else if(preset==="after7")selected=games.filter(game=>(draftEasternHour(game.startMs)??-1)>=19).map(game=>game.id);
  else if(preset==="after9")selected=games.filter(game=>(draftEasternHour(game.startMs)??-1)>=21).map(game=>game.id);
  applyDraftSlateSelection(selected);
}
function draftSlatePreset(){
  const games=getDraftSlateGames();
  const selected=draftSlateSelection();
  const same=ids=>ids.length===selected.size&&ids.every(id=>selected.has(id));
  if(same(games.map(game=>game.id)))return"all";
  if(same(games.filter(game=>!game.started).map(game=>game.id)))return"open";
  if(same(games.filter(game=>(draftEasternHour(game.startMs)??-1)>=19).map(game=>game.id)))return"after7";
  if(same(games.filter(game=>(draftEasternHour(game.startMs)??-1)>=21).map(game=>game.id)))return"after9";
  if(!selected.size)return"clear";
  return"custom";
}
function draftDisplayTime(startMs){
  if(!Number.isFinite(startMs))return"";
  return new Date(startMs).toLocaleString("en-US",{weekday:"short",hour:"numeric",minute:"2-digit",timeZone:"America/New_York",timeZoneName:"short"});
}
function renderDraftSlateSelector(){
  const games=getDraftSlateGames();
  const selected=draftSlateSelection();
  const selectedGames=games.filter(game=>selected.has(game.id));
  const previewGames=selectedGames.slice(0,5);
  const hiddenCount=Math.max(0,selectedGames.length-previewGames.length);
  const starts=selectedGames.map(game=>game.startMs).filter(Boolean).sort((a,b)=>a-b);
  const range=starts.length?starts.length===1?draftDisplayTime(starts[0]):`${draftDisplayTime(starts[0])}–${draftDisplayTime(starts[starts.length-1])}`:"No start window";
  const preset=draftSlatePreset();
  const summary=selectedGames.length===games.length&&games.length
    ?`All ${games.length} upcoming games · ${range}`
    :selectedGames.length
      ?`${selectedGames.length} of ${games.length} games · ${range}`
      :`0 of ${games.length} games selected`;
  const firstKickoff=starts.length?draftDisplayTime(starts[0]):"—";
  const lastKickoff=starts.length?draftDisplayTime(starts[starts.length-1]):"—";
  return`<section class="draft-slate"><div class="draft-slate-head"><div><div class="draft-slate-title">Contest slate</div><div class="draft-slate-summary">${summary}</div></div><button class="draft-slate-toggle" onclick="toggleDraftSlatePanel()">${st.draftSlate.panelOpen?"Done":"Choose games"}</button></div>${selectedGames.length?`<div class="draft-slate-strip"><span><strong>${selectedGames.length}</strong> in pool</span><span><strong>${firstKickoff}</strong> first lock</span><span><strong>${lastKickoff}</strong> last lock</span></div><div class="draft-slate-preview">${previewGames.map(game=>`<div class="draft-slate-row"><span class="draft-slate-row-matchup">${esc(game.label)}</span><span class="draft-slate-row-time">${draftDisplayTime(game.startMs)||"Time TBD"}</span></div>`).join("")}${hiddenCount?`<div class="draft-slate-row more"><span class="draft-slate-row-matchup">+${hiddenCount} more games in chooser</span><span class="draft-slate-row-time">Edit slate</span></div>`:""}</div>`:""}${st.draftSlate.panelOpen?`<div class="draft-slate-panel"><div class="draft-slate-presets"><button class="draft-slate-preset${preset==="all"?" active":""}" onclick="setDraftSlatePreset('all')">Next ${DRAFT_SLATE_WINDOW_DAYS} days</button><button class="draft-slate-preset${preset==="open"?" active":""}" onclick="setDraftSlatePreset('open')">Open games</button><button class="draft-slate-preset${preset==="after7"?" active":""}" onclick="setDraftSlatePreset('after7')">7 PM+</button><button class="draft-slate-preset${preset==="after9"?" active":""}" onclick="setDraftSlatePreset('after9')">9 PM+</button><button class="draft-slate-preset${preset==="clear"?" active":""}" onclick="setDraftSlatePreset('clear')">Clear</button></div><div class="draft-game-grid">${games.map(game=>`<button class="draft-game-option${selected.has(game.id)?" selected":""}" onclick="toggleDraftSlateGame('${esc(game.id)}')"><span class="draft-game-check">✓</span><span><span class="draft-game-matchup">${esc(game.label)}</span><span class="draft-game-status">${game.started?"Started / locked":"Available"}</span></span><span class="draft-game-time">${draftDisplayTime(game.startMs)||"TBD"}</span></button>`).join("")}</div><div class="draft-slate-note">Use this to narrow the board to the next ${DRAFT_SLATE_WINDOW_DAYS} days of TNF, SNF, MNF, showdown, or any custom contest slice.</div></div>`:""}</section>`;
}

function nflMetricLabel(metric){
  const key=normalizePropMetric(metric);
  const labels={
    REC:"Receptions",REC_YDS:"Receiving Yards",REC_TDS:"Receiving Touchdowns",
    RUSH_YDS:"Rushing Yards",RUSH_TDS:"Rushing Touchdowns",CARRIES:"Carries",
    TGT:"Targets",ANY_TD:"Anytime Touchdown",UD_FP:"Underdog Fantasy Points",
    PASS_YDS:"Passing Yards",PASS_TDS:"Passing Touchdowns",COMP:"Completions",
    ATT:"Attempts",INT:"Interceptions"
  };
  return labels[key]||key.replace(/_/g," ");
}

function nflHomeAwayLabel(row,teamHint=""){
  const raw=String(rowField(row,"home_away","HOME_AWAY")||"").trim().toUpperCase();
  if(raw){
    if(raw.startsWith("H"))return "Home";
    if(raw.startsWith("A"))return "Away";
  }
  const team=String(rowField(row,"team_abbr","TEAM_ABBR","team","TEAM")||teamHint||"").trim().toUpperCase();
  const opp=String(rowField(row,"opp_abbr","OPP_ABBR","opp","OPP")||"").trim().toUpperCase();
  const week=String(rowField(row,"week","WEEK")||"").trim();
  const season=String(rowField(row,"season","SEASON")||"").trim();
  if(!team||!opp)return "—";
  const scheduled=(st.schedule||[]).find(game=>{
    const home=String(rowField(game,"home_abbr","HOME_ABBR","home_team_abbr")||"").trim().toUpperCase();
    const away=String(rowField(game,"away_abbr","AWAY_ABBR","away_team_abbr")||"").trim().toUpperCase();
    const gameWeek=String(rowField(game,"week","WEEK")||"").trim();
    const gameSeason=String(rowField(game,"season","SEASON")||"").trim();
    const weekMatch=!week||!gameWeek||week===gameWeek;
    const seasonMatch=!season||!gameSeason||season===gameSeason;
    return weekMatch&&seasonMatch&&((home===team&&away===opp)||(home===opp&&away===team));
  });
  if(scheduled){
    const home=String(rowField(scheduled,"home_abbr","HOME_ABBR","home_team_abbr")||"").trim().toUpperCase();
    return home===team?"Home":"Away";
  }
  return "—";
}

function nflPlayerProps(name){
  const key=normalizePlayerName(name);
  return (st.props||[]).filter(row=>normalizePlayerName(rowField(row,"PLAYER_NAME"))===key);
}

function nflPrimaryMarket(props,isQb){
  const order=isQb
    ?["UD_FP","PASS_YDS","PASS_TDS","COMP","ATT","INT","RUSH_YDS"]
    :["UD_FP","REC_YDS","REC","TGT","RUSH_YDS","CARRIES","ANY_TD","REC_TDS","RUSH_TDS"];
  for(const metric of order){
    const hit=props.find(row=>normalizePropMetric(rowField(row,"METRIC"))===metric);
    if(hit)return hit;
  }
  return props[0]||null;
}

function nflWeeklyProjectionValue(row,isQb){
  const rec=toNum(rowField(row,"receptions","REC","Seas_REC","L5_REC"));
  const recYds=toNum(rowField(row,"receiving_yards","REC_YDS","Seas_REC_YDS","L5_REC_YDS"));
  const recTds=toNum(rowField(row,"receiving_tds","REC_TDS","Seas_REC_TDS","L5_REC_TDS"));
  const rushYds=toNum(rowField(row,"rushing_yards","RUSH_YDS","Seas_RUSH_YDS","L5_RUSH_YDS"));
  const rushTds=toNum(rowField(row,"rushing_tds","RUSH_TDS","Seas_RUSH_TDS","L5_RUSH_TDS"));
  const passYds=toNum(rowField(row,"passing_yards","PASS_YDS","Seas_PASS_YDS","L5_PASS_YDS"));
  const passTds=toNum(rowField(row,"passing_tds","PASS_TDS","Seas_PASS_TDS","L5_PASS_TDS"));
  const passInts=toNum(rowField(row,"passing_interceptions","INT","Seas_INT","L5_INT"));
  const seasonPpr=toNum(rowField(row,"fantasy_points_ppr","FANTASY_POINTS_PPR","Seas_UD_FP"));
  let points=0;
  if(isQb){
    points=(passYds*0.04)+(passTds*4)-(passInts)+(rushYds*0.1)+(rushTds*6);
  }else{
    points=(rec*0.5)+(recYds*0.1)+(recTds*6)+(rushYds*0.1)+(rushTds*6);
  }
  return points>0?points:seasonPpr;
}

function nflWeeklyUsageSummary(row,isQb){
  if(isQb){
    const att=toNum(rowField(row,"attempts","ATT","Seas_ATT","L5_ATT"));
    const py=toNum(rowField(row,"passing_yards","PASS_YDS","Seas_PASS_YDS","L5_PASS_YDS"));
    const td=toNum(rowField(row,"passing_tds","PASS_TDS","Seas_PASS_TDS","L5_PASS_TDS"));
    const ry=toNum(rowField(row,"rushing_yards","RUSH_YDS","Seas_RUSH_YDS","L5_RUSH_YDS"));
    const bits=[];
    if(att)bits.push(`${att.toFixed(1)} att`);
    if(py)bits.push(`${py.toFixed(0)} pass yds`);
    if(td)bits.push(`${td.toFixed(1)} pass TD`);
    if(ry)bits.push(`${ry.toFixed(0)} rush yds`);
    return bits.join(" · ");
  }
  const targets=toNum(rowField(row,"targets","TGT","Seas_TGT","L5_TGT"));
  const carries=toNum(rowField(row,"carries","CARRIES","Seas_CARRIES","L5_CARRIES"));
  const share=toNum(rowField(row,"target_share","TARGET_SHARE"))*100;
  const snap=toNum(rowField(row,"snap_pct","SNAP_PCT","offense_pct"))*100;
  const bits=[];
  if(targets)bits.push(`${targets.toFixed(1)} tgt`);
  if(carries)bits.push(`${carries.toFixed(1)} car`);
  if(share)bits.push(`${share.toFixed(0)}% share`);
  if(snap)bits.push(`${snap.toFixed(0)}% snap`);
  return bits.join(" · ");
}

function getWeeklyProjectionBoard(){
  return getMemo(`weeklyProjectionBoard:${draftSlateMemoKey()}`,()=>{
    const rows=[];
    const addRow=(row,isQb)=>{
      const name=cleanName(rowField(row,"player_name","PLAYER_NAME"));
      const team=String(rowField(row,"team_abbr","TEAM_ABBR")).trim().toUpperCase();
      const opp=String(rowField(row,"opp_abbr_tonight","opp_abbr","OPP_ABBR")).trim().toUpperCase();
      const pos=String(rowField(row,"pos","position","POS")||(isQb?"QB":"")).trim().toUpperCase();
      if(!name||!team||!opp||!pos)return;
      const props=nflPlayerProps(name);
      const market=nflPrimaryMarket(props,isQb);
      const flags=getSampleFlags(name,isQb);
      const lock=getLockInfo(name,isQb);
      rows.push({
        id:`${normalizePlayerName(name)}|${pos}`,
        name,team,opp,pos,isQb,
        projection:nflWeeklyProjectionValue(row,isQb),
        usage:nflWeeklyUsageSummary(row,isQb),
        propsCount:props.length,
        marketMetric:market?normalizePropMetric(rowField(market,"METRIC")):"",
        marketLine:market?rowField(market,"DK_LINE"):"",
        pick:getPick(name),
        returning:flags.returning,
        limited:flags.limited,
        started:lock.started,
        startText:gameStartTimeForTeams(team,opp),
      });
    };
    (st.tonight||[]).forEach(row=>{if(draftRowInSlate(row))addRow(row,false)});
    (st.pTonight||[]).forEach(row=>{if(draftRowInSlate(row))addRow(row,true)});
    return rows.sort((a,b)=>(b.projection||0)-(a.projection||0)||a.name.localeCompare(b.name));
  });
}

function getDraftBoard(){
  return getMemo(`draftBoard:${draftSlateMemoKey()}`,()=>{
  const board=[];
  const aiMap=new Map();
  st.picks.forEach(p=>{if(p.player)aiMap.set(normalizePlayerName(p.player),p)});
  for(const p of st.tonight){
    if(!draftRowInSlate(p))continue;
    const name=p.player_name;if(!name)continue;
    const logs=getPlayerLogs(name,false);
    if(!logs.length)continue;const most=logs[0]||{};
    const rec=toNum(rowField(most,"Seas_REC","receptions","REC"));
    const recYds=toNum(rowField(most,"Seas_REC_YDS","receiving_yards","REC_YDS"));
    const rushYds=toNum(rowField(most,"Seas_RUSH_YDS","rushing_yards","RUSH_YDS"));
    const recTds=toNum(rowField(most,"Seas_REC_TDS","receiving_tds","REC_TDS"));
    const rushTds=toNum(rowField(most,"Seas_RUSH_TDS","rushing_tds","RUSH_TDS"));
    const targets=toNum(rowField(most,"Seas_TGT","targets","TGT"));
    const carries=toNum(rowField(most,"Seas_CARRIES","carries","CARRIES"));
    const projUD=toNum(rowField(most,"Seas_UD_FP","fantasy_points_ppr"))||((rec*0.5)+(recYds*0.1)+(rushYds*0.1)+(recTds*6)+(rushTds*6));
    const l7Rec=toNum(rowField(most,"L7_REC","receptions","REC"));
    const l7RecYds=toNum(rowField(most,"L7_REC_YDS","receiving_yards","REC_YDS"));
    const l7RushYds=toNum(rowField(most,"L7_RUSH_YDS","rushing_yards","RUSH_YDS"));
    const l7RecTds=toNum(rowField(most,"L7_REC_TDS","receiving_tds","REC_TDS"));
    const l7RushTds=toNum(rowField(most,"L7_RUSH_TDS","rushing_tds","RUSH_TDS"));
    const l7UD=toNum(rowField(most,"L7_UD_FP"))||((l7Rec*0.5)+(l7RecYds*0.1)+(l7RushYds*0.1)+(l7RecTds*6)+(l7RushTds*6));
    const ai=aiMap.get(normalizePlayerName(name)),isSmash=ai&&normalizeConfidence(ai.confidence)==="SMASH";
    const pos=String(rowField(p,"position","pos","POS")||"FLEX").toUpperCase();
    const flags=getSampleFlags(name,false);
    board.push({name,team:p.team_abbr||"",opp:p.opp_abbr_tonight||"",projUD:projUD.toFixed(1),l7UD:l7UD.toFixed(1),rec,recYds,rushYds,recTds,rushTds,targets,carries,isSmash,isPitcher:false,pos,returning:flags.returning,limitedSample:flags.limited});
  }
  for(const p of st.pTonight){
    if(!draftRowInSlate(p))continue;
    const name=p.player_name;if(!name)continue;
    const logs=getPlayerLogs(name,true);
    if(!logs.length)continue;const most=logs[0]||{};
    const passYds=toNum(rowField(most,"Seas_PASS_YDS","passing_yards","PASS_YDS"));
    const passTds=toNum(rowField(most,"Seas_PASS_TDS","passing_tds","PASS_TDS"));
    const rushYds=toNum(rowField(most,"Seas_RUSH_YDS","rushing_yards","RUSH_YDS"));
    const ints=toNum(rowField(most,"Seas_INT","passing_interceptions","INT"));
    const attempts=toNum(rowField(most,"Seas_ATT","attempts","ATT"));
    const projUD=toNum(rowField(most,"Seas_UD_FP","fantasy_points_ppr"))||((passYds*0.04)+(passTds*4)+(rushYds*0.1)-ints);
    const l3PassYds=toNum(rowField(most,"L3_PASS_YDS","passing_yards","PASS_YDS"));
    const l3PassTds=toNum(rowField(most,"L3_PASS_TDS","passing_tds","PASS_TDS"));
    const l3RushYds=toNum(rowField(most,"L3_RUSH_YDS","rushing_yards","RUSH_YDS"));
    const l3Ints=toNum(rowField(most,"L3_INT","passing_interceptions","INT"));
    const l7UD=toNum(rowField(most,"L7_UD_FP"))||((l3PassYds*0.04)+(l3PassTds*4)+(l3RushYds*0.1)-l3Ints);
    const ai=aiMap.get(normalizePlayerName(name)),isSmash=ai&&normalizeConfidence(ai.confidence)==="SMASH";
    const flags=getSampleFlags(name,true);
    board.push({name,team:p.team_abbr||"",opp:p.opp_abbr_tonight||"",projUD:projUD.toFixed(1),l7UD:l7UD.toFixed(1),passYds,passTds,rushYds,ints,attempts,isSmash,isPitcher:true,pos:"QB",returning:flags.returning,limitedSample:flags.limited});
  }
  board.sort((a,b)=>parseFloat(b.projUD)-parseFloat(a.projUD));
  return board;
  });
}

function getOpponentPassDefenseAllowance(teamAbbr){
  const row=getTeamRanking(teamAbbr);
  return row?toNum(rowField(row,"passing_yards")):0;
}

function getDraftStacks(){
  return getMemo(`draftStacks:${draftSlateMemoKey()}`,()=>{
    const board=getDraftBoard().filter(p=>!p.isPitcher);
    const byName=new Map(board.map(p=>[normalizePlayerName(p.name),p]));
    const byTeam=new Map();
    for(const row of st.tonight||[]){
      const key=normalizePlayerName(row.player_name);
      if(!key||!byName.has(key))continue;
      const team=row.team_abbr||"";
      if(!byTeam.has(team))byTeam.set(team,[]);
      byTeam.get(team).push(row);
    }
    const pairs=[];const seen=new Set();
    for(const [team,rows] of byTeam.entries()){
      for(let i=0;i<rows.length;i++){
        for(let j=i+1;j<rows.length;j++){
          const ra=rows[i],rb=rows[j];
          const a=byName.get(normalizePlayerName(ra.player_name));
          const b=byName.get(normalizePlayerName(rb.player_name));
          if(!a||!b)continue;
          const key=[normalizePlayerName(a.name),normalizePlayerName(b.name)].sort().join("|");
          if(seen.has(key))continue;
          seen.add(key);
          const venue=ra.venue_tonight||rb.venue_tonight||"";
          const opponentPassDefense=getOpponentPassDefenseAllowance(a.opp);
          const sameArchetype=(["WR","TE"].includes(a.pos)&&["WR","TE"].includes(b.pos))||(["RB"].includes(a.pos)&&["WR","TE"].includes(b.pos));
          const recentBoost=(toNum(a.l7UD)>toNum(a.projUD)?1:0)+(toNum(b.l7UD)>toNum(b.projUD)?1:0);
          const proj=toNum(a.projUD)+toNum(b.projUD);
          const score=proj+(opponentPassDefense>240?4:0)+(sameArchetype?2:0)+recentBoost;
          const tags=[];
          if(opponentPassDefense>240)tags.push("⚡ SOFT PASS DEFENSE");
          if(sameArchetype)tags.push("🔗 TEAM CORRELATION");
          if(team===ra.team_abbr&&team===rb.team_abbr)tags.push("🔗 CORRELATED");
          pairs.push({players:[a,b],score,combinedProj:proj.toFixed(1),tags,team,opp:a.opp,opponentPassDefense,venue});
        }
      }
    }
    return pairs.sort((a,b)=>b.score-a.score).slice(0,10);
  });
}

function getDraftStackTagMap(){
  return getMemo(`draftStackTags:${draftSlateMemoKey()}`,()=>{
    const map=new Map();
    getDraftStacks().forEach(stack=>{
      stack.players.forEach(p=>{
        const key=normalizePlayerName(p.name);
        if(!map.has(key))map.set(key,new Set());
        stack.tags.forEach(tag=>map.get(key).add(tag));
      });
    });
    return map;
  });
}


const STATS_WINDOWS=[['last_7d','Last 7 days'],['last_30d','Last 30 days'],['last_90d','Last 90 days'],['all_time','All time']];
const STATS_BREAK_EVEN=0.524;

function entryField(row,keys){for(const k of keys){if(row&&row[k]!==undefined&&row[k]!==null&&String(row[k]).trim()!=='')return row[k]}return ''}
function entryMetric(m){return typeof normalizePropMetric==='function'?normalizePropMetric(m):(typeof normalizePropName==='function'?normalizePropName(m):String(m||'').trim().toUpperCase())}
function entryPropLabel(metric){const key=entryMetric(metric);return propTypeLabel(key)}
function entryTeam(row){return String(entryField(row,['team_abbr','TEAM_ABBREVIATION','TEAM','team','teamAbbr','TEAM_ABBR'])||'').trim().toUpperCase()}
function entryOpp(row){return String(entryField(row,['opp_abbr_tonight','TONIGHT_OPP','OPP','opponent','OPPONENT','opp'])||'').trim().toUpperCase()}
function entryPlayer(row){return cleanName(entryField(row,['player_name','PLAYER_NAME','PLAYER','player','Player']))}
function entryPairId(a,b){a=String(a||'').trim().toUpperCase();b=String(b||'').trim().toUpperCase();if(!a||!b)return '';return [a,b].sort().join('|')}
function entryGameFromText(game){const s=String(game||'').trim();const m=s.match(/\b([A-Z]{2,4})\s*(?:@|vs\.?|VS)\s*([A-Z]{2,4})\b/);if(!m)return null;return {id:entryPairId(m[1],m[2]),label:s,teams:[m[1],m[2]]}}
function entryTodayISO(){const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).reduce((a,p)=>(a[p.type]=p.value,a),{});return `${parts.year}-${parts.month}-${parts.day}`}
function entryDateISO(v){if(v===undefined||v===null||String(v).trim()==='')return '';const raw=String(v).trim();if(/^\d{4}-\d{2}-\d{2}$/.test(raw))return raw;const md=raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);if(md)return `${md[3]}-${md[1].padStart(2,"0")}-${md[2].padStart(2,"0")}`;const n=Number(raw);if(Number.isFinite(n)&&n>20000&&n<90000){const d=new Date(Math.round((n-25569)*86400*1000));return d.toISOString().slice(0,10)}const d=new Date(raw);if(Number.isNaN(d.getTime()))return typeof normalizeDate==='function'?normalizeDate(raw):'';const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d).reduce((a,p)=>(a[p.type]=p.value,a),{});return `${parts.year}-${parts.month}-${parts.day}`}
function entryRowDate(row){return entryField(row,['DATE','date','GAME_DATE','game_date','Date','GAME_DAY','game_day','gameday','GAMEDAY','start_date','START_DATE','commence_time','COMMENCE_TIME','game_time','GAME_TIME','gametime','GAMETIME','start_time','START_TIME'])}
function entryRowIsToday(row){const raw=entryRowDate(row);const iso=entryDateISO(raw);return !iso||iso===entryTodayISO()}
function entryStartValue(row){
  const explicit=entryField(row,['commence_time','COMMENCE_TIME','start_time','START_TIME']);
  if(explicit)return explicit;
  const date=entryDateISO(entryField(row,['GAME_DATE','game_date','gameday','GAMEDAY','DATE','date']));
  const time=entryField(row,['GAME_TIME','game_time','gametime','GAMETIME']);
  return date&&time?`${date} ${time}`:(time||date);
}
function entryStartMeta(v){
  if(v===undefined||v===null||String(v).trim()==='')return{ms:Number.POSITIVE_INFINITY,quality:0};
  const raw=String(v).trim();
  const dateOnly=/^\d{4}-\d{2}-\d{2}$/.test(raw);
  const timeOnly=raw.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)(?:\s*(?:EDT|EST|ET))?$/i);
  const eastern=parseEasternTimestamp(raw);
  let parsed=Number.isFinite(eastern)?new Date(eastern):(timeOnly?new Date(`${entryTodayISO()}T${String((Number(timeOnly[1])%12)+(timeOnly[3].toUpperCase()==="PM"?12:0)).padStart(2,"0")}:${timeOnly[2]}:00-04:00`):new Date(raw));
  if(Number.isNaN(parsed.getTime()))return{ms:Number.POSITIVE_INFINITY,quality:0};
  return{ms:parsed.getTime(),quality:dateOnly?1:2};
}
function entryStartMs(v){return entryStartMeta(v).ms}
function entryDisplayTime(v){const ms=entryStartMs(v);if(!Number.isFinite(ms))return '';return new Date(ms).toLocaleString('en-US',{weekday:'short',hour:'numeric',minute:'2-digit',timeZone:'America/New_York',timeZoneName:'short'})}
function entryAllPicks(){return Array.isArray(st.picks)&&st.picks.length?st.picks:(Array.isArray(st.aiPicks)?st.aiPicks:[])}
function entryRosterRows(){const rows=[];const add=(arr,type)=>{(arr||[]).forEach(r=>{const player=entryPlayer(r),team=entryTeam(r),opp=entryOpp(r);if(player&&team&&opp)rows.push({player,team,opp,type,row:r,id:entryPairId(team,opp)})})};add(st.tonight,'player');add(st.pTonight,'player');add(st.gTonight,'player');return rows}
function getEntryGames(){return getMemo('gameEntry:games',()=>{
  const byId=new Map();
  const add=(id,label,teams=[],time='',source='derived')=>{
    if(!id)return;
    const start=entryStartMeta(time);
    const baseLabel=label||teams.join(' vs ');
    const sourcePriority=source==='schedule'?2:(source==='pick'?1:0);
    if(!byId.has(id)){
      byId.set(id,{id,baseLabel,teams,time,sortTime:start.ms,timeQuality:start.quality,timeSourcePriority:sourcePriority});
      return;
    }
    const g=byId.get(id);
    if((baseLabel||'').includes('@'))g.baseLabel=baseLabel;
    if(sourcePriority>g.timeSourcePriority||(sourcePriority===g.timeSourcePriority&&(start.quality>g.timeQuality||(start.quality===g.timeQuality&&start.ms<g.sortTime)))){
      g.time=time;g.sortTime=start.ms;g.timeQuality=start.quality;g.timeSourcePriority=sourcePriority;
    }
  };
  entryLatestPicks().forEach(p=>{const g=entryGameFromText(rowField(p,"game","matchup"));if(g)add(g.id,`${g.teams[0]} @ ${g.teams[1]}`,g.teams,entryStartValue(p),'pick')});
  entryRosterRows().forEach(r=>{if(entryRowIsToday(r.row))add(r.id,`${r.team} vs ${r.opp}`,[r.team,r.opp],entryStartValue(r.row))});
  (st.schedule||[]).forEach(r=>{
    if(!entryRowIsToday(r))return;
    const away=String(entryField(r,['away_team','AWAY_TEAM','away','AWAY','away_abbr','away_team_abbr'])||'').toUpperCase();
    const home=String(entryField(r,['home_team','HOME_TEAM','home','HOME','home_abbr','home_team_abbr'])||'').toUpperCase();
    if(away&&home)add(entryPairId(away,home),`${away} @ ${home}`,[away,home],entryStartValue(r),'schedule');
  });
  const now=Date.now();
  return [...byId.values()].map(g=>({...g,label:g.baseLabel,timeText:entryDisplayTime(g.time),started:Number.isFinite(g.sortTime)&&g.sortTime<=now}))
    .sort((a,b)=>(a.started-b.started)||(a.started?(b.sortTime-a.sortTime):(a.sortTime-b.sortTime))||a.baseLabel.localeCompare(b.baseLabel));
})}
// Display-only start-time lookup. Unlike getEntryGames() (which filters to today
// for the Game Builder), this reads every schedule row regardless of date so the
// passive time labels on Shortlist/Picks/dashboard don't blank out when the
// Schedule tab lags a day behind. Memoized on dataVersion, so it refreshes with data.
function gameTimeLookup(){return getMemo('gameEntry:timeLookup',()=>{
  const byId=new Map();
  const consider=(id,timeVal)=>{
    if(!id)return;
    const meta=entryStartMeta(timeVal);
    if(!Number.isFinite(meta.ms))return;
    const existing=byId.get(id);
    if(!existing||meta.quality>existing.quality||(meta.quality===existing.quality&&meta.ms<existing.ms)){
      byId.set(id,{ms:meta.ms,quality:meta.quality,timeText:entryDisplayTime(timeVal)});
    }
  };
  (st.schedule||[]).forEach(r=>{
    const away=String(entryField(r,['away_team','AWAY_TEAM','away','AWAY','away_abbr','away_team_abbr'])||'').toUpperCase();
    const home=String(entryField(r,['home_team','HOME_TEAM','home','HOME','home_abbr','home_team_abbr'])||'').toUpperCase();
    if(away&&home)consider(entryPairId(away,home),entryStartValue(r));
  });
  entryLatestPicks().forEach(p=>{const g=entryGameFromText(rowField(p,"game","matchup"));if(g)consider(g.id,entryStartValue(p))});
  return byId;
})}
function gameTimeTextById(id){if(!id)return '';const hit=gameTimeLookup().get(id);if(hit&&hit.timeText)return hit.timeText;const game=getEntryGames().find(g=>g.id===id);return game?.timeText||''}
function gameStartTimeForTeams(team,opp){return gameTimeTextById(entryPairId(team,opp))||'Kickoff unavailable'}
function gameStartTimeForText(gameText){const parsed=entryGameFromText(gameText);return parsed?(gameTimeTextById(parsed.id)||'Kickoff unavailable'):''}
function setGameEntryGame(gameId){st.gameEntry=st.gameEntry||{selectedGame:null,legCount:GAME_ENTRY_DEFAULT_LEGS,entry:null};st.gameEntry.selectedGame=gameId;st.gameEntry.entry=null;st.dataVersion++;render()}
function setGameEntryLegs(n){st.gameEntry=st.gameEntry||{selectedGame:null,legCount:GAME_ENTRY_DEFAULT_LEGS,entry:null};st.gameEntry.legCount=Math.max(GAME_ENTRY_MIN_LEGS,Math.min(GAME_ENTRY_MAX_LEGS,parseInt(n)||GAME_ENTRY_DEFAULT_LEGS));st.gameEntry.entry=null;st.dataVersion++;render()}
function entryLatestPicks(){const rows=entryAllPicks().filter(p=>entryDateISO(rowField(p,"DATE"))===entryTodayISO());const maxRun=Math.max(0,...rows.map(p=>toNum(rowField(p,"RUN_NUMBER"))));return maxRun?rows.filter(p=>toNum(rowField(p,"RUN_NUMBER"))===maxRun):rows}
function entryFindProp(player,metric,line){const pn=normalizePlayerName(player),mn=entryMetric(metric),lt=String(line??'').trim();return (st.props||[]).find(p=>normalizePlayerName(p.PLAYER_NAME)===pn&&entryMetric(p.METRIC)===mn&&(lt===''||String(p.DK_LINE??'').trim()===lt))||(st.props||[]).find(p=>normalizePlayerName(p.PLAYER_NAME)===pn&&entryMetric(p.METRIC)===mn)||null}
function entryBookName(book){const k=String(book||'').toLowerCase();return {draftkings:'DK',fanduel:'FD',betmgm:'BetMGM',espnbet:'ESPN BET',caesars:'Caesars'}[k]||String(book||'')}
function entryBestBook(prop,lean){if(!prop)return null;const side=String(lean||'OVER').toUpperCase()==='UNDER'?'UNDER':'OVER';const book=prop[`BEST_${side}_BOOK`];const odds=prop[`BEST_${side}_ODDS`];if(!book||odds==='')return null;const delta=Number(prop[`BEST_${side}_DELTA_PP`]);return {book:String(book),odds,delta:Number.isFinite(delta)?delta:null,isDK:String(book).toLowerCase()==='draftkings'}}
function renderEntryBestBookLine(prop,lean){const b=entryBestBook(prop,lean);if(!b)return '';const color=b.isDK?'var(--push)':'var(--accent)';const delta=b.delta!==null&&!b.isDK&&Math.abs(b.delta)>0.05?` (${b.delta>0?'+':''}${b.delta.toFixed(1)}pp${b.delta>=3?' ⭐':''})`:'';return `<div style="font-size:var(--t-xs);color:${color};font-weight:800;margin-top:3px">🏪 Best @ ${entryBookName(b.book)} ${entryFmtOdds(b.odds)}${delta}</div>`}
function entryBestBookKey(leg){const b=entryBestBook(leg.prop,leg.lean);return b?entryBookName(b.book):''}
function entryPerfWLB(metric){const mn=entryMetric(metric);const row=(st.pickPerformance||[]).find(r=>String(rowField(r,"DIMENSION_TYPE")).toLowerCase()==='prop_type_norm'&&entryMetric(rowField(r,"DIMENSION_VALUE"))===mn&&String(rowField(r,"TIME_WINDOW"))==='all_time'&&String(rowField(r,"MIN_SAMPLE_FLAG")).toUpperCase()==='TRUE');const v=row?Number(rowField(row,"WILSON_LOWER_95")):NaN;return Number.isFinite(v)?v:GAME_ENTRY_DEFAULT_WLB}
function buildCandidatePool(gameId){const games=getEntryGames();const game=games.find(g=>g.id===gameId);if(!game)return {game:null,candidates:[]};const roster=entryRosterRows().filter(r=>r.id===gameId);const playerNames=new Set(roster.map(r=>normalizePlayerName(r.player)));const candidates=[];const seenAI=new Set();entryLatestPicks().forEach(p=>{const player=rowField(p,"player","PLAYER_NAME"),propType=rowField(p,"prop_type","METRIC"),line=rowField(p,"line","DK_LINE"),g=entryGameFromText(rowField(p,"game","matchup"));let inGame=g&&g.id===gameId;if(!inGame&&playerNames.has(normalizePlayerName(player)))inGame=true;if(!inGame)return;const prop=entryFindProp(player,propType,line);if(!prop)return;const lean=String(rowField(p,"lean")||'OVER').toUpperCase()==='UNDER'?'UNDER':'OVER';const odds=lean==='OVER'?prop.OVER_ODDS:prop.UNDER_ODDS;if(!odds)return;const key=`${normalizePlayerName(player)}|${entryMetric(propType)}|${lean}`;seenAI.add(key);const calibration=calibratedConfidenceForPick(p);candidates.push({player,prop_type:entryMetric(propType),line:line||prop.DK_LINE,lean,odds,ai_tier:calibration.confidence,raw_ai_tier:calibration.raw,source:'AI',prop})});(st.props||[]).forEach(prop=>{if(!playerNames.has(normalizePlayerName(prop.PLAYER_NAME)))return;['OVER','UNDER'].forEach(lean=>{const odds=lean==='OVER'?prop.OVER_ODDS:prop.UNDER_ODDS;if(!odds)return;const key=`${normalizePlayerName(prop.PLAYER_NAME)}|${entryMetric(prop.METRIC)}|${lean}`;if(seenAI.has(key))return;candidates.push({player:prop.PLAYER_NAME,prop_type:entryMetric(prop.METRIC),line:prop.DK_LINE,lean,odds,ai_tier:'LEAN',raw_ai_tier:'LEAN',source:'DK',prop})})});return {game,candidates}}
function scoreCandidate(c){const tier=normalizeConfidence(c.ai_tier||'LEAN');const tierWeight=GAME_ENTRY_TIER_WEIGHTS[tier]||GAME_ENTRY_TIER_WEIGHTS.LEAN;const wlb=entryPerfWLB(c.prop_type);return {...c,ai_tier:tier,tier_weight:tierWeight,wlb,leg_score:tierWeight*wlb}}
function selectTopN(candidates,n){const sorted=candidates.map(scoreCandidate).sort((a,b)=>b.leg_score-a.leg_score);const used=new Set(),perPlayer=new Map(),out=[];for(const c of sorted){const playerKey=normalizePlayerName(c.player),key=`${playerKey}|${entryMetric(c.prop_type)}`;if(used.has(key))continue;if((perPlayer.get(playerKey)||0)>=GAME_ENTRY_MAX_LEGS_PER_PLAYER)continue;used.add(key);perPlayer.set(playerKey,(perPlayer.get(playerKey)||0)+1);out.push(c);if(out.length>=n)break}return out}
function entryAmericanToDecimal(odds){const o=Number(String(odds).replace(/[^0-9+\-.]/g,''));if(!Number.isFinite(o)||o===0)return 1;return o>0?1+o/100:1+100/Math.abs(o)}
function entryDecimalToAmerican(dec){if(!Number.isFinite(dec)||dec<=1)return 0;return dec>=2?Math.round((dec-1)*100):-Math.round(100/(dec-1))}
function entryFmtOdds(odds){if(typeof fmtOdds==='function')return fmtOdds(odds);const o=Number(odds);return Number.isFinite(o)?(o>0?`+${o}`:`${o}`):String(odds||'—')}
function calculateParlayMath(legs){const decimal=legs.reduce((p,l)=>p*entryAmericanToDecimal(l.odds),1);return {decimal,american:entryDecimalToAmerican(decimal),return10:decimal*10,profit10:(decimal*10)-10}}
function buildGameEntry(){const ge=st.gameEntry||{};if(!ge.selectedGame)return null;const {game,candidates}=buildCandidatePool(ge.selectedGame);if(!game)return null;const requested=ge.legCount||GAME_ENTRY_DEFAULT_LEGS;const legs=selectTopN(candidates,requested);const math=calculateParlayMath(legs);return {game,requested,legs,candidates,math,score:legs.reduce((s,l)=>s+l.leg_score,0)}}
function renderGameSelector(games){
  if(!games.length)return `<section class="entry-shell"><div class="entry-header"><div><div class="analysis-eyebrow">Game builder</div><div class="entry-title">1. Choose a matchup</div><div class="entry-subtitle">No current slate is available from the latest engine snapshot.</div></div></div></section>`;
  const sel=st.gameEntry?.selectedGame;
  const upcoming=games.filter(g=>!g.started);
  const started=games.filter(g=>g.started);
  const renderCard=g=>{
    const candidateCount=buildCandidatePool(g.id).candidates.length;
    const selected=sel===g.id;
    const status=g.started?"Locked":selected?"Selected":"Open";
    const [awayTeam,homeTeam]=g.teams||[];
    return `<button class="entry-game-card ${selected?"selected":""} ${g.started?"started":""}" onclick='setGameEntryGame(${JSON.stringify(g.id)})'>
      <div class="entry-game-top"><div class="entry-game-identity">${renderTeamLogoStack(awayTeam,homeTeam)}<span class="entry-game-matchup">${esc(g.baseLabel)}</span></div><span class="entry-game-time">${esc(g.timeText||"Time TBD")}</span></div>
      <div class="entry-game-meta"><span class="entry-game-status">${status}</span><span class="entry-game-props">${candidateCount?`${candidateCount} options`:"No props"}</span></div>
    </button>`;
  };
  const openBoard=upcoming.length?`<div class="entry-game-grid">${upcoming.map(renderCard).join("")}</div>`:`<div class="entry-open-empty">No games remain open on this slate.</div>`;
  const lockedBoard=started.length?`<details class="entry-locked"><summary>${started.length} started / locked game${started.length===1?"":"s"}</summary><div class="entry-game-grid">${started.map(renderCard).join("")}</div></details>`:"";
  return `<section class="entry-shell"><div class="entry-header"><div><div class="analysis-eyebrow">Game builder</div><div class="entry-title">1. Choose a matchup</div><div class="entry-subtitle">Open games first · ordered by kickoff · select one to build an entry</div></div><div class="entry-count">${upcoming.length} open</div></div>${openBoard}${lockedBoard}</section>`;
}
function renderLegCountSelector(){const cur=st.gameEntry?.legCount||GAME_ENTRY_DEFAULT_LEGS;const counts=Array.from({length:GAME_ENTRY_MAX_LEGS-GAME_ENTRY_MIN_LEGS+1},(_,i)=>i+GAME_ENTRY_MIN_LEGS);return `<div class="section"><div class="card"><div class="card-title">2. CHOOSE LEG COUNT</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0">${counts.map(n=>`<button onclick="setGameEntryLegs(${n})" style="border:1px solid ${cur===n?'var(--accent)':'#334155'};background:${cur===n?'var(--accent)':'transparent'};color:${cur===n?'#07130b':'inherit'};border-radius:999px;padding:7px 12px;font-weight:900;cursor:pointer">${n}</button>`).join('')}</div><div style="font-size:var(--t-xs);color:var(--push)">Build a 2-8 leg entry from available props in this matchup.</div></div></div>`}
function renderEntry(entry){if(!entry)return '';if(!entry.candidates.length)return `<div class="section"><div class="card"><div class="card-title">${icon('entry')}3. RECOMMENDED ENTRY</div><div class="empty" style="padding:24px;text-align:center">No props available for this game yet.</div></div></div>`;if(!entry.legs.length)return `<div class="section"><div class="card"><div class="card-title">${icon('entry')}3. RECOMMENDED ENTRY</div><div class="empty" style="padding:24px;text-align:center">No usable odds for this game yet.</div></div></div>`;const odds=entry.math.american;const oddsText=odds>0?`+${odds}`:`${odds}`;const books=[...new Set(entry.legs.map(entryBestBookKey).filter(Boolean))];const warning=books.length>=2?`<div style="margin-top:12px;background:color-mix(in srgb, var(--warn) 8%, transparent);border:1px solid color-mix(in srgb, var(--warn) 33%, transparent);color:var(--warn);border-radius:8px;padding:8px;font-size:var(--t-xs)">${icon('warn')}Cross-book: legs split across ${books.join(', ')}. Single-book parlay may price differently.</div>`:'';const shortage=entry.legs.length<entry.requested?`<div style="margin-top:8px;color:var(--warn);font-size:var(--t-xs)">Only ${entry.legs.length} legs available (you requested ${entry.requested}).</div>`:'';return `<div class="section"><div class="card"><div class="card-title">${icon('entry')}3. RECOMMENDED ENTRY — ${esc(entry.game.label)} · ${entry.legs.length} legs</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0"><div class="stat-box"><div class="val">${oddsText}</div><div class="lbl">Combined</div></div><div class="stat-box"><div class="val">$${entry.math.return10.toFixed(0)}</div><div class="lbl">$10 return</div></div><div class="stat-box"><div class="val">${entry.score.toFixed(2)}</div><div class="lbl">Score</div></div></div>${shortage}<div style="height:1px;background:#334155;margin:12px 0"></div>${entry.legs.map((l,i)=>`<div style="padding:10px 0;border-bottom:1px solid #263238"><div style="display:flex;justify-content:space-between;gap:8px"><div style="font-weight:900">${i+1}. ${typeof playerLink==='function'?playerLink(l.player,l.prop_type,l.line):esc(l.player)} — ${esc(entryPropLabel(l.prop_type))} ${l.lean} ${l.line}</div><div style="font-weight:900;color:${l.lean==='OVER'?'var(--over)':'var(--under)'}">${entryFmtOdds(l.odds)}</div></div><div style="font-size:var(--t-xs);color:var(--push);margin-top:4px">Why: ${l.ai_tier} × ${esc(entryPropLabel(l.prop_type))} WLB ${l.wlb.toFixed(2)} = ${l.leg_score.toFixed(2)} · ${l.source}</div>${renderEntryBestBookLine(l.prop,l.lean)}</div>`).join('')}${warning}<button onclick="copyEntryToClipboard()" style="margin-top:14px;border:1px solid var(--accent);background:color-mix(in srgb, var(--accent) 13%, transparent);color:var(--accent);border-radius:8px;padding:10px 12px;font-weight:900;cursor:pointer;width:100%">${window.__entryCopied?'✓ Copied':'Copy entry'}</button></div></div>`}
function renderGameEntryView(){st.gameEntry=st.gameEntry||{selectedGame:null,legCount:GAME_ENTRY_DEFAULT_LEGS,entry:null};const games=getEntryGames();let html=renderGameSelector(games);if(st.gameEntry.selectedGame){html+=renderLegCountSelector();html+=renderEntry(buildGameEntry())}return html}
function entryCopyText(entry){const odds=entry.math.american;const oddsText=odds>0?`+${odds}`:`${odds}`;return `${entry.game.label} — ${entry.legs.length}-leg entry\n${entry.legs.map((l,i)=>`${i+1}. ${l.player} - ${entryPropLabel(l.prop_type)} ${l.lean} ${l.line}`).join('\n')}\nCombined ${oddsText} | $10 → $${entry.math.return10.toFixed(0)}\nBuilt: ${new Date().toLocaleString()}`}
function copyEntryToClipboard(){const entry=buildGameEntry();if(!entry)return;const text=entryCopyText(entry);if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(()=>{window.__entryCopied=true;render();setTimeout(()=>{window.__entryCopied=false;render()},1200)}).catch(()=>entryShowCopyFallback(text))}else entryShowCopyFallback(text)}
function entryShowCopyFallback(text){window.__entryCopied=false;const box=document.createElement('textarea');box.value=text;box.style.position='fixed';box.style.left='10px';box.style.bottom='10px';box.style.width='320px';box.style.height='160px';box.style.zIndex='9999';document.body.appendChild(box);box.focus();box.select()}

function setStatsTimeWindow(w){st.statsTimeWindow=w;render()}
function setStatsLeaderMetric(metric){st.statsLeaderMetric=metric;st.leaderDateOffset=0;render()}
function setLeaderMode(mode){st.leaderMode=mode==="live"?"live":"final";st.leaderDateOffset=0;render()}
function shiftLeaderDate(delta){st.leaderDateOffset=Math.max(0,(st.leaderDateOffset||0)+delta);render()}
function getDailyLeaders(metric){
  const quarterbackMetrics=new Set(["PASS_YDS","PASS_TDS","COMP","ATT","INT"]);
  const isQb=quarterbackMetrics.has(metric);
  const logs=isQb?st.pGameLogs:st.gameLogs;
  const today=easternTodayISO();
  const dated=(logs||[]).map(row=>({...row,_leaderDate:entryDateISO(rowField(row,"game_date","GAME_DATE","DATE"))})).filter(row=>row._leaderDate);
  const mode=st.leaderMode==="live"?"live":"final";
  const finalDates=[...new Set(dated.filter(row=>row._leaderDate<today).map(row=>row._leaderDate))].sort().reverse();
  const maxOffset=Math.max(0,finalDates.length-1);
  const offset=Math.min(Math.max(0,st.leaderDateOffset||0),maxOffset);
  if(offset!==st.leaderDateOffset)st.leaderDateOffset=offset;
  const date=mode==="live"?today:(finalDates[offset]||"");
  if(!date)return{date:"",rows:[],mode,hasPrevious:false,hasNext:false};
  const grouped=new Map();
  dated.filter(row=>row._leaderDate===date).forEach(row=>{
    const name=cleanName(rowField(row,"player_name","PLAYER_NAME","player"));
    if(!name)return;
    const key=normalizePlayerName(name);
    const current=grouped.get(key)||{
      name,team:String(rowField(row,"team_abbr","TEAM_ABBR","team")||""),
      opp:String(rowField(row,"opp_abbr","OPP_ABBR","opponent")||""),
      value:0,games:0,isQb
    };
    current.value+=getMetricVal(row,metric);
    current.games+=1;
    grouped.set(key,current);
  });
  return{
    date,mode,
    hasPrevious:mode==="final"&&offset<maxOffset,
    hasNext:mode==="final"&&offset>0,
    rows:[...grouped.values()].filter(row=>row.value>0).sort((a,b)=>b.value-a.value||a.name.localeCompare(b.name)).slice(0,10)
  };
}
function renderDailyLeaders(){
  const metric=st.statsLeaderMetric||"REC";
  const board=getDailyLeaders(metric);
  const metricLabel=nflMetricLabel(metric);
  const dateLabel=board.date?new Date(`${board.date}T12:00:00`).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"Latest completed slate";
  const live=board.mode==="live";
  const modeControls=`<div class="daily-leaders-mode"><button class="${live?"":"active"}" onclick="setLeaderMode('final')">Final</button><button class="${live?"active":""}" onclick="setLeaderMode('live')">Today so far</button></div>`;
  const dateNav=live?"":`<div class="daily-leaders-date-nav"><button onclick="shiftLeaderDate(1)" ${board.hasPrevious?"":"disabled"} aria-label="Previous completed slate">‹</button><button onclick="shiftLeaderDate(-1)" ${board.hasNext?"":"disabled"} aria-label="Next completed slate">›</button></div>`;
  const controls=[["REC","Receptions"],["REC_YDS","Receiving Yards"],["RUSH_YDS","Rushing Yards"],["PASS_YDS","Passing Yards"]]
    .map(([value,label])=>`<button class="daily-leaders-metric ${metric===value?"active":""}" onclick="setStatsLeaderMetric('${value}')">${label}</button>`).join("");
  const rows=board.rows.map((row,index)=>{
    const detail=[row.team,row.opp?`vs ${row.opp}`:"",row.games>1?`${row.games} games`:""].filter(Boolean).join(" · ");
    return`<div class="daily-leader-row" onclick="streakToDash(decodeURIComponent('${encodeURIComponent(row.name)}'),'${metric}','')"><div class="daily-leader-rank">${String(index+1).padStart(2,"0")}</div><div><div class="daily-leader-name">${esc(row.name)}</div><div class="daily-leader-meta">${esc(detail)}</div></div><div class="daily-leader-team">${row.isQb?"QB":"SKILL"}</div><div class="daily-leader-value">${row.value}</div></div>`;
  }).join("");
  const sourceLabel=live?`<span class="daily-leaders-live">LIVE / INCOMPLETE</span> · games currently available in NFL game logs`:"finalized NFL game logs";
  const emptyLabel=live?"No results have reached today's game logs yet.":"No completed-game data available for this metric.";
  return`<section class="daily-leaders"><div class="daily-leaders-head"><div><div class="analysis-eyebrow">Daily results</div><div class="daily-leaders-title">${esc(metricLabel)} Leaders</div><div class="daily-leaders-sub">${esc(dateLabel)} · ${sourceLabel}</div></div><div class="daily-leaders-toolbar">${modeControls}${dateNav}<div class="daily-leaders-metrics">${controls}</div></div></div>${rows?`<div class="daily-leaders-list">${rows}</div>`:`<div class="empty" style="padding:24px;text-align:center">${emptyLabel}</div>`}</section>`;
}
function statField(row,name){return row?.[name]??row?.[name.toLowerCase()]??row?.[name.toUpperCase()]??''}
function statNum(row,name){return toNum(statField(row,name))}
function statBool(row,name){const v=String(statField(row,name)).trim().toUpperCase();return v==='TRUE'||v==='YES'||v==='1'}
function statPct(v){const n=Number(v);return Number.isFinite(n)?(n*100).toFixed(1)+'%':'—'}
function statPct0(v){const n=Number(v);return Number.isFinite(n)?Math.round(n*100)+'%':'—'}
function statSigned(v){const n=Number(v);if(!Number.isFinite(n))return '—';return (n>0?'+':'')+n.toFixed(3)}
function statRoiPct(v){const n=Number(v);if(!Number.isFinite(n))return '—';return `${n>0?'+':''}${(n*100).toFixed(1)}%`}
function statRoiSummary(r){const n=Math.round(statNum(r,'N_PRICED')),actual=statNum(r,'ACTUAL_ROI_PER_PICK');return n>0&&Number.isFinite(actual)?`actual ${statRoiPct(actual)} on ${n} · flat ${statSigned(statNum(r,'ROI_PER_PICK'))}`:`flat ${statSigned(statNum(r,'ROI_PER_PICK'))}`}
function statRoiValue(r){
  const nPriced=Math.round(statNum(r,'N_PRICED'));
  const actual=statNum(r,'ACTUAL_ROI_PER_PICK');
  if(nPriced>0&&Number.isFinite(actual))return actual;
  const flat=statNum(r,'ROI_PER_PICK');
  return Number.isFinite(flat)?flat:NaN;
}
function priceDisciplineOddsValue(v){const n=Number(v);return Number.isFinite(n)&&n!==0?n:null}
function priceDisciplineCurrentPrice(pick){
  const captured=priceDisciplineOddsValue(rowField(pick,'PICK_ODDS'));
  if(captured!==null)return{odds:captured,book:String(rowField(pick,'PICK_BOOK')||'captured')};
  const prop=findPropForPick(rowField(pick,'player'),rowField(pick,'prop_type'),rowField(pick,'line'));
  const best=getBestBookForLean(prop,rowField(pick,'lean'));
  if(best&&priceDisciplineOddsValue(best.odds)!==null)return{odds:Number(best.odds),book:formatBookName(best.book)};
  const side=normalizeLeanText(rowField(pick,'lean'))==='UNDER'?'UNDER':'OVER';
  const reference=priceDisciplineOddsValue(mbField(prop,`${side}_ODDS`));
  return reference===null?null:{odds:reference,book:formatBookName(mbField(prop,'REFERENCE_BOOK')||mbField(prop,'BOOK')||'DK')};
}
function priceDisciplineCohorts(pick,rows){
  const method=String(rowField(pick,'SELECTION_METHOD')).trim().toUpperCase();
  const confidence=method==='VALIDATED_MODEL'?'VALIDATED':normalizeConfidence(rowField(pick,'confidence'));
  const prop=normalizePropMetric(rowField(pick,'prop_type'));
  const validated=method==='VALIDATED_MODEL';
  const candidates=(validated?[
    getMetricsForSlice(rows,'selection_method_norm',method,'all_time'),
    getMetricsForSlice(rows,'confidence_norm','VALIDATED','all_time'),
  ]:[
    method&&getMetricsForSlice(rows,'selection_method_norm',method,'all_time'),
    confidence&&getMetricsForSlice(rows,'confidence_norm',confidence,'all_time'),
    prop&&getMetricsForSlice(rows,'prop_type_norm',prop,'all_time'),
  ]).filter(r=>r&&statBool(r,'MIN_SAMPLE_FLAG')&&statNum(r,'WILSON_LOWER_95')>0);
  const unique=[...new Map(candidates.map(r=>[`${statField(r,'DIMENSION_TYPE')}|${statField(r,'DIMENSION_VALUE')}`,r])).values()];
  return unique;
}
function evaluatePriceDiscipline(pick,rows){
  const cohorts=priceDisciplineCohorts(pick,rows),price=priceDisciplineCurrentPrice(pick);
  if(!cohorts.length)return{pick,price,status:'LOW SAMPLE',reason:'No qualifying historical cohort'};
  const conservative=Math.min(...cohorts.map(r=>statNum(r,'WILSON_LOWER_95')));
  const fair=Math.min(...cohorts.map(r=>statNum(r,'HIT_RATE')));
  const thresholdOdds=impliedToAmerican(conservative);
  if(!price)return{pick,price,status:'NO PRICE',fair,conservative,thresholdOdds,reason:'No current sportsbook price'};
  const marketProb=impliedProb(price.odds);
  const edge=marketProb===null?null:conservative-marketProb;
  return{pick,price,fair,conservative,thresholdOdds,edge,status:edge!==null&&edge>=0?'BET':'PASS',cohorts};
}
function renderPriceDiscipline(rows){
  const active=getActivePicks();
  const hasStatuses=active.some(p=>String(rowField(p,'RECOMMENDATION_STATUS')).trim());
  const playable=hasStatuses?active.filter(p=>String(rowField(p,'RECOMMENDATION_STATUS')).trim().toUpperCase()==='PLAYABLE'):active;
  if(!playable.length)return'';
  const evaluated=playable.map(p=>evaluatePriceDiscipline(p,rows)).sort((a,b)=>{
    const order={BET:0,PASS:1,'NO PRICE':2,'LOW SAMPLE':3};
    return(order[a.status]??9)-(order[b.status]??9)||(Number(b.edge)||-99)-(Number(a.edge)||-99);
  });
  const bets=evaluated.filter(r=>r.status==='BET').length,passes=evaluated.filter(r=>r.status==='PASS').length;
  const statusColor=s=>s==='BET'?'var(--over)':s==='PASS'?'var(--under)':'var(--warn)';
  return`<div style="padding:0 16px 10px">
    <div style="display:flex;justify-content:space-between;gap:12px;align-items:end;margin-bottom:6px">
      <div><div style="color:var(--accent);font-size:var(--t-sm);font-weight:800">Price Discipline — Current Slate</div><div style="font-size:var(--t-xs);color:var(--push);margin-top:2px">Advisory only. Current price must beat the most conservative qualified all-time cohort.</div></div>
      <div style="font-size:var(--t-xs);color:var(--ink-1);white-space:nowrap">${bets} BET · ${passes} PASS</div>
    </div>
    <div class="card" style="padding:0;overflow-x:auto">
      <table style="width:100%;min-width:760px;border-collapse:collapse;font-size:var(--t-xs)">
        <thead><tr style="color:var(--push)"><th style="text-align:left;padding:8px">PLAYER</th><th>PROP</th><th>PRICE</th><th>FAIR</th><th>CONSERVATIVE</th><th>MIN PRICE</th><th>EDGE</th><th>CALL</th></tr></thead>
        <tbody>${evaluated.map(r=>{
          const p=r.pick,edge=Number(r.edge),edgeText=Number.isFinite(edge)?`${edge>=0?'+':''}${(edge*100).toFixed(1)}pp`:'—';
          return`<tr style="border-top:1px solid #26313a"><td style="padding:8px;font-weight:800;color:var(--ink-1)">${playerLink(rowField(p,'player'),rowField(p,'prop_type'),rowField(p,'line'))}</td><td style="text-align:center">${esc(propTypeLabel(rowField(p,'prop_type')))} ${esc(normalizeLeanText(rowField(p,'lean')))} ${esc(rowField(p,'line'))}</td><td style="text-align:center">${r.price?`${fmtOdds(r.price.odds)} <span style="color:var(--push)">${esc(r.price.book)}</span>`:'—'}</td><td style="text-align:center">${Number.isFinite(r.fair)?statPct(r.fair):'—'}</td><td style="text-align:center">${Number.isFinite(r.conservative)?statPct(r.conservative):'—'}</td><td style="text-align:center">${r.thresholdOdds!==null&&r.thresholdOdds!==undefined?fmtOdds(r.thresholdOdds):'—'}</td><td style="text-align:center;color:${Number.isFinite(edge)?statusColor(r.status):'var(--push)'};font-weight:800">${edgeText}</td><td style="text-align:center"><span style="color:${statusColor(r.status)};font-weight:900">${r.status}</span></td></tr>`;
        }).join('')}</tbody>
      </table>
    </div>
    <div style="font-size:var(--t-xs);color:var(--push);margin-top:5px">MIN PRICE is the worst price worth accepting under the conservative estimate. PASS does not remove a tracked pick.</div>
  </div>`;
}
function statsRowsForWindow(rows,w){return (rows||[]).filter(r=>String(statField(r,'TIME_WINDOW'))===w)}
function getMetricsForSlice(rows,dimType,dimValue,timeWindow){return (rows||[]).find(r=>String(statField(r,'DIMENSION_TYPE'))===dimType&&String(statField(r,'DIMENSION_VALUE'))===String(dimValue)&&String(statField(r,'TIME_WINDOW'))===timeWindow)||null}
function statsWindowLabel(w){return (STATS_WINDOWS.find(x=>x[0]===w)||[])[1]||w}
function renderTimeWindowSelector(currentWindow){return `<div class="stats-strip" style="position:sticky;top:0;z-index:5;display:flex;gap:6px">${STATS_WINDOWS.map(([w,l])=>`<button class="tab-btn ${currentWindow===w?'active':''}" onclick="setStatsTimeWindow('${w}')" style="white-space:nowrap;${currentWindow===w?'background:var(--accent);color:#07110b;border-color:var(--accent);':''}">${l}</button>`).join('')}</div>`}
function detectDrifts(rows,threshold=0.10){const all=(rows||[]).filter(r=>String(statField(r,'TIME_WINDOW'))==='all_time'&&statBool(r,'MIN_SAMPLE_FLAG'));const recent=(rows||[]).filter(r=>String(statField(r,'TIME_WINDOW'))==='last_30d'&&statBool(r,'MIN_SAMPLE_FLAG'));const map=new Map(all.map(r=>[`${statField(r,'DIMENSION_TYPE')}|${statField(r,'DIMENSION_VALUE')}`,r]));return recent.map(r=>{const key=`${statField(r,'DIMENSION_TYPE')}|${statField(r,'DIMENSION_VALUE')}`;const base=map.get(key);if(!base)return null;const hr30=statNum(r,'HIT_RATE'),hrAll=statNum(base,'HIT_RATE');const delta=hr30-hrAll;if(!Number.isFinite(delta)||Math.abs(delta)<threshold)return null;return{dimension_type:statField(r,'DIMENSION_TYPE'),dimension_value:statField(r,'DIMENSION_VALUE'),hit_rate_last_30d:hr30,hit_rate_all_time:hrAll,delta,n:statNum(r,'N_PICKS_DECISIVE')}}).filter(Boolean).sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta))}
function renderDriftAlerts(rows){const drifts=detectDrifts(rows);if(!drifts.length)return '';const shown=drifts.slice(0,5);return `<div style="padding:0 16px 8px"><div style="color:var(--warn);font-size:var(--t-sm);font-weight:800;margin-bottom:6px">Drift Alerts</div>${shown.map(d=>`<div class="card" style="border-color:var(--warn-line);margin-bottom:6px"><div style="font-size:var(--t-sm);color:var(--warn);font-weight:800">⚠️ DRIFT — ${esc(String(d.dimension_value||d.dimension_type))}</div><div style="font-size:var(--t-xs);color:var(--ink-1);margin-top:4px">last 30d ${statPct(d.hit_rate_last_30d)} vs all-time ${statPct(d.hit_rate_all_time)} (${d.delta>0?'+':''}${Math.round(d.delta*100)}pp on n=${Math.round(d.n)})</div></div>`).join('')}${drifts.length>5?`<div style="color:var(--push);font-size:var(--t-xs);padding:2px 4px">... and ${drifts.length-5} more</div>`:''}</div>`}
function renderOverallCard(rows,w){const r=getMetricsForSlice(rows,'overall','',w);if(!r)return `<div class="empty">No overall stats for ${statsWindowLabel(w)}.</div>`;const low=!statBool(r,'MIN_SAMPLE_FLAG');const nPriced=Math.round(statNum(r,'N_PRICED'));const actualRoi=statNum(r,'ACTUAL_ROI_PER_PICK');const hasActual=nPriced>0&&Number.isFinite(actualRoi);return `<div class="card" style="margin:0 16px 10px;border-color:color-mix(in srgb, var(--accent) 27%, transparent)"><div class="card-title">OVERALL — ${statsWindowLabel(w)} ${low?'<span style="font-size:var(--t-xs);color:var(--warn)">(low sample)</span>':''}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:end"><div><div style="font-size:34px;font-weight:900;color:var(--accent)">${statPct(statNum(r,'HIT_RATE'))}</div><div style="font-size:var(--t-xs);color:var(--push)">Push-adjusted hit rate</div><div style="font-size:var(--t-sm);color:var(--ink-1);margin-top:6px">${Math.round(statNum(r,'N_PICKS_DECISIVE'))} decisive / ${Math.round(statNum(r,'N_PICKS'))} picks</div></div><div style="text-align:right"><div style="font-size:var(--t-lg);font-weight:800;color:${(hasActual?actualRoi:statNum(r,'ROI_PER_PICK'))>=0?'var(--over)':'var(--under)'}">${hasActual?`Actual ROI ${statRoiPct(actualRoi)}`:`Flat ROI/pick ${statSigned(statNum(r,'ROI_PER_PICK'))}`}</div><div style="font-size:var(--t-xs);color:var(--push)">${hasActual?`${nPriced} picks with captured prices · ${statSigned(statNum(r,'ACTUAL_PROFIT_UNITS'))}u`:'No captured prices yet · flat -115 proxy'}</div>${hasActual?`<div style="font-size:var(--t-xs);color:var(--ink-muted);margin-top:2px">Flat -115 comparison ${statSigned(statNum(r,'ROI_PER_PICK'))}</div>`:''}</div></div></div>`}
function auditLabel(dimension,value){
  const labels={
    model_era:{
      legacy_v1:'Legacy v1 · before May 24',
      market_enriched_v2:'Market-enriched v2 · May 24–Jul 16',
      flash_review_v3:'Flash review v3 · Jul 17–22',
      calibrated_hybrid_v4:'Calibrated hybrid v4 · Jul 23+',
      mlb_hybrid_calibrated_v1:'Explicit calibrated v1',
      legacy_unknown:'Legacy · date unknown',
    },
    cohort_norm:{
      'PLAYABLE · VALIDATED_MODEL':'Playable · model estimate',
      'PLAYABLE · GEMINI':'Playable · Gemini reviewed',
      'RESEARCH · VALIDATED_MODEL':'Research · model estimate',
      'RESEARCH · GEMINI':'Research · Gemini reviewed',
      'LEGACY_RESEARCH · VALIDATED_MODEL':'Legacy research · model estimate',
      'LEGACY_RESEARCH · GEMINI':'Legacy research · Gemini',
    },
    odds_bucket:{
      plus_money:'Plus money',
      '-101_to_-125':'-101 to -125',
      '-126_to_-150':'-126 to -150',
      '-151_to_-200':'-151 to -200',
      'below_-200':'Below -200',
      unknown:'Price not captured',
    },
  };
  return labels[dimension]?.[value]||String(value||'Unknown').replaceAll('_',' ');
}
function auditRows(rows,dimension,w){
  return statsRowsForWindow(rows,w)
    .filter(r=>String(statField(r,'DIMENSION_TYPE'))===dimension)
    .sort((a,b)=>statNum(b,'N_PICKS_DECISIVE')-statNum(a,'N_PICKS_DECISIVE'));
}
function renderAuditTable(rows,dimension,title,w){
  const data=auditRows(rows,dimension,w);
  if(!data.length)return '';
  return `<div class="card" style="padding:0;overflow-x:auto"><div class="card-title" style="padding:10px 12px 4px">${esc(title)}</div><table style="width:100%;min-width:620px;border-collapse:collapse;font-size:var(--t-xs)"><thead><tr><th style="text-align:left;padding:8px 12px">COHORT</th><th>N</th><th>HIT RATE</th><th>LOWER 95%</th><th>PRICE ROI</th></tr></thead><tbody>${data.map(r=>{
    const n=Math.round(statNum(r,'N_PICKS_DECISIVE')),nPriced=Math.round(statNum(r,'N_PRICED')),roi=statNum(r,'ACTUAL_ROI_PER_PICK'),qualified=statBool(r,'MIN_SAMPLE_FLAG');
    const roiText=nPriced>0&&Number.isFinite(roi)?`${statRoiPct(roi)} · ${nPriced} priced`:'No captured prices';
    return `<tr style="border-top:1px solid var(--border-1)"><td style="padding:8px 12px;color:var(--ink-1);font-weight:750">${esc(auditLabel(dimension,statField(r,'DIMENSION_VALUE')))}${qualified?'':` <span style="color:var(--warn)">(low sample)</span>`}</td><td style="text-align:center">${n}</td><td style="text-align:center;font-weight:800">${statPct(statNum(r,'HIT_RATE'))}</td><td style="text-align:center;color:var(--push)">${statPct(statNum(r,'WILSON_LOWER_95'))}</td><td style="text-align:center;color:${roi>=0?'var(--over)':'var(--under)'}">${roiText}</td></tr>`;
  }).join('')}</tbody></table></div>`;
}
function renderEraCohortAudit(rows,w){
  const basis=renderAuditTable(rows,'evaluation_basis','First Pregame Selection Per Player / Market / Side / Model',w);
  const era=renderAuditTable(rows,'model_era','Model Era',w);
  const cohort=renderAuditTable(rows,'cohort_norm','Recommendation Cohort',w);
  const odds=renderAuditTable(rows,'odds_bucket','Captured Price Bucket',w);
  if(!era&&!cohort&&!odds&&!basis)return '';
  return `<section style="padding:0 16px 10px"><div style="margin-bottom:7px"><div style="color:var(--accent);font-size:var(--t-sm);font-weight:800">Era & Cohort Audit</div><div style="color:var(--push);font-size:var(--t-xs);margin-top:2px">Pregame publications only. Overall counts changed lines separately; the first-selection table counts each game/player/market/side/model once. Same-game results remain correlated. Lower 95% is a nominal row-level bound.</div></div><div style="display:grid;gap:10px">${basis}${era}${cohort}${odds}</div></section>`;
}
function hitBar(rate){const r=Math.max(0,Math.min(1,Number(rate)||0));const w=Math.round(r*100);const good=r>=STATS_BREAK_EVEN;return `<div style="height:7px;background:#26313a;border-radius:999px;overflow:hidden;margin-top:5px"><div style="height:100%;width:${w}%;background:${good?'var(--over)':'var(--under)'}"></div></div><div style="font-size:var(--t-xs);color:var(--push);margin-top:2px">break-even 52.4%</div>`}
function confidenceCalibrationRows(pick){
  const method=String(rowField(pick,'SELECTION_METHOD')).trim().toUpperCase();
  const raw=normalizeConfidence(rowField(pick,'confidence'));
  const prop=normalizePropMetric(rowField(pick,'prop_type'));
  const rows=[
    method&&getMetricsForSlice(st.pickPerformance||[],'selection_method_norm',method,'all_time'),
    raw&&getMetricsForSlice(st.pickPerformance||[],'confidence_norm',raw,'all_time'),
    prop&&getMetricsForSlice(st.pickPerformance||[],'prop_type_norm',prop,'all_time'),
  ].filter(r=>r&&statBool(r,'MIN_SAMPLE_FLAG')&&statNum(r,'WILSON_LOWER_95')>0);
  return [...new Map(rows.map(r=>[`${statField(r,'DIMENSION_TYPE')}|${statField(r,'DIMENSION_VALUE')}`,r])).values()];
}
function meetsTierFloor(summary,tier){
  const floor=CALIBRATED_TIER_FLOORS[tier];
  if(!floor||!summary)return true;
  return Number.isFinite(summary.wlb)&&summary.wlb>=floor.wlb
    && Number.isFinite(summary.roi)&&summary.roi>=floor.roi;
}
function calibratedConfidenceForPick(pick){
  const method=String(rowField(pick,'SELECTION_METHOD')).trim().toUpperCase();
  const raw=method==='VALIDATED_MODEL'?'VALIDATED':normalizeConfidence(rowField(pick,'confidence'));
  if(raw==='VALIDATED')return{raw,confidence:'VALIDATED',rows:[],summary:null,demoted:false,reason:''};
  const rows=confidenceCalibrationRows(pick);
  if(!rows.length)return{raw,confidence:raw,rows,summary:null,demoted:false,reason:'No qualified historical cohort yet'};
  const summary={
    wlb:Math.min(...rows.map(r=>statNum(r,'WILSON_LOWER_95')).filter(Number.isFinite)),
    roi:Math.min(...rows.map(statRoiValue).filter(Number.isFinite)),
    sample:Math.min(...rows.map(r=>statNum(r,'N_PICKS_DECISIVE')).filter(Number.isFinite)),
  };
  let confidence=raw;
  if(raw==='SMASH'&&!meetsTierFloor(summary,'SMASH')){
    confidence=meetsTierFloor(summary,'STRONG')?'STRONG':'LEAN';
  }else if(raw==='STRONG'&&!meetsTierFloor(summary,'STRONG')){
    confidence='LEAN';
  }
  const demoted=confidence!==raw;
  const reason=demoted
    ?`Raw ${raw} demoted to ${confidence}: WLB ${statPct(summary.wlb)} · ROI ${statRoiPct(summary.roi)}`
    :'';
  return{raw,confidence,rows,summary,demoted,reason};
}
function renderCalibrationPolicy(){
  return `<section class="model-note-shell">
    <div class="model-note-title">How to read this board</div>
    <div class="model-note-copy">
      Model probabilities and expected returns are estimates, not measured win rates.
      Recent results describe past games at this line. Passing selection rules does not
      establish predictive accuracy; settled results are tracked in Model Performance.
    </div>
  </section>`;
}
function renderTierBreakdown(rows,w){
  const tiers=['VALIDATED','SMASH','STRONG','LEAN'];
  const found=tiers.map(t=>getMetricsForSlice(rows,'confidence_norm',t,w)).filter(Boolean);
  if(!found.length)return '';
  return `<div style="padding:0 16px 10px"><div style="color:var(--accent);font-weight:800">Selection Results</div><p class="muted">Model estimates are not validated predictive probabilities. Legacy AI tiers are selection labels, not measured reliability.</p>${tiers.map(t=>{
    const r=getMetricsForSlice(rows,'confidence_norm',t,w);
    if(!r)return '';
    const label=t==='VALIDATED'?'Model estimate':`Legacy AI: ${t}`;
    const rate=statNum(r,'HIT_RATE');
    return `<div class="card"><strong>${esc(label)}</strong><div>n=${Math.round(statNum(r,'N_PICKS_DECISIVE'))} · ROI ${statRoiSummary(r)} · Hit rate ${statPct(rate)}</div>${hitBar(rate)}</div>`;
  }).join('')}</div>`;
}
function renderLeanBreakdown(rows,w){const over=getMetricsForSlice(rows,'lean_norm','OVER',w),under=getMetricsForSlice(rows,'lean_norm','UNDER',w);if(!over&&!under)return '';let call='';if(over&&under&&statBool(over,'MIN_SAMPLE_FLAG')&&statBool(under,'MIN_SAMPLE_FLAG')){const diff=statNum(under,'HIT_RATE')-statNum(over,'HIT_RATE');if(Math.abs(diff)>=0.05)call=`<div class="card" style="border-color:#60a5fa55;margin-bottom:6px;color:#bfdbfe;font-size:var(--t-xs)">💡 ${diff>0?'UNDERs':'OVERs'} outperforming by ${Math.abs(diff*100).toFixed(1)}pp — consider review.</div>`}return `<div style="padding:0 16px 10px"><div style="color:var(--accent);font-size:var(--t-sm);font-weight:800;margin-bottom:6px">Lean Breakdown</div>${call}${['OVER','UNDER'].map(v=>{const r=v==='OVER'?over:under;if(!r)return '';return `<div class="card" style="margin-bottom:6px"><div style="display:flex;justify-content:space-between"><div style="font-weight:800;color:var(--ink-1)">${v}<div style="font-size:var(--t-xs);color:var(--push)">n=${Math.round(statNum(r,'N_PICKS_DECISIVE'))} · ROI ${statRoiSummary(r)}</div></div><div style="font-size:var(--t-lg);font-weight:900;color:${statNum(r,'HIT_RATE')>=STATS_BREAK_EVEN?'var(--over)':'var(--under)'}">${statPct(statNum(r,'HIT_RATE'))}</div></div></div>`}).join('')}</div>`}
function clvRows(rows,w){
  return statsRowsForWindow(rows,w).filter(r=>String(statField(r,'DIMENSION_TYPE'))==='clv_bucket');
}
function clvMeaningfulState(rows,w){
  const buckets=clvRows(rows,w);
  const pos=getMetricsForSlice(rows,'clv_bucket','positive',w);
  const neg=getMetricsForSlice(rows,'clv_bucket','negative',w);
  const flat=getMetricsForSlice(rows,'clv_bucket','flat',w);
  const decided=(buckets||[]).reduce((sum,row)=>sum+Math.round(statNum(row,'N_PICKS_DECISIVE')),0);
  const swing=Math.round(statNum(pos,'N_PICKS_DECISIVE'))+Math.round(statNum(neg,'N_PICKS_DECISIVE'));
  const flatCount=Math.round(statNum(flat,'N_PICKS_DECISIVE'));
  const meaningful=!!(pos||neg)&&swing>=8;
  return{buckets,pos,neg,flat,decided,swing,flatCount,meaningful};
}
function renderCLVSummary(rows,w){
  const state=clvMeaningfulState(rows,w);
  if(!state.buckets.length)return '';
  if(!state.meaningful){
    const reason=state.flatCount&&state.flatCount>=state.decided*0.8
      ?`Most tracked picks are still flat / uncaptured (${state.flatCount} of ${state.decided}).`
      :`Only ${state.swing} decisive pick${state.swing===1?'':'s'} currently have positive or negative CLV buckets.`;
    return `<div style="padding:0 16px 10px"><div class="card" style="border-left:3px solid var(--warn-line)"><div style="color:var(--accent);font-size:var(--t-sm);font-weight:800;margin-bottom:4px">CLV Still Warming Up</div><div style="font-size:var(--t-xs);color:var(--ink-1);line-height:1.6">Opening prices are now being captured in the NFL props workflow, but the graded CLV buckets are still too thin to trust as a dashboard summary. ${esc(reason)} Once the sample fills in, this card will switch over to real positive-versus-negative CLV results.</div></div></div>`;
  }
  const cell=(label,r)=>`<div class="card"><div style="font-size:var(--t-xs);color:var(--push);text-transform:uppercase">${label}</div><div style="font-size:var(--t-lg);font-weight:900;color:${label.includes('Positive')?'var(--over)':'var(--under)'}">${r?statPct(statNum(r,'HIT_RATE')):'—'}</div><div style="font-size:var(--t-xs);color:var(--ink-1)">n=${r?Math.round(statNum(r,'N_PICKS_DECISIVE')):0}</div></div>`;
  return `<div style="padding:0 16px 10px"><div style="color:var(--accent);font-size:var(--t-sm);font-weight:800;margin-bottom:6px">CLV Summary</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${cell('Positive CLV',state.pos)}${cell('Negative CLV',state.neg)}</div></div>`;
}
function renderPropTypeList(rows,w,ranking='best',limit=5){const arr=statsRowsForWindow(rows,w).filter(r=>statField(r,'DIMENSION_TYPE')==='prop_type_norm'&&statBool(r,'MIN_SAMPLE_FLAG')).sort((a,b)=>ranking==='best'?statNum(b,'WILSON_LOWER_95')-statNum(a,'WILSON_LOWER_95'):statNum(a,'WILSON_LOWER_95')-statNum(b,'WILSON_LOWER_95')).slice(0,limit);if(!arr.length)return '';const good=ranking==='best';return `<div style="padding:0 16px 10px"><div style="color:${good?'var(--over)':'var(--under)'};font-size:var(--t-sm);font-weight:800;margin-bottom:6px">${good?'Top':'Worst'} Prop Types</div><div class="card" style="padding:0;overflow:hidden"><table style="width:100%;border-collapse:collapse;font-size:var(--t-xs)"><thead><tr style="color:var(--push)"><th style="text-align:left;padding:8px">PROP</th><th>HIT</th><th>n</th><th>ROI/p</th><th>WLB</th></tr></thead><tbody>${arr.map(r=>`<tr style="border-top:1px solid #26313a"><td style="padding:8px;font-weight:800;color:var(--ink-1)">${esc(statField(r,'DIMENSION_VALUE'))}</td><td style="text-align:center;color:${statNum(r,'HIT_RATE')>=STATS_BREAK_EVEN?'var(--over)':'var(--under)'};font-weight:800">${statPct0(statNum(r,'HIT_RATE'))}</td><td style="text-align:center">${Math.round(statNum(r,'N_PICKS_DECISIVE'))}</td><td style="text-align:center">${statSigned(statNum(r,'ROI_PER_PICK'))}</td><td style="text-align:center">${statNum(r,'WILSON_LOWER_95').toFixed(3)}</td></tr>`).join('')}</tbody></table></div></div>`}

const MULTI_BOOK_ACCENT = "var(--accent)";
function mbField(row,name){if(!row)return "";return row[name]??row[name.toLowerCase()]??row[name.toUpperCase()]??""}
function mbBool(v){const s=String(v??"").trim().toUpperCase();return s==="TRUE"||s==="YES"||s==="1"}
function mbMetric(m){return typeof normalizePropMetric==="function"?normalizePropMetric(m):(typeof normalizePropName==="function"?normalizePropName(m):String(m||"").trim().toUpperCase())}
function formatBookName(bookKey){const k=String(bookKey||"").trim().toLowerCase();return {draftkings:"DK",fanduel:"FD",betmgm:"BetMGM",espnbet:"ESPN BET",caesars:"Caesars"}[k]||String(bookKey||"").trim()}
function findPropForPick(player,metric,line){const pn=normalizePlayerName(player),mn=mbMetric(metric),lineText=String(line??"").trim();const props=st.props||[];return props.find(p=>normalizePlayerName(p.PLAYER_NAME)===pn&&mbMetric(p.METRIC)===mn&&(lineText===""||String(p.DK_LINE??"").trim()===lineText))||props.find(p=>normalizePlayerName(p.PLAYER_NAME)===pn&&mbMetric(p.METRIC)===mn)||null}
function getBestBookForLean(prop,lean){if(!prop)return null;const side=String(lean||"OVER").toUpperCase()==="UNDER"?"UNDER":"OVER";const book=mbField(prop,`BEST_${side}_BOOK`);const odds=mbField(prop,`BEST_${side}_ODDS`);if(!book||odds==="")return null;const deltaRaw=mbField(prop,`BEST_${side}_DELTA_PP`);const delta=Number(deltaRaw);return {side,book:String(book),odds,delta:Number.isFinite(delta)?delta:null,isDK:String(book).toLowerCase()==="draftkings"}}
function renderBestBookPill(prop,lean){const b=getBestBookForLean(prop,lean);if(!b)return "";const book=formatBookName(b.book);const oddsText=typeof fmtOdds==="function"?fmtOdds(b.odds):String(b.odds);const showDelta=b.delta!==null&&Math.abs(b.delta)>0.05&&!b.isDK;const deltaText=showDelta?` <b>${b.delta>0?"+":""}${b.delta.toFixed(1)}pp</b>`:"";const star=showDelta&&b.delta>=3?" ⭐":"";const bg=b.isDK?"rgba(148,163,184,.12)":`${MULTI_BOOK_ACCENT}24`;const border=b.isDK?"rgba(148,163,184,.25)":`${MULTI_BOOK_ACCENT}88`;const color=b.isDK?"var(--push)":MULTI_BOOK_ACCENT;return `<span class="best-book-pill" title="Best ${b.side}: ${book} ${oddsText}${showDelta?` (${b.delta.toFixed(1)}pp cheaper than reference)`:""}" style="display:inline-flex;align-items:center;gap:4px;border:1px solid ${border};background:${bg};color:${color};border-radius:999px;padding:2px 7px;font-size:var(--t-xs);font-weight:800;white-space:nowrap">${b.side[0]} ${book} ${oddsText}${deltaText}${star}</span>`}
function renderAltLineFlag(prop){if(!mbBool(mbField(prop,'ALT_LINE_AVAILABLE')))return "";const books=mbField(prop,'ALT_LINE_BOOKS')||"available";return `<span class="alt-line-flag" title="Alt lines: ${esc(String(books))}" style="display:inline-flex;align-items:center;border:1px solid color-mix(in srgb, var(--warn) 40%, transparent);background:color-mix(in srgb, var(--warn) 10%, transparent);color:var(--warn);border-radius:999px;padding:2px 7px;font-size:var(--t-xs);font-weight:800;white-space:nowrap">🔀 alt</span>`}
function renderReferenceFootnote(prop){const ref=mbField(prop,'REFERENCE_BOOK');if(!ref||String(ref).toLowerCase()==='draftkings')return "";return `<span style="font-size:var(--t-xs);color:var(--warn)">DK n/a — using ${formatBookName(ref)} as reference</span>`}
function softLinePropKey(prop){return `${normalizePlayerName(mbField(prop,'PLAYER_NAME'))}|${mbMetric(mbField(prop,'METRIC'))}|${String(mbField(prop,'DK_LINE')).trim()}`}
function softLineAllBooksByKey(){return getMemo('softLineAllBooks',()=>{const map=new Map();(st.allBooksProps||[]).forEach(r=>{const key=`${normalizePlayerName(mbField(r,'PLAYER_NAME'))}|${mbMetric(mbField(r,'METRIC'))}`;if(!map.has(key))map.set(key,[]);map.get(key).push(r)});return map})}
function detectSoftLine(dkOdds,otherRows,side){const dkImplied=impliedProb(dkOdds);if(dkImplied===null)return null;const rows=(otherRows||[]).map(r=>({book:String(mbField(r,'BOOK')).toLowerCase(),odds:mbField(r,`${side}_ODDS`)})).filter(r=>r.odds!==''&&impliedProb(r.odds)!==null);if(rows.length<SOFT_LINE_MIN_BOOKS)return null;const implieds=rows.map(r=>impliedProb(r.odds));const median=computeMedian(implieds);const consensusOdds=impliedToAmerican(median);if(median===null||consensusOdds===null)return null;const ppSpread=(median-dkImplied)*100;const direction=Math.sign(ppSpread);if(direction<=0)return null;const centsSpread=americanCentsDiff(dkOdds,consensusOdds);const sameDirectionCount=rows.filter(r=>Math.sign(impliedProb(r.odds)-dkImplied)===direction).length;const flagged=Math.abs(centsSpread||0)>=SOFT_LINE_CENTS_THRESHOLD&&ppSpread>=SOFT_LINE_PP_THRESHOLD&&sameDirectionCount>=SOFT_LINE_MIN_AGREEMENT;return {side,flagged,dkOdds,dkImplied,consensusOdds,consensusImplied:median,ppSpread,centsSpread,sameDirectionCount,totalOtherBooks:rows.length,books:rows.map(r=>({...r,implied:impliedProb(r.odds)}))}}
function evaluateSoftLineForProp(prop){if(!prop)return null;const book=String(mbField(prop,'BOOK')||'draftkings').toLowerCase();const ref=String(mbField(prop,'REFERENCE_BOOK')||'draftkings').toLowerCase();if(book&&book!=='draftkings')return null;if(ref&&ref!=='draftkings')return null;const baseKey=`${normalizePlayerName(mbField(prop,'PLAYER_NAME'))}|${mbMetric(mbField(prop,'METRIC'))}`;const line=String(mbField(prop,'DK_LINE')).trim();let rows=(softLineAllBooksByKey().get(baseKey)||[]).filter(r=>SOFT_LINE_BOOKS.includes(String(mbField(r,'BOOK')).toLowerCase())&&impliedProb(mbField(r,'OVER_ODDS'))!==null&&impliedProb(mbField(r,'UNDER_ODDS'))!==null);const sameLine=rows.filter(r=>String(mbField(r,'LINE')).trim()===line);if(sameLine.length>=SOFT_LINE_MIN_BOOKS)rows=sameLine;const over=detectSoftLine(mbField(prop,'OVER_ODDS'),rows,'OVER');const under=detectSoftLine(mbField(prop,'UNDER_ODDS'),rows,'UNDER');if(!over&&!under)return null;return {key:softLinePropKey(prop),over:over&&over.flagged?over:null,under:under&&under.flagged?under:null}}
function renderSoftLineTooltip(result){if(!result)return "";const sides=[result.over,result.under].filter(Boolean);if(!sides.length)return "";return `<div onclick="event.stopPropagation()" style="position:relative;flex-basis:100%;max-width:420px;margin-top:6px;background:var(--ink-0);border:1px solid color-mix(in srgb, var(--warn) 40%, transparent);border-radius:8px;padding:9px;color:var(--ink-1);box-shadow:0 8px 24px #0008;z-index:20">${sides.map(r=>`<div style="margin-bottom:${sides.length>1?'10px':'0'}"><div style="color:var(--warn);font-size:var(--t-xs);font-weight:900;margin-bottom:6px">🚨 Soft DK line — ${r.side}</div><div style="display:grid;grid-template-columns:auto 1fr;gap:3px 10px;font-size:var(--t-xs)"><span style="color:var(--push)">DK:</span><span>${fmtOdds(r.dkOdds)} (${(r.dkImplied*100).toFixed(1)}%)</span><span style="color:var(--push)">Consensus:</span><span>${fmtOdds(r.consensusOdds)} (${(r.consensusImplied*100).toFixed(1)}%)</span><span style="color:var(--push)">Spread:</span><span>+${Math.round(r.centsSpread)} cents | ${r.ppSpread>0?'+':''}${r.ppSpread.toFixed(1)}pp</span></div><div style="font-size:var(--t-xs);color:var(--ink-1);margin-top:6px">${r.sameDirectionCount} of ${r.totalOtherBooks} other books agree DK is too low.</div><div style="font-size:var(--t-xs);color:var(--push);margin-top:6px">${r.books.map(b=>`${formatBookName(b.book)}: ${fmtOdds(b.odds)} (${(b.implied*100).toFixed(1)}%)`).join(' · ')}</div></div>`).join('')}</div>`}
function renderSoftLinePill(prop){const result=evaluateSoftLineForProp(prop);if(!result||(!result.over&&!result.under))return "";const side=result.over&&result.under?'BOTH':result.over?'OVER':'UNDER';const open=window.__softLineOpen===result.key;return `<span onclick="event.stopPropagation();window.__softLineOpen=${open?'null':JSON.stringify(result.key)};render()" class="soft-line-pill" title="Tap for soft DK math" style="display:inline-flex;align-items:center;border:1px solid color-mix(in srgb, var(--warn) 47%, transparent);background:var(--warn-soft);color:var(--warn);border-radius:999px;padding:2px 7px;font-size:var(--t-xs);font-weight:900;white-space:nowrap;cursor:pointer">🚨 Soft DK (${side})</span>${open?renderSoftLineTooltip(result):""}`}
function renderPropBestBookBlock(prop){if(!prop)return "";const over=renderBestBookPill(prop,'OVER'),under=renderBestBookPill(prop,'UNDER'),alt=renderAltLineFlag(prop),soft=renderSoftLinePill(prop),ref=renderReferenceFootnote(prop);const top=[over,under,alt,soft].filter(Boolean).join(" ");if(!top&&!ref)return "";return `<div class="best-book-block" style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;align-items:center">${top}${ref?`<div style="flex-basis:100%">${ref}</div>`:""}</div>`}
function renderPropBestBookTableRow(prop,colspan=7,{collapsed=false}={}){
  const block=renderPropBestBookBlock(prop);
  if(!block)return"";
  const content=collapsed?`<details class="props-book-details" onclick="event.stopPropagation()"><summary>Book details</summary>${block}</details>`:block;
  return`<tr class="best-book-row"><td colspan="${colspan}" style="text-align:left;padding:0 8px 8px;border-top:0">${content}</td></tr>`;
}
function renderBestBookLine(prop,lean){const b=getBestBookForLean(prop,lean);if(!b)return "";const book=formatBookName(b.book);const oddsText=typeof fmtOdds==="function"?fmtOdds(b.odds):String(b.odds);const delta=b.delta!==null&&!b.isDK&&Math.abs(b.delta)>0.05?` <span style="font-weight:800">(${b.delta>0?"+":""}${b.delta.toFixed(1)}pp vs DK${b.delta>=3?" · edge":""})</span>`:"";const color=b.isDK?"var(--push)":MULTI_BOOK_ACCENT;return `<div class="best-book-line" style="margin-top:5px;font-size:var(--t-xs);color:${color};font-weight:700">Best: ${book} @ ${oddsText}${delta}</div>`}
function renderCurrentClvLine(prop,lean){
  if(!prop)return "";
  const side=String(lean||"OVER").toUpperCase()==="UNDER"?"UNDER":"OVER";
  const openOdds=mbField(prop,`OPEN_${side}_ODDS`);
  const openBook=mbField(prop,`OPEN_${side}_BOOK`);
  const delta=Number(mbField(prop,`${side}_CLV_DELTA_PP`));
  if(openOdds===""||!Number.isFinite(delta))return "";
  const tone=delta>0.1?"var(--over)":delta<-0.1?"var(--under)":"var(--push)";
  const label=Math.abs(delta)<=0.1?"Flat since open":`${delta>0?"+":""}${delta.toFixed(1)}pp vs open`;
  return `<div class="best-book-line" style="margin-top:4px;font-size:var(--t-xs);color:${tone};font-weight:700">CLV: ${label} · open ${formatBookName(openBook||"first seen")} ${fmtOdds(openOdds)}</div>`;
}
function pickLogMetric(metric){return propToLogCol(normalizePropMetric(metric))}
function getPickRecentForm(pk){
  const metric=normalizePropMetric(pk.prop_type);
  if(isGameMarketMetric(metric))return{values:[],line:null,lean:normalizeLeanText(pk.lean),hits:0,decisive:0,avg:null};
  const isP=isQuarterbackProp(metric,pk.player);
  const field=pickLogMetric(metric),line=Number(pk.line),lean=normalizeLeanText(pk.lean);
  const values=getPlayerLogs(pk.player,isP).slice(0,10).reverse().map(g=>metric==="ANY_TD"?getMetricVal(g,"ANY_TD"):toNum(rowField(g,field,metric)));
  const decisive=values.filter(v=>Number.isFinite(v)&&Number.isFinite(line)&&v!==line);
  const hits=decisive.filter(v=>lean==="UNDER"?v<line:v>line).length;
  const avg=values.length?values.reduce((s,v)=>s+v,0)/values.length:null;
  return{values,line,lean,hits,decisive:decisive.length,avg};
}
function renderPickFormBars(form){
  if(!form.values.length)return `<span class="pick-form-empty">No L10</span>`;
  const max=Math.max(1,form.line||0,...form.values);
  return form.values.map(v=>{const hit=Number.isFinite(form.line)&&(form.lean==="UNDER"?v<form.line:v>form.line);const push=Number.isFinite(form.line)&&v===form.line;const height=Math.max(3,Math.round((v/max)*25));return `<span class="pick-form-bar ${push?"":hit?"hit":"miss"}" style="height:${height}px" title="${v}"></span>`}).join("");
}
function pickEvidenceHTML(model){
  if(model.isGameMarket){
    const bits=[];
    const hitRate=Number(rowField(model.pk,"MODEL_HIT_RATE"));
    const edge=Number(rowField(model.pk,"MODEL_EDGE_SCORE","MODEL_EV_PCT"));
    const odds=rowField(model.pk,"PICK_ODDS");
    const book=rowField(model.pk,"PICK_BOOK");
    if(Number.isFinite(hitRate))bits.push(`<span><strong>${Math.round(hitRate*100)}%</strong> model win rate</span>`);
    if(Number.isFinite(edge))bits.push(`<span><strong>${edge>0?"+":""}${edge.toFixed(1)}</strong> market edge</span>`);
    if(odds!==""&&odds!==null&&odds!==undefined)bits.push(`<span>${fmtOdds(odds)}${book?` · ${esc(book)}`:""}</span>`);
    return bits.join("");
  }
  const bits=[];
  if(model.form.decisive)bits.push(`<span><strong>${model.form.hits}/${model.form.decisive}</strong> recent historical games cleared this line</span>`);
  if(model.form.avg!==null)bits.push(`<span>avg <strong>${model.form.avg.toFixed(1)}</strong></span>`);
  const book=getBestBookForLean(model.pickProp,model.leanText);
  if(book&&book.delta!==null&&!book.isDK&&Math.abs(book.delta)>0.05)bits.push(`<span><strong>${book.delta>0?"+":""}${book.delta.toFixed(1)}pp</strong> book edge</span>`);
  if(model.flags.returning)bits.push(`<span>returning</span>`);
  if(model.flags.limited)bits.push(`<span>limited sample</span>`);
  return bits.join("");
}
function getPickProvenance(pk){
  const method=String(rowField(pk,"SELECTION_METHOD")||"").trim().toUpperCase();
  const status=String(rowField(pk,"RECOMMENDATION_STATUS")||"").trim().toUpperCase();
  const consensusCount=Math.max(0,toNum(rowField(pk,"CONSENSUS_COUNT")));
  const validated=method.includes("VALIDATED");
  return{
    label:status==="RESEARCH"?"Research only":validated?"Model estimate":"AI selection",
    className:status==="RESEARCH"?"research":validated?"validated":"ai",
    consensusCount,
    description:status==="RESEARCH"
      ?"Tracked for grading; not promoted as an actionable recommendation."
      :validated
        ?"Selected by the deterministic market and form model."
        :"Selected by Gemini, then checked against real players, markets, and lines."
  };
}
function pickProvenanceHTML(model){
  const source=model.provenance;
  return `<div class="pick-provenance" title="${esc(source.description)}"><span class="pick-provenance-label ${source.className}">${esc(source.label)}</span>${source.consensusCount>=2?`<span class="pick-provenance-sep">·</span><span class="pick-provenance-note">run consensus ${source.consensusCount}</span>`:""}</div>`;
}
function pickWhyHTML(model){
  const reason=String(rowField(model.pk,"rationale","reasoning")||"").trim();
  const demotion=model.calibration?.demoted?`<div class="pick-why" style="margin-top:4px;color:var(--warn)"><strong>Tier floor:</strong> ${esc(model.calibration.reason)}</div>`:"";
  return `<div class="pick-why"><strong>Why it ranks:</strong> ${esc(reason||model.provenance.description)}</div>${demotion}`;
}
function pickFooterLine(model){
  const p=model.pk;
  if(model.isGameMarket){
    return `${esc(rowField(p,"PICK_BOOK")||"opening board")} · ${esc(propTypeLabel(p.prop_type))} · ${esc(selectionMethodLabel(rowField(p,"SELECTION_METHOD")||"VALIDATED_MODEL"))}`;
  }
  return `${esc(propTypeLabel(p.prop_type))} · ${esc(model.provenance.label)}${model.provenance.consensusCount>=2?` · consensus ${model.provenance.consensusCount}`:""}`;
}
function getPickDisplayModel(pk){
  const calibration=calibratedConfidenceForPick(pk);
  const rawConfidence=calibration.raw;
  const leanText=normalizeLeanText(pk.lean),leanClass=leanText==="UNDER"?"under":"over";
  const isGameMarket=isGameMarketMetric(pk.prop_type);
  const isPitch=isGameMarket?false:isQuarterbackProp(pk.prop_type,pk.player);
  const flags=isGameMarket?{returning:false,limited:false}:getSampleFlags(pk.player,isPitch);
  const locked=isPickStarted(pk,isPitch);
  const hit=String(rowField(pk,"HIT")).toUpperCase(),actual=rowField(pk,"ACTUAL_STAT");
  const hasActual=actual!=null&&actual!==""&&!isNaN(actual),pending=!!hit&&!["YES","TRUE","NO","FALSE"].includes(hit)&&!hasActual;
  const result=hit==="YES"||hit==="TRUE"?"HIT":hit==="NO"||hit==="FALSE"?"MISS":hasActual?"PUSH":"";
  const injury=isGameMarket?"":String(pk.injury_context||""),lineupRisk=!isGameMarket&&injury.toUpperCase().startsWith("LINEUP RISK");
  const pickProp=isGameMarket?null:findPropForPick(pk.player,pk.prop_type,pk.line);
  const displayConfidence=String(rowField(pk,"SELECTION_METHOD")).toUpperCase()==="VALIDATED_MODEL"?"Model estimate":"Legacy AI selection";
  const model={pk,confidence:displayConfidence,rawConfidence,tierClass:"model",leanText,leanClass,isPitch,isGameMarket,flags,locked,actual,hasActual,pending,result,injury,lineupRisk,pickProp,provenance:getPickProvenance(pk),calibration};
  model.form=getPickRecentForm(pk);
  return model;
}
function pickStatusLine(model){
  const states=[];
  if(model.locked)states.push("LOCKED");
  if(model.flags.returning)states.push("RETURNING");
  if(model.flags.limited)states.push("LIMITED SAMPLE");
  if(model.result)states.push(model.result+(model.hasActual?` ${model.actual}`:""));
  if(model.lineupRisk)states.push("LINEUP RISK");
  return states.join(" · ");
}
function pickClick(model){return `streakToDash(${[model.pk.player,model.pk.prop_type||"",model.pk.line||""].map(v=>esc(JSON.stringify(String(v)))).join(",")})`}
function pickMatchupContext(pk){
  if(isGameMarketMetric(pk.prop_type))return String(rowField(pk,"game","matchup")||"").trim();
  const game=String(rowField(pk,"game","matchup")||"").trim();
  const venue=String(rowField(pk,"venue")||"").trim();
  const opp=String(rowField(pk,"opp","opp_team","opp_abbr","defense")||"").trim().toUpperCase();
  const bits=[game];
  if(opp)bits.push(`vs ${opp}`);
  if(venue)bits.push(venue);
  return bits.filter(Boolean).join(" · ");
}
function renderFeaturedPick(model){
  const p=model.pk,status=pickStatusLine(model),evidence=pickEvidenceHTML(model),gameTime=gameStartTimeForText(p.game);
  const matchup=pickMatchupContext(p);
  const nameHTML=model.isGameMarket?esc(matchup||p.game||pickDisplaySelection(p)||"Game market"):playerLink(p.player,p.prop_type||"",p.line||"");
  const metaHTML=model.isGameMarket
    ?`${esc(pickDisplaySelection(p)||"Opening board")} · ${esc(propTypeLabel(p.prop_type))}${gameTime?` · ${esc(gameTime)}`:""}`
    :`${esc(matchup||p.game||"")}${gameTime?` · ${esc(gameTime)}`:""}`;
  const teams=model.isGameMarket?teamPairForRow(p):null;
  const callText=model.isGameMarket
    ?esc(oddsMetaText(rowField(p,"PICK_ODDS")))
    :`${esc(model.leanText)} ${esc(p.line||"—")}`;
  const marketText=model.isGameMarket
    ?`${esc(propTypeLabel(p.prop_type))} · ${esc(rowField(p,"PICK_BOOK")||"opening board")} · ${esc(teamMarketEdgeLabel(p))}`
    :esc(propTypeLabel(p.prop_type));
  const gameMarketMeta=model.isGameMarket
    ?`${esc(propTypeLabel(p.prop_type))} · ${esc(rowField(p,"PICK_BOOK")||"opening board")}${gameTime?` · ${esc(gameTime)}`:""}`
    :"";
  const identityHTML=model.isGameMarket
    ?`<div class="pick-feature-name-row">${renderTeamLogoStack(teams.away,teams.home)}<div><div class="pick-feature-name">${esc(pickDisplaySelection(p)||nameHTML||"Top market")}</div><div class="pick-feature-matchup">${esc(matchup||p.game||"")}</div></div></div>`
    :`<div class="pick-feature-name-row">${renderPlayerHeadshot(p.player,{size:"hero"})}<div><div class="pick-feature-name">${nameHTML}</div><div class="pick-feature-matchup">${metaHTML}</div>${pickProvenanceHTML(model)}</div></div>`;
  if(model.isGameMarket){
    const footerLine=[rowField(p,"PICK_BOOK")||"Opening board",propTypeLabel(p.prop_type),"Model estimate"].filter(Boolean).map(v=>esc(String(v))).join(" · ");
    return `<section class="pick-feature pick-feature-game-market ${model.tierClass}" onclick="void(0)"><div class="pick-feature-kicker"><span>${icon("picks")}Top play</span><span class="pick-feature-tier ${model.tierClass}">${esc(model.confidence)}</span></div><div class="pick-feature-main pick-feature-main-game"><div class="pick-feature-identity">${identityHTML}</div><div class="pick-feature-call pick-feature-call-game"><div class="pick-feature-line ${model.leanClass}">${callText}</div><div class="pick-feature-market">${esc(teamMarketEdgeLabel(p))}</div></div></div><div class="pick-feature-evidence pick-feature-evidence-game"><div><div class="pick-evidence">${evidence||"Model-ranked slate leader"}</div><div class="pick-why">${esc(teamMarketSummary(p))}.</div></div><div class="pick-feature-side-meta">${gameMarketMeta}</div></div><div class="pick-feature-footer">${footerLine}</div></section>`;
  }
  return `<section class="pick-feature ${model.tierClass}${model.locked?" locked-card":""}" onclick="${model.isGameMarket?"void(0)":pickClick(model)}"><div class="pick-feature-kicker"><span>${icon("picks")}Top play</span><span class="pick-feature-tier ${model.tierClass}">${esc(model.confidence)}</span></div><div class="pick-feature-main"><div class="pick-feature-identity">${identityHTML}</div><div class="pick-feature-call"><div class="pick-feature-line ${model.leanClass}">${callText}</div><div class="pick-feature-market">${marketText}</div></div></div><div class="pick-feature-evidence"><div><div class="pick-evidence">${evidence||"Model-ranked slate leader"}</div>${renderBestBookLine(model.pickProp,model.leanText)}${renderCurrentClvLine(model.pickProp,model.leanText)}${pickWhyHTML(model)}</div><div class="pick-board-form" aria-label="Last ten results">${renderPickFormBars(model.form)}</div></div><div class="pick-feature-footer">${pickFooterLine(model)}</div>${status?`<div class="pick-board-status" style="grid-column:auto;margin-top:8px">${esc(status)}</div>`:""}${model.lineupRisk?`<div class="lineup-risk-text">${esc(model.injury)}</div>`:""}</section>`;
}
function renderPickBoardRow(model,index){
  const p=model.pk,status=pickStatusLine(model),evidence=pickEvidenceHTML(model),gameTime=gameStartTimeForText(p.game);
  const nameHTML=model.isGameMarket?esc(pickDisplaySelection(p)||p.game||"Game market"):playerLink(p.player,p.prop_type||"",p.line||"");
  const metaHTML=model.isGameMarket
    ?`${esc(p.game||"")}${gameTime?` · ${esc(gameTime)}`:""} · ${esc(propTypeLabel(p.prop_type))}`
    :`${esc(p.game||"")}${gameTime?` · ${esc(gameTime)}`:""} · ${esc(propTypeLabel(p.prop_type))}`;
  const teams=model.isGameMarket?teamPairForRow(p):null;
  const callText=model.isGameMarket?esc(pickDisplaySelection(p)||"Play"):esc(`${model.leanText} ${p.line||"—"}`);
  const rankText=`#${String(p.rank||index+2).padStart(2,"0")}`;
  const selectionHTML=model.isGameMarket?`${renderTeamLogoStack(teams.away,teams.home)}<span>${nameHTML}</span>`:`${renderPlayerHeadshot(p.player)}<span>${nameHTML}</span>`;
  return `<details class="pick-matrix-row ${model.tierClass}${model.locked?" locked-card":""}">
    <summary class="pick-matrix-summary">
      <span class="pick-matrix-cell pick-matrix-rank">${rankText}</span>
      <span class="pick-matrix-cell pick-matrix-selection">${selectionHTML}</span>
      <span class="pick-matrix-cell pick-matrix-call ${model.leanClass}">${callText}</span>
      <span class="pick-matrix-cell pick-matrix-context">${metaHTML}</span>
    </summary>
    <div class="pick-matrix-detail">
      <div class="pick-matrix-detail-grid">
        <div>
          <div class="pick-evidence">${evidence||"No recent sample"}</div>
          <div class="pick-matrix-detail-copy">${pickWhyHTML(model)}</div>
          <div class="pick-matrix-detail-meta">${pickFooterLine(model)}</div>
          ${status?`<div class="pick-board-status">${esc(status)}</div>`:""}
          ${model.lineupRisk?`<div class="lineup-risk-text">${esc(model.injury)}</div>`:""}
        </div>
        <div class="pick-board-form" aria-label="Last ten results">${renderPickFormBars(model.form)}</div>
      </div>
    </div>
  </details>`;
}
function renderPickSection(title,subtitle,pickModels,{emptyMessage=""}={}){
  if(!pickModels.length)return emptyMessage?`<div class="empty" style="padding:22px 16px">${esc(emptyMessage)}</div>`:"";
  const featured=pickModels[0];
  const remaining=pickModels.slice(1);
  const board=remaining.length
    ?`<div class="pick-matrix"><div class="pick-matrix-head"><span>Rank</span><span>Player</span><span>Call</span><span>Context</span></div>${remaining.map((model,index)=>renderPickBoardRow(model,index)).join("")}</div>`
    :"";
  return `<section class="pick-section"><div class="pick-section-head"><div><div class="pick-section-title">${esc(title)}</div>${subtitle?`<div class="pick-section-sub">${esc(subtitle)}</div>`:""}</div><div class="pick-section-count">${pickModels.length} pick${pickModels.length===1?"":"s"}</div></div><div class="pick-editorial">${renderFeaturedPick(featured)}${board}</div></section>`;
}
function bestBookKeyForLean(prop,lean){const b=getBestBookForLean(prop,lean);return b?formatBookName(b.book):""}
function renderCrossBookWarning(legs){const books=[...new Set((legs||[]).map(l=>bestBookKeyForLean(l.prop,l.lean)).filter(Boolean))];return books.length>=2?`<div class="cross-book-warning" style="margin-top:6px;font-size:var(--t-xs);color:var(--warn);background:color-mix(in srgb, var(--warn) 8%, transparent);border:1px solid var(--warn-line);border-radius:6px;padding:6px">${icon('warn')}Best book differs across legs (${books.join(", ")}). Single-book parlay may not match leg-by-leg EV.</div>`:""}

function renderLeadersView(){
  const live=st.leaderMode==="live";
  const refreshed=st.loadedAt||"this page load";
  const status=live
    ?`Today so far · Engine snapshot refreshed ${refreshed} · Not continuously live`
    :`Finalized NFL game-log snapshot · Dashboard refreshed ${refreshed}`;
  return `${renderDailyLeaders()}<div class="timestamp">${esc(status)} · Click any player to open analysis</div>`;
}
function renderComparisonReport(rows,window,sport,surface){
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const valid=Array.isArray(rows)?rows.filter(r=>r.POLICY==='first-pregame-selection-v1'&&r.SPORT===sport&&r.SURFACE===surface):[];
  const matching=valid.filter(r=>r.TIME_WINDOW===window);
  const totals=matching.filter(r=>r.EVIDENCE==='ALL');
  const label=surface==='PUBLIC_BOARD'?'Public-board selections':'Research-feed selections';
  const intro='<section class="card" style="margin:16px;padding:20px;overflow-wrap:anywhere"><h2>Pick performance</h2><p>'+label+' · Standardized first-selection reporting</p><p>One pregame selection per game, player, market and side. Refreshes and model changes do not add picks. Original captured price; one unit per priced settled selection. Results are not proof of a profitable edge or placed wagers.</p><p>Windows use Eastern game dates, including today. All time covers retained history, not a shared season across sports.</p>';
  if(totals.length!==1)return intro+'<p role="status">'+(totals.length>1?'Comparison report is inconsistent; refresh after the grader completes.':valid.length?'No comparison results for this window.':'Standardized results unavailable. Refresh after the updated grader publishes Comparison_Performance.')+'</p></section>';
  const row=totals[0];
  const number=(r,key)=>r[key]===null||r[key]===undefined||String(r[key]).trim()===''?null:Number.isFinite(Number(r[key]))?Number(r[key]):null;
  const count=key=>number(row,key);
  const keys=['N_SELECTED','N_HITS','N_MISSES','N_PUSHES','N_DNP','N_PENDING','N_PRICED'];
  if(keys.some(k=>count(k)===null||count(k)<0||!Number.isInteger(count(k)))||count('N_SELECTED')!==['N_HITS','N_MISSES','N_PUSHES','N_DNP','N_PENDING'].reduce((n,k)=>n+count(k),0)||count('N_PRICED')>count('N_HITS')+count('N_MISSES')+count('N_PUSHES'))return intro+'<p role="status">Comparison report is inconsistent; totals are not displayed.</p></section>';
  const format=(value,suffix='',scale=1)=>value===null?'Not available':(value*scale).toFixed(1)+suffix;
  const decisive=count('N_HITS')+count('N_MISSES');
  const settled=decisive+count('N_PUSHES');
  const metrics=[['Hit rate',decisive?format(number(row,'HIT_RATE'),'%',100):'Not available'],['Recorded-price return',count('N_PRICED')?format(number(row,'ROI_PCT'),'%'):'Not available'],['Net units',count('N_PRICED')?format(number(row,'NET_UNITS')):'Not available'],['Unique selections',count('N_SELECTED')],['Priced / settled',count('N_PRICED')+' / '+settled],['Pending / DNP',count('N_PENDING')+' / '+count('N_DNP')]];
  const evidence=matching.filter(r=>r.EVIDENCE!=='ALL');
  const labels={DIRECT:'Verified publication receipt',RECONSTRUCTED:'Reconstructed pregame feed',RECORDED_PUBLICATION:'Recorded board publication'};
  return intro+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:20px;margin:24px 0">'+metrics.map(([name,value])=>'<div><div>'+name+'</div><strong style="font-size:1.6rem">'+escape(value)+'</strong></div>').join('')+'</div><p>'+count('N_HITS')+' wins · '+count('N_MISSES')+' losses · '+count('N_PUSHES')+' pushes. '+(settled-count('N_PRICED'))+' settled selections lack a valid captured price. Pushes return the stake; DNPs do not count toward hit rate or return.</p><h3>Publication evidence</h3>'+evidence.map(r=>'<p><strong>'+escape(labels[r.EVIDENCE]||r.EVIDENCE)+':</strong> '+escape(r.N_SELECTED)+' selections · '+format(number(r,'HIT_RATE'),'%',100)+' hit rate · '+format(number(r,'ROI_PCT'),'%')+' return</p>').join('')+'<p>Evidence groups partition the total; do not add them to it. Feed publication is not proof of shortlist placement or viewing. Same-game selections can be correlated.</p></section>';
}
function renderStatsView(){const w=st.statsTimeWindow||'last_30d';return renderTimeWindowSelector(w)+renderComparisonReport(st.comparisonPerformance||[],w,'NFL','PUBLIC_BOARD');}
function renderStatsViewLegacy(){
  const w=st.statsTimeWindow||'last_30d';
  const rows=st.pickPerformance||[];
  let html=renderTimeWindowSelector(w);
  const publicRows=rows.filter(r=>statField(r,'PERFORMANCE_BASIS')==='PUBLIC_BOARD_FIRST_THESIS');
  html+='<p class="model-picks-sub">Public-board recommendations only. First published player/market/direction per model version, at its captured price. Research and unknown historical exposure are excluded; publication is not proof of a wager.</p>';
  if(!publicRows.length)return html+'<div class="empty">Public-board reporting awaits the updated grader. Older candidate totals are not shown as public results.</div>';
  const overall=getMetricsForSlice(publicRows,'overall','',w);
  if(!overall||!statNum(overall,'N_PICKS'))return html+'<div class="empty">No settled, confirmed public recommendations in this window yet.</div>';
  html+=renderOverallCard(publicRows,w);
  html+=renderEraCohortAudit(publicRows,w);
  html+=renderTierBreakdown(publicRows,w);
  html+=renderLeanBreakdown(publicRows,w);
  html+=renderCLVSummary(publicRows,w);
  html+=renderPropTypeList(publicRows,w,'best');
  html+=renderPropTypeList(publicRows,w,'worst');
  return html;
}

function renderShortlistPicksView(){
  return renderTonightShortlist();
}

function renderResearchCandidates(rows){
  const research=rows.filter(p=>String(rowField(p,"RECOMMENDATION_STATUS")||"").toUpperCase()==="RESEARCH");
  if(!research.length)return "";
  return `<details class="research-candidates"><summary>${research.length} research-only candidates · why they are not shortlisted</summary><p>These are not promoted recommendations. Review the restriction before considering the estimate.</p>${research.map(p=>{
    const injury=rowField(p,'INJURY_DATA_STATUS');
    const reason=injury==='UNKNOWN'?'Current-week injury data unavailable.':injury==='AMBIGUOUS'?'Conflicting current-week injury reports.':rowField(p,'ROLE_STATUS')==='STABLE'?'Price, injury, market or confidence restriction; stable usage alone does not qualify a pick.':rowField(p,'ROLE_REASON')||'Price, injury, market or confidence restriction; inspect the stored pick before use.';
    return `<article><strong>${esc(rowField(p,"player"))}</strong><span>${esc(rowField(p,"lean"))} ${esc(rowField(p,"line"))} ${esc(propTypeLabel(rowField(p,"prop_type")))}</span><p>${esc(reason)}</p></article>`;
  }).join("")}</details>`;
}
function renderModelPicksView(convergenceHTML,{title=weeklyPickLabel(),subtitle="Model selections across this week's live markets.",rows=st.weeklyPicks,sourceNote="",emptyMessage="",healthTarget=14}={}){
  const allBoardPicks=rows||[];
  // A daily slice may be empty even though the active weekly model run succeeded.
  const healthRows=allBoardPicks.length?allBoardPicks:(st.weeklyPicks||[]);
  const hasCalibrationStatus=allBoardPicks.some(p=>String(rowField(p,"RECOMMENDATION_STATUS")||"").trim());
  const todayPicks=hasCalibrationStatus
    ?allBoardPicks.filter(p=>String(rowField(p,"RECOMMENDATION_STATUS")).toUpperCase()==="PLAYABLE")
    :allBoardPicks;
  const researchCount=hasCalibrationStatus?allBoardPicks.length-todayPicks.length:0;
  const modelIntro=`<section class="model-picks-intro"><div class="model-picks-title">${esc(title)}</div><div class="model-picks-sub">${esc(subtitle)}</div>${sourceNote?`<div class="model-picks-sub">${esc(sourceNote)}</div>`:""}${renderModelRunHealth(healthRows,healthTarget)}${renderModelFreshness()}</section>`;
  let html=convergenceHTML+modelIntro+renderPickGuard(st.pickGuard)+renderCalibrationPolicy()+renderResearchCandidates(allBoardPicks);

  if(!todayPicks.length){
    const defaultEmptyMessage=hasCalibrationStatus
      ?`No calibrated play qualifies today. ${researchCount} research pick${researchCount===1?"":"s"} remain tracked for model learning.`
      :"No model picks today. Run the engine to generate.";
    return html+`<div class="empty" style="padding:40px">${esc(emptyMessage||defaultEmptyMessage)}</div>`;
  }

  const hits=todayPicks.filter(p=>{
    const result=String(rowField(p,"HIT")).toUpperCase();
    return result==="YES"||result==="TRUE";
  }).length;
  const misses=todayPicks.filter(p=>{
    const result=String(rowField(p,"HIT")).toUpperCase();
    return result==="NO"||result==="FALSE";
  }).length;
  if(hits+misses){
    html+=`<div class="model-picks-record"><span class="model-picks-record-label">Current record</span><strong class="model-picks-record-value ${hits>=misses?"positive":"neutral"}">${hits}-${misses}</strong></div>`;
  }

  const rankedPicks=[...todayPicks].sort((a,b)=>toNum(a.rank||999)-toNum(b.rank||999));
  const pickModels=rankedPicks.map(getPickDisplayModel);
  const playerPickModels=pickModels.filter(model=>!model.isGameMarket);
  const gameMarketModels=pickModels.filter(model=>model.isGameMarket);
  if(playerPickModels.length&&gameMarketModels.length){
    html+=renderPickSection(
      "Player Props",
      "Primary board for player-specific props once books have opened them.",
      playerPickModels
    );
    html+=renderPickSection(
      "Game Markets",
      "Separate team-side plays from spreads, moneylines, and totals.",
      gameMarketModels
    );
    return html;
  }
  if(gameMarketModels.length){
    return html+renderPickSection(
      "Game Markets",
      "Preseason fallback board while player props are still closed.",
      gameMarketModels
    );
  }
  return html+renderPickSection(
    "Player Props",
    "Ranked recommendations from the current player-prop board.",
    playerPickModels
  );
}

function renderDailyPicksView(convergenceHTML){
  const sourceNote=st.currentPicksAvailable
    ?`Focused on the nearest upcoming game day. The full ${weeklyPickLabel()} board stays in ${weeklyPickLabel()}.`
    :"Picks_Current is unavailable, so this view is temporarily showing the latest archived snapshot.";
  return renderModelPicksView(convergenceHTML,{
    title:dailyPickLabel(),
    subtitle:"The focused slate for the next scheduled NFL game day.",
    rows:st.picks,
    sourceNote,
    healthTarget:3,
    emptyMessage:`No qualified plays for ${dailyPickLabel().replace(" Picks","")}. The full ${weeklyPickLabel()} board remains available.`,
  });
}

function renderPickHistoryView(){
  const rows=[...(st.picksHistory||[])].sort((a,b)=>{
    const dateDiff=String(rowField(b,"DATE")).localeCompare(String(rowField(a,"DATE")));
    if(dateDiff!==0)return dateDiff;
    const runDiff=(toNum(rowField(b,"RUN_NUMBER"))||0)-(toNum(rowField(a,"RUN_NUMBER"))||0);
    if(runDiff!==0)return runDiff;
    return (toNum(rowField(a,"rank"))||999)-(toNum(rowField(b,"rank"))||999);
  });
  const runKeys=new Set(rows.map(row=>`${rowField(row,"DATE")}::${toNum(rowField(row,"RUN_NUMBER"))||0}`));
  const playable=rows.filter(row=>String(rowField(row,"RECOMMENDATION_STATUS")).toUpperCase()==="PLAYABLE").length;
  const graded=rows.filter(row=>{
    const result=String(rowField(row,"RESULT")||rowField(row,"HIT")||"").trim().toUpperCase();
    return result && result!=="PENDING";
  }).length;
  let html=`<section class="model-picks-intro"><div class="model-picks-title">Pick History</div><div class="model-picks-sub">Append-only log from Daily_Picks. Use this for audit trail, grading, CLV checks, and comparing how the board changed across runs.</div></section>`;
  html+=`<div class="model-tape-strip health"><div class="model-tape-item good"><div class="model-tape-label">History rows</div><div class="model-tape-value">${rows.length}</div><div class="model-tape-meta">Daily_Picks archive</div></div><div class="model-tape-item"><div class="model-tape-label">Runs captured</div><div class="model-tape-value">${runKeys.size}</div><div class="model-tape-meta">Date + run snapshots</div></div><div class="model-tape-item ${playable?"good":"warn"}"><div class="model-tape-label">Playable rows</div><div class="model-tape-value">${playable}</div><div class="model-tape-meta">Slate-facing picks</div></div><div class="model-tape-item ${graded?"good":"warn"}"><div class="model-tape-label">Graded rows</div><div class="model-tape-value">${graded}</div><div class="model-tape-meta">Resolved outcomes</div></div></div>`;
  if(!rows.length){
    return html+`<div class="empty" style="padding:40px">No pick history yet. Once the engine appends to Daily_Picks, prior runs will show up here.</div>`;
  }
  html+=`<div class="props-tbl-wrap"><table><thead><tr><th>Date</th><th>Run</th><th>Pick</th><th>Market</th><th>Call</th><th>Tier</th><th>Status</th><th>Result</th></tr></thead><tbody>${rows.slice(0,150).map(row=>{
    const selection=pickDisplaySelection(row)||rowField(row,"player")||"Pick";
    const market=propTypeLabel(rowField(row,"prop_type"));
    const line=rowField(row,"line");
    const lean=normalizeLeanText(rowField(row,"lean"));
    const call=[lean,line].filter(v=>v!==""&&v!=null).join(" ");
    const tier=normalizeConfidence(rowField(row,"confidence"))||"—";
    const status=rowField(row,"RECOMMENDATION_STATUS")||rowField(row,"GRADE_STATUS")||"—";
    const result=rowField(row,"RESULT")||rowField(row,"HIT")||"PENDING";
    return `<tr><td>${esc(rowField(row,"DATE")||"—")}</td><td>${esc(String(toNum(rowField(row,"RUN_NUMBER"))||"—"))}</td><td style="text-align:left;font-weight:600">${esc(selection)}</td><td>${esc(market)}</td><td>${esc(call||"—")}</td><td>${esc(tier)}</td><td>${esc(String(status).replaceAll("_"," ").toLowerCase().replace(/\b\w/g,m=>m.toUpperCase()))}</td><td>${esc(String(result).replaceAll("_"," ").toLowerCase().replace(/\b\w/g,m=>m.toUpperCase()))}</td></tr>`;
  }).join("")}</tbody></table></div>`;
  if(rows.length>150){
    html+=`<div class="timestamp">Showing the latest 150 history rows to keep the dashboard readable.</div>`;
  }
  return html;
}

function survivorWinProbability(game,team){
  const {away,home}=teamPairForRow(game);
  const side=String(team||"").toUpperCase();
  if(side!==away&&side!==home)return 0.5;
  const liveMoneylines=(st.gameMarkets||[]).filter(row=>{
    const rowPair=teamPairForRow(row);
    return String(rowField(row,"MARKET_TYPE")||"").toUpperCase()==="MONEYLINE"&&
      rowPair.away===away&&rowPair.home===home;
  });
  const liveHome=liveMoneylines.find(row=>String(rowField(row,"TEAM")).toUpperCase()===home);
  const liveAway=liveMoneylines.find(row=>String(rowField(row,"TEAM")).toUpperCase()===away);
  const liveHomeOdds=impliedProb(rowField(liveHome||{},"ODDS"));
  const liveAwayOdds=impliedProb(rowField(liveAway||{},"ODDS"));
  if(liveHomeOdds!==null&&liveAwayOdds!==null&&liveHomeOdds+liveAwayOdds>0){
    const fairHome=liveHomeOdds/(liveHomeOdds+liveAwayOdds);
    return side===home?fairHome:1-fairHome;
  }
  const homeOdds=impliedProb(rowField(game,"home_moneyline","HOME_MONEYLINE"));
  const awayOdds=impliedProb(rowField(game,"away_moneyline","AWAY_MONEYLINE"));
  if(homeOdds!==null&&awayOdds!==null&&homeOdds+awayOdds>0){
    const fairHome=homeOdds/(homeOdds+awayOdds);
    return side===home?fairHome:1-fairHome;
  }
  const homeMargin=Number(rowField(game,"spread_line","SPREAD_LINE"));
  if(Number.isFinite(homeMargin)){
    const homeWin=1/(1+Math.exp(-homeMargin/6.5));
    return side===home?homeWin:1-homeWin;
  }
  return 0.5;
}

function getSurvivorBoard(){
  const now=Date.now();
  const regular=(st.schedule||[]).filter(game=>{
    const type=String(rowField(game,"game_type","GAME_TYPE")||"REG").toUpperCase();
    return type==="REG"&&teamPairForRow(game).away&&teamPairForRow(game).home;
  });
  const upcoming=regular.filter(game=>{
    const start=scheduleRowStartMs(game);
    return !Number.isFinite(start)||start>=now;
  });
  const weeks=[...new Set(upcoming.map(game=>toNum(rowField(game,"week","WEEK"))).filter(Boolean))].sort((a,b)=>a-b);
  const week=weeks[0];
  if(!week)return{week:null,rows:[],used:[...st.survivorUsed]};
  const weekGames=upcoming.filter(game=>toNum(rowField(game,"week","WEEK"))===week);
  const future=regular.filter(game=>{
    const gameWeek=toNum(rowField(game,"week","WEEK"));
    return gameWeek>week&&gameWeek<=week+4;
  });
  const rows=[];
  weekGames.forEach(game=>{
    const {away,home}=teamPairForRow(game);
    [away,home].forEach(team=>{
      if(st.survivorUsed.has(team))return;
      const opponent=team===away?home:away;
      const winProb=survivorWinProbability(game,team);
      const futurePaths=future.filter(next=>{
        const pair=teamPairForRow(next);
        return pair.away===team||pair.home===team;
      }).map(next=>survivorWinProbability(next,team));
      const bestFuture=futurePaths.length?Math.max(...futurePaths):winProb;
      const savePenalty=Math.max(0,bestFuture-winProb);
      rows.push({team,opponent,game,winProb,bestFuture,savePenalty,
        score:winProb*100-savePenalty*30,
        startMs:scheduleRowStartMs(game),
        matchup:`${away} @ ${home}`});
    });
  });
  rows.sort((a,b)=>b.score-a.score||b.winProb-a.winProb);
  return{week,rows,used:[...st.survivorUsed].sort()};
}

function renderSurvivorView(){
  const board=getSurvivorBoard();
  const used=board.used.length?`<div class="survivor-used">${board.used.map(team=>`<button class="survivor-used-team" onclick="toggleSurvivorTeam('${esc(team)}')">${renderTeamLogo(team,{size:"xs"})}<span>${esc(team)}</span><b>×</b></button>`).join("")}</div>`:`<div class="survivor-empty-used">No teams marked used yet.</div>`;
  if(!board.rows.length){
    return `<section class="survivor-shell"><div class="model-picks-intro"><div class="model-picks-title">Survivor</div><div class="model-picks-sub">No eligible teams are available for the next scheduled week. Remove a used team or refresh the schedule.</div></div><div class="survivor-used-label">Used this season</div>${used}</section>`;
  }
  const top=board.rows[0];
  const weekLabel=`Week ${board.week}`;
  const start=Number.isFinite(top.startMs)?new Intl.DateTimeFormat("en-US",{weekday:"long",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}).format(new Date(top.startMs)):"Kickoff TBD";
  const futureLabel=top.bestFuture>top.winProb+.015?`Better future spot: ${compactPct(top.bestFuture)}`:"Use-now profile";
  const tableRows=board.rows.slice(1,12).map((row,index)=>`<tr><td>${index+2}</td><td class="survivor-team-cell">${renderTeamLogo(row.team,{size:"xs"})}<strong>${esc(teamDisplayName(row.team))}</strong><span>vs ${esc(teamDisplayName(row.opponent))}</span></td><td>${compactPct(row.winProb)}</td><td>${compactPct(row.bestFuture)}</td><td>${row.savePenalty>.015?"Save consideration":"Use now"}</td><td><button class="survivor-use-btn" onclick="toggleSurvivorTeam('${esc(row.team)}')">Use</button></td></tr>`).join("");
  return `<section class="survivor-shell">
    <div class="model-picks-intro"><div class="model-picks-title">Survivor</div><div class="model-picks-sub">One team, one time. Current market win chance leads; the next four weeks provide the save-versus-use context.</div></div>
    <div class="survivor-weekline"><span>${esc(weekLabel)}</span><span>${board.rows.length} eligible teams</span></div>
    <article class="survivor-hero"><div><div class="survivor-kicker">Best available lock</div><div class="survivor-team-title">${renderTeamLogo(top.team,{size:"md"})}<span>${esc(teamDisplayName(top.team))}</span></div><div class="survivor-matchup">${esc(top.matchup)} · ${esc(start)}</div></div><div class="survivor-hero-metric"><strong>${compactPct(top.winProb)}</strong><span>market win chance</span></div><div class="survivor-hero-note"><strong>${esc(futureLabel)}</strong><span>Survivor score ${top.score.toFixed(1)}</span></div><button class="survivor-use-btn hero" onclick="toggleSurvivorTeam('${esc(top.team)}')">Mark used</button></article>
    <div class="survivor-table-wrap"><table class="survivor-table"><thead><tr><th>#</th><th>Team</th><th>Win</th><th>Best next 4</th><th>Timing</th><th></th></tr></thead><tbody>${tableRows}</tbody></table></div>
    <div class="survivor-used-label">Used this season</div>${used}
  </section>`;
}

function renderDingerBoardView(convergenceHTML){
  const db=getDingerBoard();
  if(!db.length){
    const missing=[];
    if(!st.tonight.length)missing.push("this week's skill players");
    if(!st.gameLogs.length)missing.push("skill-player game logs");
    const detail=missing.length
      ?`Google Sheets did not return ${missing.join(" or ")} on this page load.`
      :"No eligible players had usable snaps and game-log history.";
    return convergenceHTML+`<div class="empty" style="padding:40px;text-align:center"><div style="font-weight:800;color:var(--ink-1)">TD Board unavailable</div><div style="margin-top:6px">${detail}</div><button class="refresh-btn" style="margin-top:12px" onclick="loadAllData()">${icon("refresh")}Retry data load</button></div>`;
  }
  let html=convergenceHTML+`<div class="dinger-header"><div class="dinger-title">This Week's TD Board</div></div>
  <div class="dinger-desc">Ranked by touchdown game rate, recent touchdown form, usage share, and sportsbook price. Top 3 are 🔥.</div>`;
  html+=`<div class="cards-grid">`;
  html+=db.map((d,i)=>{
    const isTop=i<3;
    const odds=d.overOdds?fmtOdds(d.overOdds):"—";
    const ratePct=(d.tdRate*100).toFixed(1);
    const matchupAdjustment=d.modelOpponentAdjustment;
    const matchupGrade=matchupAdjustment===null
      ?null
      :matchupAdjustment>=2
        ?{label:"Favorable defensive matchup",color:"var(--over)"}
        :matchupAdjustment<=-2
          ?{label:"Tough defensive matchup",color:"var(--under)"}
          :{label:"Neutral defensive matchup",color:"var(--ink-muted)"};
    const opponentRanking=getTeamRanking(d.opp);
    const teamContext=opponentRanking?`${esc(d.opp)} defense · ${teamRankValue(opponentRanking,"rushing_tds","rushing_tds_rank",{digits:1,direction:"allowed"})}`:"";
    const locked=getLockInfo(d.name,false).started;
    return`<div class="dinger-card ${isTop?"top3":""}${locked?" locked-card":""}" style="cursor:pointer" onclick="streakToDash('${esc(d.name)}','${d.tdMetric}','${d.dkLine||""}')">
      <div class="dinger-left">
        <div><span class="dinger-rank">${i+1}</span><span class="dinger-name">${playerLink(d.name,d.tdMetric,d.dkLine||"")}${lockBadge(d.name,false)}</span></div>
        <div class="dinger-meta">${esc(d.team)} vs ${esc(d.opp)} · ${esc(d.venue)}</div>
        <div class="dinger-meta">${d.totalTds} total TD in ${d.gamesPlayed} G · L5 avg: ${d.l5Td.toFixed(2)} · L10: ${d.l10Td.toFixed(2)}</div>
        ${teamContext?`<div class="dinger-meta" style="color:var(--accent)">${teamContext}</div>`:""}
        ${matchupGrade?`<div class="dinger-meta" style="color:${matchupGrade.color}">${matchupGrade.label} · opponent adjustment ${matchupAdjustment>0?"+":""}${matchupAdjustment.toFixed(1)}</div>`:""}
      </div>
      <div class="dinger-right">
        <div class="dinger-rate">${ratePct}%</div>
        <div class="dinger-sub">${locked?"started":`${d.targets.toFixed(1)} tgt · ${d.carries.toFixed(1)} car`}</div>
        ${d.dkLine!==null?`<div class="dinger-odds">DK ${d.dkLine} O:${odds}</div>`:""}
      </div>
    </div>`;
  }).join("");
  html+=`</div>`;
  html+=renderMarketParlays("ANY_TD","Touchdown");
  return html;
}

function renderKsBoardView(convergenceHTML){
  const kb=getKsBoard();
  if(!kb.length){
    return convergenceHTML+`<div class="empty" style="padding:40px">No passing board data available. Run the engine first.</div>`;
  }
  let html=convergenceHTML+`<div class="dinger-header"><div class="dinger-title">This Week's Passing Board</div></div>
  <div class="dinger-desc">Projected passing yards blend season baseline, recent form, and matchup context. Sportsbook price breaks close calls.</div>`;
  html+=`<div class="cards-grid">`;
  html+=kb.map((d,i)=>{
    const isTop=i<3;
    const odds=d.overOdds?fmtOdds(d.overOdds):"—";
    const projectionStr=d.adjustedProjection.toFixed(1);
    const adjustmentText=`${d.projectionAdjustment>0?"+":""}${d.projectionAdjustment.toFixed(1)} yds`;
    const matchupGrade=d.projectionAdjustment<=-0.35
      ?{label:"Tough matchup",color:"var(--under)"}
      :d.projectionAdjustment>=0.35
        ?{label:"Favorable matchup",color:"var(--over)"}
        :{label:"Neutral matchup",color:"var(--ink-muted)"};
    const opponentRanking=getTeamRanking(d.opp);
    const teamContext=opponentRanking?`${esc(d.opp)} defense · ${teamRankValue(opponentRanking,"passing_yards","passing_yards_rank",{digits:1,direction:"allowed"})}`:"";
    const locked=getLockInfo(d.name,true).started;
    return`<div class="dinger-card ${isTop?"top3":""}${locked?" locked-card":""}" style="cursor:pointer" onclick="streakToDash('${esc(d.name)}','PASS_YDS','${d.dkLine||""}')">
      <div class="dinger-left">
        <div><span class="dinger-rank">${i+1}</span><span class="dinger-name">${playerLink(d.name,"PASS_YDS",d.dkLine||"")}${lockBadge(d.name,true)}</span></div>
        <div class="dinger-meta">${esc(d.team)} vs ${esc(d.opp)} · ${esc(d.venue)}</div>
        <div class="dinger-meta">${d.passYardsPerStart.toFixed(1)} pass yds per start · L7 avg: ${d.l7PassYds.toFixed(1)} · L3: ${d.l3PassYds.toFixed(1)}</div>
        ${teamContext?`<div class="dinger-meta" style="color:var(--accent)">${teamContext}</div>`:""}
        <div class="dinger-meta" style="color:${matchupGrade.color}">${matchupGrade.label} · raw ${d.projectedPassYards.toFixed(1)} → adjusted ${projectionStr} (${adjustmentText})</div>
      </div>
      <div class="dinger-right">
        <div class="dinger-rate">${projectionStr}</div>
        <div class="dinger-sub">Matchup projection · ${d.attemptsPerStart.toFixed(1)} att/g</div>
        ${d.dkLine!==null?`<div class="dinger-odds">DK ${d.dkLine} O:${odds}</div>`:""}
      </div>
    </div>`;
  }).join("");
  html+=`</div>`;
  html+=renderMarketParlays("PASS_YDS","Passing yards");
  return html;
}

function renderStreaksBoardView(convergenceHTML){
  const allStreaks=getStreaks();
  const fil=st.streakFilter==="all"?allStreaks:st.streakFilter==="skill"?allStreaks.filter(s=>s.propType==="skill"):allStreaks.filter(s=>s.propType==="qb");
  if(!fil.length){
    return convergenceHTML+`<div class="empty" style="padding:40px">${allStreaks.length?`No ${st.streakFilter} streaks found.`:"No active streaks yet. Need 3+ games of data."}</div>`;
  }
  let html=convergenceHTML+`<div style="padding:12px 16px 4px;display:flex;justify-content:space-between;align-items:center"><div style="color:#ffaa00;font-size:var(--t-sm);font-weight:700">🔥 Active Streaks</div><div style="color:var(--ink-muted);font-size:var(--t-xs)">${fil.length} streaks found</div></div>
  <div class="streak-filters"><div class="pf-btn ${st.streakFilter==="all"?"active":""}" onclick="setStreakFilter('all')">All</div><div class="pf-btn ${st.streakFilter==="skill"?"active":""}" onclick="setStreakFilter('skill')">${icon('bat')} Skill</div><div class="pf-btn ${st.streakFilter==="qb"?"active":""}" onclick="setStreakFilter('qb')">${icon('ball')} QB</div></div>`;
  html+=`<div class="cards-grid">`;
  html+=fil.map(s=>{
    const heat=getStreakHeat(s.streak);
    const odds=s.overOdds?fmtOdds(s.overOdds):"";
    const locked=getLockInfo(s.player,s.propType==="qb").started;
    return`<div class="streak-card ${heat.cls}${locked?" locked-card":""}" onclick="streakToDash('${esc(s.player)}')">
      <div class="streak-left">
        <div><span class="streak-emoji">${s.emoji}</span><span class="streak-name">${playerLink(s.player,s.stat,s.dkLine||"")}${lockBadge(s.player,s.propType==="qb")}</span><span class="streak-label">${s.label}</span></div>
        <div class="streak-meta">${esc(s.team)} vs ${esc(s.opp)} · ${s.desc}</div>
        <div class="streak-chart">${miniChart(s.recentVals,s.threshold)}</div>
        ${s.dkLine?`<div class="streak-prop">DK ${s.stat} ${s.dkLine} ${odds?" O:"+odds:""} · Avg during: ${s.avgDuring}</div>`:`<div class="streak-prop">Avg during streak: ${s.avgDuring} · Season: ${s.seasAvg}</div>`}
      </div>
      <div class="streak-right">
        <div class="streak-count">${s.streak}</div>
        <div class="streak-sub">${locked?"started":"games"}</div>
      </div>
    </div>`;
  }).join("");
  html+=`</div>`;
  return html;
}

function renderDraftBoardView(convergenceHTML){
  const board=getWeeklyProjectionBoard();
  const teams=[...new Set(board.map(row=>row.team).filter(Boolean))].sort((a,b)=>teamDisplayName(a).localeCompare(teamDisplayName(b)));
  const filtered=board.filter(row=>(st.weeklyProjPos==="ALL"||row.pos===st.weeklyProjPos)&&(st.weeklyProjTeam==="ALL"||row.team===st.weeklyProjTeam));
  const activePicks=filtered.filter(row=>row.pick);
  const withMarkets=filtered.filter(row=>row.propsCount>0);
  const topProjection=filtered[0]||null;
  const draftHeader=convergenceHTML+`<div style="padding:12px 16px 4px;color:var(--accent);font-size:var(--t-sm);font-weight:700">Weekly Projection Board</div>
    <div style="padding:0 16px 4px;color:var(--ink-muted);font-size:var(--t-xs)">Week 1 decision support for live NFL slates. Baseline projection uses the current nflverse player row, then keeps model picks, prop markets, and role context visible in the same card.</div>
    ${renderDraftSlateSelector()}`;
  if(!board.length){
    const noGames=getDraftSlateGames().length&&!draftSlateSelection().size;
    return draftHeader+`<div class="empty" style="padding:40px">${noGames?"No contest games selected. Choose the games in this slate first.":"No weekly projection rows are available from the latest engine snapshot."}</div>`;
  }

  const posChips=["ALL","QB","RB","WR","TE"].map(pos=>`<div class="sub-tab ${st.weeklyProjPos===pos?"active":""}" onclick="setWeeklyProjPos('${pos}')">${pos}</div>`).join("");
  let html=draftHeader+`<div class="bb-toolbar">
    <div class="props-control props-control-search">
      <label>Position focus</label>
      <div class="draft-controls" style="padding:0;gap:6px">${posChips}</div>
    </div>
    <div class="props-control">
      <label for="weeklyProjTeam">Team</label>
      <select id="weeklyProjTeam" onchange="setWeeklyProjTeam(this.value)"><option value="ALL">All teams</option>${teams.map(team=>`<option value="${esc(team)}" ${st.weeklyProjTeam===team?"selected":""}>${esc(teamDisplayName(team))} (${esc(team)})</option>`).join("")}</select>
    </div>
  </div>`;

  html+=`<div class="stat-grid">
    <div class="stat-box"><div class="val">${filtered.length}</div><div class="lbl">Players in view</div></div>
    <div class="stat-box"><div class="val">${activePicks.length}</div><div class="lbl">With model pick</div></div>
    <div class="stat-box"><div class="val">${withMarkets.length}</div><div class="lbl">With prop market</div></div>
    <div class="stat-box"><div class="val">${topProjection?topProjection.projection.toFixed(1):"—"}</div><div class="lbl">${topProjection?`${topProjection.name} top baseline`:"Top baseline"}</div></div>
  </div>`;

  if(!filtered.length){
    html+=`<div class="empty" style="padding:40px">No players match this contest and team filter.</div>`;
    html+=`<div style="padding:0 16px 20px;color:var(--ink-quiet);font-size:var(--t-xs)">This board is the Week 1 bridge between the draft freeze and the fuller weekly product layer. It is optimized for contest selection, role/context reads, and quick player-level triage ahead of props.</div>`;
    return html;
  }

  html+=`<div class="cards-grid draft-board">`;
  filtered.forEach((row,index)=>{
    const pick=row.pick;
    const pickLean=pick?normalizeLeanText(rowField(pick,"lean")):"";
    const pickConf=pick?normalizeConfidence(rowField(pick,"confidence")):"";
    const marketLine=row.marketMetric&&row.marketLine!==""?`${nflMetricLabel(row.marketMetric)} ${esc(String(row.marketLine))}`:"No prop posted yet";
    const marketSummary=row.propsCount?`${row.propsCount} market${row.propsCount===1?"":"s"} · ${marketLine}`:marketLine;
    const tags=[
      row.returning?`<span class="draft-tag" style="background:var(--warn-soft);color:var(--warn)">${icon('warn')}RETURNING</span>`:"",
      row.limited?`<span class="draft-tag" style="background:var(--ink-quiet);color:var(--ink-1)">${icon('warn')}LIMITED SAMPLE</span>`:"",
      pick?`<span class="draft-tag" style="background:${pickConf==="SMASH"?"var(--smash-soft)":pickConf==="STRONG"?"color-mix(in srgb, var(--strong) 13%, transparent)":"var(--surface-2)"};color:${pickConf==="SMASH"?"var(--smash)":pickConf==="STRONG"?"var(--strong)":"var(--ink-1)"}">${esc(pickConf)} ${esc(nflMetricLabel(rowField(pick,"prop_type")))} ${esc(pickLean)} ${esc(rowField(pick,"line"))}</span>`:"",
      row.started?`<span class="draft-tag" style="background:var(--surface-2);color:var(--ink-muted)">${icon('lock')}STARTED</span>`:""
    ].filter(Boolean).join("");
    html+=`<div class="draft-card${pickConf==="SMASH"?" smash":""}${row.started?" locked-card":""}">
      <div class="draft-rank">${index+1}</div>
      <div class="draft-main">
        <div class="draft-name">${playerLink(row.name)}${lockBadge(row.name,row.isQb)}<span class="draft-pos draft-pos-${esc(row.pos.toLowerCase())}">${esc(row.pos)}</span></div>
        <div class="draft-meta">${esc(row.team)} vs ${esc(row.opp)}${row.startText?` · ${esc(row.startText)}`:""}</div>
        <div class="draft-meta">${row.usage?esc(row.usage):"Usage context unavailable from the latest row."}</div>
        <div class="draft-meta">${marketSummary}</div>
        ${pick?`<div class="pick-why" style="margin-top:6px"><strong>Model:</strong> ${esc(rowField(pick,"rationale","reasoning")||"Current playable pick for this player.")}</div>`:""}
        ${tags?`<div class="draft-tags">${tags}</div>`:""}
      </div>
      <div class="draft-fp">
        <div class="draft-fp-val">${row.projection.toFixed(1)}</div>
        <div class="draft-fp-lbl">Weekly base</div>
      </div>
    </div>`;
  });
  html+=`</div>`;
  html+=`<div style="padding:0 16px 20px;color:var(--ink-quiet);font-size:var(--t-xs)">This board is the Week 1 bridge between the draft freeze and the fuller weekly product layer. It is optimized for contest selection, role/context reads, and quick player-level triage ahead of props.</div>`;
  return html;
}

function renderBetsBoardView(){
  return renderTonightShortlist();
}
function renderHistoricalBetsBoardLegacy(convergenceHTML){
  let html="";
      const allBets=getMarketEdges();
      const posEV=allBets.filter(b=>b.edge>=0.05);
      const elite=posEV.filter(b=>b.edge>=0.15);
      const strong=posEV.filter(b=>b.edge>=0.08&&b.edge<0.15);
      if(!allBets.length){html=convergenceHTML+`<div class="empty" style="padding:40px">No props available for +EV analysis. Run the engine with DK props first.</div>`}
      else if(!posEV.length){html=convergenceHTML+`<div class="props-pass"><div class="props-pass-title">No actionable market edges this week</div><div class="props-pass-copy">No eligible side clears both the +5% edge floor and the ${MARKET_EDGE_MIN_ODDS} price floor. Passing is better than promoting a heavily juiced near-certainty.</div></div>`}
      else{
        html=convergenceHTML+`<div class="bet-summary"><div class="bs-card"><div class="bs-val">${posEV.length}</div><div class="bs-lbl">+EV PROPS</div></div><div class="bs-card"><div class="bs-val" style="color:var(--under)">${elite.length}</div><div class="bs-lbl">ELITE (15%+)</div></div><div class="bs-card"><div class="bs-val" style="color:var(--accent)">${strong.length}</div><div class="bs-lbl">STRONG (8%+)</div></div><div class="bs-card"><div class="bs-val" style="color:var(--ink-muted)">${allBets.length}</div><div class="bs-lbl">ANALYZED</div></div></div>`;
        html+=`<div style="padding:0 16px 4px;color:var(--ink-muted);font-size:var(--t-xs)">Edge = Your hit rate − DK implied probability. Higher = more value. Min 3 games of data.</div>`;
        html+=`<div class="cards-grid">`;
        html+=posEV.slice(0,40).map((b,i)=>{
          const edgePct=(b.edge*100).toFixed(1);
          const hrPct=(b.hitRate*100).toFixed(0);
          const ipPct=(b.impliedProb*100).toFixed(0);
          const cls=b.edge>=0.15?"elite":b.edge>=0.08?"strong":"mid";
          const leanCls=b.lean==="OVER"?"prop-over":"prop-under";
          const badges=riskBadges(b.name,b.isP,{showLimited:false});
          const locked=getLockInfo(b.name,b.isP).started;
          return`<div class="bet-card ${cls}${locked?" locked-card":""}" style="cursor:pointer" onclick="streakToDash('${esc(b.name)}')">
            <div class="bet-left">
              <div class="bet-name">${b.isP?icon('ball'):""}${playerLink(b.name,b.metric,b.dkLine)}${badges}${lockBadge(b.name,b.isP)}</div>
              <div class="bet-meta">${esc(b.team)} vs ${esc(b.opp||"TBD")} · ${b.hits}/${b.total} games</div>
              <div class="bet-prop">
                <span class="prop-metric" style="font-size:var(--t-xs)">${esc(propTypeLabel(b.metric))}</span>
                <span class="${leanCls}" style="font-weight:700;font-size:var(--t-sm)">${b.lean} ${b.dkLine}</span>
                <span style="color:var(--accent-soft);font-size:var(--t-xs)">${fmtOdds(b.odds)}</span>
                <span class="ev-badge ev-pos ev-big ${b.returning||locked?"muted-risk":""}">+${edgePct}% EV</span>
              </div>
              ${renderBestBookLine(b.prop,b.lean)}
              <div class="bet-bar ${b.returning||locked?"muted-risk":""}"><div class="bet-bar-fill" style="width:${hrPct}%;background:${b.edge>=0.15?"var(--under)":b.edge>=0.08?"var(--over)":"var(--warn)"}"></div></div>
              <div style="display:flex;justify-content:space-between;margin-top:3px;font-size:var(--t-xs);color:var(--ink-muted)"><span>You: ${hrPct}%</span><span>DK: ${ipPct}%</span></div>
            </div>
            <div class="bet-right">
              <div class="bet-edge pos ${b.returning||locked?"muted-risk":""}">+${edgePct}%</div>
              <div class="bet-sub">${locked?"started":b.returning?"reduced":"edge"}</div>
            </div>
          </div>`;
        }).join("");
        html+=`</div>`;
      }
  return html;
}

function renderSlipsBoardView(convergenceHTML){
  let html="";
      const result=getSmartSlips();
      const {legs}=result;
      if(!legs.length){html=convergenceHTML+`<div class="empty" style="padding:40px">No +EV props available to build slips. Run the engine with DK props first.</div>`}
      else{
        const slips=st.slipLegs==="3"?result.slips3:st.slipLegs==="4"?result.slips4:result.slips5;
        const payouts={"3":"6x","4":"10x","5":"20x"};
        const topLeg=legs[0];
        const aiCount=legs.filter(l=>l.hasAI).length;
        const conflictCount=legs.filter(l=>l.hasAIConflict).length;
        const streakCount=legs.filter(l=>l.hasStreak).length;
  
        html=convergenceHTML+`<div class="bet-summary"><div class="bs-card"><div class="bs-val">${legs.length}</div><div class="bs-lbl">ELIGIBLE LEGS</div></div><div class="bs-card"><div class="bs-val" style="color:var(--accent)">${aiCount}</div><div class="bs-lbl">AI-BACKED</div></div><div class="bs-card"><div class="bs-val" style="color:#ffaa00">${streakCount}</div><div class="bs-lbl">ON STREAKS</div></div><div class="bs-card"><div class="bs-val" style="color:#fca5a5">${conflictCount}</div><div class="bs-lbl">AI CONFLICTS</div></div><div class="bs-card"><div class="bs-val" style="color:var(--accent-soft)">${payouts[st.slipLegs]}</div><div class="bs-lbl">PAYOUT</div></div></div>`;
        html+=`<div class="slip-controls"><span style="color:var(--ink-muted);font-size:var(--t-xs)">Legs:</span><div class="pf-btn ${st.slipLegs==="3"?"active":""}" onclick="setSlipLegs('3')">3-Leg (6x)</div><div class="pf-btn ${st.slipLegs==="4"?"active":""}" onclick="setSlipLegs('4')">4-Leg (10x)</div><div class="pf-btn ${st.slipLegs==="5"?"active":""}" onclick="setSlipLegs('5')">5-Leg (20x)</div></div>`;
        html+=`<div style="padding:0 16px 4px;color:var(--ink-muted);font-size:var(--t-xs)">Conviction = EV edge + AI confidence + streak heat + hit rate. Unique players, max 2 per team. AI disagreements show inline on the leg.</div>`;
  
        if(!slips.length){html+=`<div class="empty">Not enough eligible legs for ${st.slipLegs}-leg slips. Try fewer legs.</div>`}
        else{
          html+=slips.map((slip,si)=>{
            const isBest=si===0;
            const isAgg=parseInt(st.slipLegs)>=5;
            const avgEdgePct=(slip.avgEdge*100).toFixed(1);
            const avgHRPct=(slip.avgHitRate*100).toFixed(0);
            const allSignals=slip.legs.reduce((a,l)=>a.concat(l.signals),[]);
            const uniqueSignals=[...new Set(allSignals)].slice(0,4);
  
            return`<div class="slip-card ${isBest?"best":""}${isAgg?" aggressive":""}">
              <div class="slip-header">
                <span class="slip-rank">${isBest?"⭐ BEST":"#"+(si+1)} · ${st.slipLegs}-LEG</span>
                <span class="slip-score">${slip.score.toFixed(1)} pts</span>
              </div>
              <div class="slip-legs">${slip.legs.map(l=>{
                const leanCls=l.lean==="OVER"?"over":"under";
                const locked=getLockInfo(l.name,l.isP).started;
                return`<div class="slip-leg${locked?" locked-card":""}">
                  <span class="slip-leg-team">${esc(l.team)}</span>
                  <div style="flex:1;min-width:0">
                    <span class="slip-leg-name" style="cursor:pointer;text-decoration:underline dotted color-mix(in srgb, var(--accent) 53%, transparent)" onclick="event.stopPropagation();streakToDash('${esc(l.name)}','${l.metric}','${l.dkLine}')">${l.isP?icon('ball'):""}${playerLink(l.name,l.metric,l.dkLine)}</span>${lockBadge(l.name,l.isP)}
                    ${l.aiDisagreementText?`<div style="font-size:var(--t-xs);color:${l.aiConflictLevel==="strong"?"#fca5a5":"#fde68a"};margin-top:2px">${esc(l.aiDisagreementText)}</div>`:""}
                  </div>
                  <div class="slip-leg-prop">
                    <span class="slip-leg-metric">${esc(propTypeLabel(l.metric))}</span>
                    <span class="slip-leg-lean ${leanCls}">${l.lean} ${l.dkLine}</span>
                    <span class="slip-leg-edge">+${(l.edge*100).toFixed(0)}%</span>
                  </div>
                </div>`;
              }).join("")}</div>
              ${(uniqueSignals.length||slip.slipTags?.length)?`<div class="slip-tags">${[...new Set([...(slip.slipTags||[]),...uniqueSignals])].map(s=>`<span class="slip-tag" style="background:var(--surface-2);color:var(--accent-soft);border:1px solid var(--border-1)">${s}</span>`).join("")}</div>`:""}
              ${renderCrossBookWarning(slip.legs)}<div class="slip-meta"><span>Avg edge: +${avgEdgePct}%</span><span>Avg hit: ${avgHRPct}%</span><span>${slip.teams.length} teams</span></div>
            </div>`;
          }).join("");
        }
      }
  return html;
}

function renderPropExplorerView(){
  let html="";
      const allM=[...new Set(st.props.map(p=>p.METRIC).filter(Boolean))].sort();
      const allTeams=[...new Set([
        ...[...st.tonight,...st.pTonight].map(p=>String(p.team_abbr||"").toUpperCase()),
        ...(st.gameMarkets||[]).flatMap(row=>[
          String(rowField(row,"TEAM")||"").toUpperCase(),
          String(rowField(row,"HOME_TEAM")||"").toUpperCase(),
          String(rowField(row,"AWAY_TEAM")||"").toUpperCase()
        ])
      ].filter(Boolean))].sort((a,b)=>teamDisplayName(a).localeCompare(teamDisplayName(b)));
      const query=normalizePlayerName(st.propsSearch);
      const minHit=parseFloat(st.propsMinHit)/100;
      const minEdge=parseFloat(st.propsMinEdge)/100;
      const rankedProps=getRankedPropsBoard();
      let filtered=rankedProps.filter(row=>{
        const p=row.prop;
        if(st.propsMetric!=="ALL"&&p.METRIC!==st.propsMetric)return false;
        if(st.propsTeam!=="ALL"&&row.team!==st.propsTeam)return false;
        if(query&&!normalizePlayerName(`${p.PLAYER_NAME} ${row.team} ${row.teamName}`).includes(query))return false;
        if(minHit>0&&(row.hitRate===null||row.hitRate<minHit))return false;
        if(minEdge>-1&&(row.edge===null||row.edge<minEdge))return false;
        return true;
      });
      const sortValue=(row,key)=>key==="HIT"?(row.hitRate??-Infinity):key==="EDGE"?(row.edge??-Infinity):key==="PLAYER"?0:(row.score??-Infinity);
      filtered.sort((a,b)=>st.propsSort==="PLAYER"?(a.prop.PLAYER_NAME||"").localeCompare(b.prop.PLAYER_NAME||""):sortValue(b,st.propsSort)-sortValue(a,st.propsSort)||(b.hitRate??-Infinity)-(a.hitRate??-Infinity)||(a.prop.PLAYER_NAME||"").localeCompare(b.prop.PLAYER_NAME||""));
      const sorted=filtered.slice(0,200);
      const playerCount=new Set(filtered.map(row=>normalizePlayerName(row.prop.PLAYER_NAME))).size;
      const teamBoardHTML=renderPropsTeamBoard(st.propsTeam,rankedProps);
      html=`<div style="padding:14px 16px 0"><div class="analysis-eyebrow">Player prop research</div><div style="font-family:'Barlow Condensed',system-ui,sans-serif;font-size:var(--t-xl);font-weight:800;color:var(--ink-0)">Market Explorer</div><div style="color:var(--ink-muted);font-size:var(--t-xs);margin-top:2px">Use this page for player props once books open them. Team-side spreads, moneylines, and totals now live in their own Game Markets tab.</div></div><div class="props-toolbar">
        <div class="props-control props-control-search"><label for="propsSearchInput">Player or team</label><input type="text" id="propsSearchInput" placeholder="Search Mahomes, KC, Chiefs..." value="${esc(st.propsSearch)}"/></div>
        <div class="props-control"><label for="propsTeamSelect">Team</label><select id="propsTeamSelect"><option value="ALL">All teams</option>${allTeams.map(team=>`<option value="${esc(team)}" ${st.propsTeam===team?"selected":""}>${esc(teamDisplayName(team))} (${esc(team)})</option>`).join("")}</select></div>
        <div class="props-control"><label for="propsSortSelect">Rank by</label><select id="propsSortSelect"><option value="EDGE" ${st.propsSort==="EDGE"?"selected":""}>Edge %</option><option value="HIT" ${st.propsSort==="HIT"?"selected":""}>Hit %</option><option value="SCORE" ${st.propsSort==="SCORE"?"selected":""}>Research score</option><option value="PLAYER" ${st.propsSort==="PLAYER"?"selected":""}>Player name</option></select></div>
        <div class="props-control"><label for="propsMinHitSelect">Minimum Hit%</label><select id="propsMinHitSelect">${[[0,"Any"],[50,"50%+"],[60,"60%+"],[70,"70%+"]].map(([v,l])=>`<option value="${v}" ${String(st.propsMinHit)===String(v)?"selected":""}>${l}</option>`).join("")}</select></div>
        <div class="props-control"><label for="propsMinEdgeSelect">Minimum Edge%</label><select id="propsMinEdgeSelect">${[[-100,"Any"],[0,"Positive"],[5,"+5%"],[10,"+10%"],[15,"+15%"]].map(([v,l])=>`<option value="${v}" ${String(st.propsMinEdge)===String(v)?"selected":""}>${l}</option>`).join("")}</select></div>
      </div>
      ${teamBoardHTML}
      <div class="props-filter"><div class="pf-btn ${st.propsMetric==="ALL"?"active":""}" onclick="setPropsMetric('ALL')">All</div>${allM.map(m=>`<div class="pf-btn ${st.propsMetric===m?"active":""}" onclick="setPropsMetric('${m}')">${esc(propTypeLabel(m))}</div>`).join("")}</div>
      <div style="padding:0 16px;color:var(--ink-muted);font-size:var(--t-xs);margin-bottom:4px">${filtered.length} props across ${playerCount} players${filtered.length>200?" · showing top 200":""} · ranked by ${st.propsSort==="SCORE"?"research score":st.propsSort==="HIT"?"Hit%":st.propsSort==="EDGE"?"Edge%, then Hit%":"player"}</div>
      ${sorted.length?`<div class="props-tbl-wrap"><table><thead><tr><th>#</th><th>Player</th><th>Team</th><th>Prop</th><th>Best Side</th><th>Over</th><th>Under</th><th>Hit%</th><th>Edge</th><th>Research Score</th></tr></thead><tbody>${sorted.map((row,i)=>{
        const p=row.prop;
        const flags=getSampleFlags(p.PLAYER_NAME,row.isP);
        const locked=getLockInfo(p.PLAYER_NAME,row.isP).started;
        const hrPct=row.hitRate!==null?`${(row.hitRate*100).toFixed(0)}%`:"—";
        const edgeStr=row.edge!==null?`<span class="ev-badge ${row.edge>0.08?"ev-pos":row.edge>0?"ev-neutral":"ev-neg"}">${row.edge>0?"+":""}${(row.edge*100).toFixed(0)}%</span>`:"—";
        const matchupDisplay=Math.abs(row.components.matchup)<0.5?0:row.components.matchup;
        const breakdown=`Hit ${row.components.hit.toFixed(1)} · Edge ${row.components.edge.toFixed(1)} · Form ${row.components.form.toFixed(0)} · Matchup ${matchupDisplay.toFixed(0)}`;
        const weak=row.edge===null||row.edge<0.05;
        return`<tr class="${flags.returning?"props-returning":""}${locked?" props-locked":""}${weak?" props-weak":""}" style="cursor:pointer" onclick="streakToDash('${esc(p.PLAYER_NAME)}','${propToLogCol(p.METRIC)}','${p.DK_LINE}')"><td style="color:var(--ink-muted);font-weight:700">${i+1}</td><td style="text-align:left;font-weight:600">${playerLink(p.PLAYER_NAME,propToLogCol(p.METRIC),p.DK_LINE)}${flags.returning?` <span class="risk-badge risk-returning">⚠️</span>`:flags.limited?` <span class="risk-badge risk-limited">⚠️</span>`:""}${locked?` <span class="locked-badge">🔒</span>`:""}</td><td title="${esc(row.teamName)}"><strong>${esc(row.team||"—")}</strong>${row.opp?` <span style="color:var(--ink-muted)">vs ${esc(row.opp)}</span>`:""}</td><td><span style="color:var(--accent);font-weight:600">${esc(propTypeLabel(p.METRIC))}</span><div style="color:var(--ink-muted);font-size:9px">line ${esc(p.DK_LINE)}</div></td><td>${row.side?`<span class="props-side ${row.side.toLowerCase()}">${row.side} ${fmtOdds(row.odds)}</span>`:"—"}</td><td class="${parseInt(p.OVER_ODDS)<=-130?"odds-over":parseInt(p.OVER_ODDS)>=130?"odds-under":"odds-even"}">${fmtOdds(p.OVER_ODDS)}</td><td class="${parseInt(p.UNDER_ODDS)<=-130?"odds-over":parseInt(p.UNDER_ODDS)>=130?"odds-under":"odds-even"}">${fmtOdds(p.UNDER_ODDS)}</td><td style="font-weight:700">${hrPct}</td><td>${edgeStr}</td><td title="${esc(breakdown)}"><span class="props-score">${row.score.toFixed(1)}</span><div class="props-score-detail">H ${row.components.hit.toFixed(1)} · E ${row.components.edge.toFixed(1)} · F ${row.components.form.toFixed(0)} · M ${matchupDisplay.toFixed(0)}</div></td></tr>${renderPropBestBookTableRow(p,10,{collapsed:true})}`}).join("")}</tbody></table></div>`:`<div class="props-pass"><div class="props-pass-title">No player props clear these filters</div><div class="props-pass-copy">${hasLiveSportsbookGameMarkets(st.gameMarkets)?"Team-side markets above are still live, which is normal in preseason before player props fully open.":"That is a valid result, not a broken board. Lower the minimum edge or change the team/market filter to explore the wider slate."}</div></div>`}`;
  return html;
}

function renderGameMarketsOnlyView(){
  return `<div style="padding:14px 16px 0"><div class="analysis-eyebrow">Team research</div><div style="font-family:'Barlow Condensed',system-ui,sans-serif;font-size:var(--t-xl);font-weight:800;color:var(--ink-0)">Matchups &amp; Prices</div><div style="color:var(--ink-muted);font-size:var(--t-xs);margin-top:2px">Compare run/pass matchups and the best captured price at each exact line. No validated team selections yet.</div></div>${renderGameMarketsBoard(st.propsTeam,st.gameMarkets,{showHeader:false})}`;
}

// ============================================================================
// BEST BALL DRAFT BOARD
// ============================================================================
// Model projection and consensus are shown SIDE BY SIDE with the gap explicit,
// never collapsed into one ranking. The model is unvalidated (no backtest), so
// a disagreement is a prompt to look closer, not a signal to trust. Collapsing
// them would hide exactly the information needed to judge that.

// Underdog rosters are 18 deep with a 1 QB / 2 RB / 3 WR / 1 TE / 1 FLEX
// lineup, so these are build targets for an 18-man draft, not lineup slots.
const BB_ROSTER_TARGETS={QB:2,RB:5,WR:9,TE:2};
const BB_ROSTER_SIZE=18;
const BB_DRAFTABLE_ECR=BB_ROSTER_SIZE*12;  // 216 total picks in a 12-team draft
function bbIsDraftable(r){
  return (r.ecr&&r.ecr<=BB_DRAFTABLE_ECR)||(r.modelRank&&r.modelRank<=BB_DRAFTABLE_ECR);
}

function bbSourceScoring(){
  const raw=String(rowField((st.projections||[])[0]||{},"scoring_format")||"").toLowerCase();
  return raw==="ppr"?"full":"half";
}

function bbProjectedPoints(row,scoring=st.bbScoring){
  const base=toNum(row.projPpr);
  const rec=toNum(row.projReceptions);
  const source=bbSourceScoring();
  if(source===scoring)return base;
  if(source==="half"&&scoring==="full")return base+(0.5*rec);
  if(source==="full"&&scoring==="half")return base-(0.5*rec);
  return base;
}

// Mirrors projections.py REPLACEMENT_RANKS (last starter in a live 1QB/2RB/
// 3WR/1TE/1FLEX lineup) so the VORP shown here is the same quantity that was
// backtested, rather than a roster-depth cutoff (BB_ROSTER_TARGETS*12 is a
// different, legitimately separate concept used only for scarcity/roster-
// construction advice elsewhere on this board).
const BB_VALUE_REPLACEMENT_RANKS={QB:12,RB:29,WR:42,TE:13};

function bbWithDisplayStats(rows,scoring=st.bbScoring){
  const enriched=(rows||[]).map(r=>({...r,displayProj:bbProjectedPoints(r,scoring)}));
  const replacementByPos={};
  Object.entries(BB_VALUE_REPLACEMENT_RANKS).forEach(([pos,startersNeeded])=>{
    const pool=enriched
      .filter(r=>r.pos===pos&&Number.isFinite(r.displayProj))
      .sort((a,b)=>(b.displayProj||0)-(a.displayProj||0));
    const replacement=pool[startersNeeded-1]?.displayProj ?? pool[pool.length-1]?.displayProj ?? 0;
    replacementByPos[pos]=replacement;
  });
  return enriched.map(r=>({
    ...r,
    displayVorp:Math.max(0,(r.displayProj||0)-(replacementByPos[r.pos]||0)),
    replacementProj:replacementByPos[r.pos]||0
  }));
}

function bbScarcityRows(rows){
  const basePool=(rows||[]).filter(r=>r&&r.pos&&Number.isFinite(r.displayProj||r.projPpr));
  return Object.entries(BB_ROSTER_TARGETS).map(([pos,targetPerRoster])=>{
    const startersNeeded=targetPerRoster*12;
    const sorted=basePool
      .filter(r=>r.pos===pos)
      .sort((a,b)=>((b.displayProj||b.projPpr||0)-(a.displayProj||a.projPpr||0)));
    const cutoff=sorted[startersNeeded-1]||null;
    const nextUp=sorted[startersNeeded]||null;
    const cutoffProj=cutoff?(cutoff.displayProj??cutoff.projPpr):0;
    const nextProj=nextUp?(nextUp.displayProj??nextUp.projPpr):0;
    const cliff=cutoff&&nextUp?(cutoffProj-nextProj):0;
    return {
      pos,
      startersNeeded,
      available:sorted.length,
      cutoff,
      nextUp,
      cliff
    };
  });
}

function bbRows(){
  return (st.projections||[]).map(r=>({
    id:String(rowField(r,"player_id")||rowField(r,"player_display_name")||""),
    name:cleanName(rowField(r,"player_display_name","player_name")),
    pos:String(rowField(r,"position","pos")||"").toUpperCase(),
    team:rowField(r,"team_now","team_abbr")||"",
    bye:rowField(r,"bye"),
    ecr:toNum(rowField(r,"ecr")),
    ecrSd:toNum(rowField(r,"ecr_sd")),
    ecrBest:toNum(rowField(r,"ecr_best")),
    ecrWorst:toNum(rowField(r,"ecr_worst")),
    ecrAdp:toNum(rowField(r,"ecr_adp")),
    consensusSource:String(rowField(r,"consensus_source")||"nflverse FantasyPros best-ball snapshot"),
    consensusFormat:String(rowField(r,"consensus_format")||"best ball"),
    consensusUpdated:String(rowField(r,"consensus_updated")||""),
    projPpr:toNum(rowField(r,"proj_ppr")),
    projReceptions:toNum(rowField(r,"proj_receptions")),
    projGames:toNum(rowField(r,"proj_games")),
    vorp:toNum(rowField(r,"vorp")),
    modelRank:toNum(rowField(r,"model_rank")),
    posRank:toNum(rowField(r,"model_pos_rank")),
    delta:toNum(rowField(r,"ecr_vs_model")),
    confidence:String(rowField(r,"confidence")||""),
    source:String(rowField(r,"proj_source")||"")
  })).filter(r=>r.name&&r.pos);
}

function bbConsensusWindow(row){
  const center=Math.max(1,Math.round(toNum(row?.ecr)||toNum(row?.modelRank)||999));
  const best=toNum(row?.ecrBest)||center;
  const worst=toNum(row?.ecrWorst)||center;
  const spread=Math.max(
    toNum(row?.ecrSd),
    Math.abs(center-best),
    Math.abs(worst-center),
    6
  );
  const start=Math.max(1,Math.round(toNum(row?.ecrBest||center-spread)));
  const end=Math.max(start,Math.round(toNum(row?.ecrWorst||center+spread)));
  return {center,start,end};
}

function bbToggleDrafted(id){
  if(st.bbDrafted.has(id))st.bbDrafted.delete(id);
  else{
    st.bbDrafted.add(id);
    if(st.bbTaken.has(id)){
      st.bbTaken.delete(id);
      saveBestBallTaken();
    }
    if(st.bbQueue.has(id)){
      st.bbQueue.delete(id);
      saveBestBallQueue();
    }
  }
  saveBestBallDrafted();render();
}
function bbToggleTaken(id){
  if(st.bbTaken.has(id))st.bbTaken.delete(id);
  else{
    st.bbTaken.add(id);
    if(st.bbDrafted.has(id)){
      st.bbDrafted.delete(id);
      saveBestBallDrafted();
    }
    if(st.bbQueue.has(id)){
      st.bbQueue.delete(id);
      saveBestBallQueue();
    }
  }
  saveBestBallTaken();render();
}
function bbResetDraft(){
  st.bbDrafted=new Set();
  st.bbTaken=new Set();
  st.bbQueue=new Set();
  saveBestBallDrafted();
  saveBestBallTaken();
  saveBestBallQueue();
  render();
}
function bbToggleQueue(id){
  if(st.bbQueue.has(id))st.bbQueue.delete(id);
  else if(!st.bbDrafted.has(id)&&!st.bbTaken.has(id))st.bbQueue.add(id);
  saveBestBallQueue();render();
}
function bbClearQueue(){st.bbQueue=new Set();saveBestBallQueue();render()}
function bbSetPos(p){st.bbPos=p;render()}
function bbSetSort(k){st.bbSort=k;render()}
function bbToggleHide(){st.bbHideDrafted=!st.bbHideDrafted;render()}
function bbSetSearch(v){st.bbSearch=String(v||"");render()}
function bbSetTeam(v){st.bbTeam=String(v||"ALL");render()}
function bbToggleDraftable(){st.bbDraftableOnly=!st.bbDraftableOnly;render()}
function bbSetScoring(v){st.bbScoring=v==="full"?"full":"half";render()}

function bbRosterPressure(rows){
  const mine=(rows||[]).filter(r=>st.bbDrafted.has(r.id));
  const byeCounts={};
  const teamCounts={};
  mine.forEach(r=>{
    if(r.bye)byeCounts[r.bye]=(byeCounts[r.bye]||0)+1;
    if(r.team)teamCounts[r.team]=(teamCounts[r.team]||0)+1;
  });
  const byeStacks=Object.entries(byeCounts)
    .sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0])))
    .map(([week,count])=>({week,count,warning:count>=3}));
  const teamStacks=Object.entries(teamCounts)
    .sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))
    .map(([team,count])=>({team,count,warning:count>=3}));
  const qbStacks=mine.filter(r=>r.pos==="QB").map(qb=>{
    const mates=mine.filter(r=>r.id!==qb.id&&r.team===qb.team&&["WR","TE","RB"].includes(r.pos));
    return {qb:qb.name,team:qb.team,count:mates.length,mates:mates.map(r=>r.name),warning:mates.length===0};
  });
  return {mine,byeStacks,teamStacks,qbStacks};
}

function bbNextTargets(rows){
  const all=rows||[];
  const mine=all.filter(r=>st.bbDrafted.has(r.id));
  const available=all.filter(r=>!st.bbDrafted.has(r.id)&&!st.bbTaken.has(r.id));
  const draftableAvailable=available.filter(bbIsDraftable);
  const counts={};
  mine.forEach(r=>{counts[r.pos]=(counts[r.pos]||0)+1});
  const scarcityByPos=Object.fromEntries(bbScarcityRows(all).map(item=>[item.pos,item]));
  const posPriority=Object.entries(BB_ROSTER_TARGETS)
    .map(([pos,target])=>({
      pos,
      have:counts[pos]||0,
      need:Math.max(0,target-(counts[pos]||0)),
      cliff:toNum(scarcityByPos[pos]?.cliff)
    }))
    .sort((a,b)=>b.need-a.need||b.cliff-a.cliff||a.pos.localeCompare(b.pos));

  const picks=[];
  const seen=new Set();
  posPriority.forEach(item=>{
    if(item.need<=0)return;
    draftableAvailable
      .filter(r=>r.pos===item.pos)
      .sort((a,b)=>(b.displayVorp||0)-(a.displayVorp||0))
      .slice(0,2)
      .forEach(r=>{
        if(seen.has(r.id))return;
        seen.add(r.id);
        picks.push({...r,needPos:item.pos,needCount:item.need,needCliff:item.cliff});
      });
  });
  return picks.slice(0,6);
}

function bbRoundContext(rows){
  const all=rows||[];
  const mine=all.filter(r=>st.bbDrafted.has(r.id));
  const taken=all.filter(r=>st.bbTaken.has(r.id));
  const available=all.filter(r=>!st.bbDrafted.has(r.id)&&!st.bbTaken.has(r.id));
  const draftable=available.filter(bbIsDraftable);
  const scarcityByPos=Object.fromEntries(bbScarcityRows(all).map(item=>[item.pos,item]));
  const needByPos={};
  mine.forEach(r=>{needByPos[r.pos]=(needByPos[r.pos]||0)+1});
  Object.entries(BB_ROSTER_TARGETS).forEach(([pos,target])=>{
    needByPos[pos]=Math.max(0,target-(needByPos[pos]||0));
  });

  const ROOM_SIZE=12;
  const currentOverall=mine.length+taken.length+1;
  const currentRound=Math.max(1,Math.ceil(currentOverall/ROOM_SIZE));
  const nextRoomTurn=currentOverall+ROOM_SIZE;
  const laterRoomTurn=currentOverall+(ROOM_SIZE*2);

  function positionalBonus(row){
    const need=needByPos[row.pos]||0;
    const cliff=toNum(scarcityByPos[row.pos]?.cliff);
    return (need*10)+(cliff*2);
  }

  function valueScore(row){
    return (toNum(row.displayVorp)*3)+(toNum(row.delta)*0.8)+positionalBonus(row);
  }

  function withTiming(row){
    const timing=bbConsensusWindow(row);
    return {...row,timing};
  }

  function urgencyScore(row){
    const centerGap=row.timing.center-currentOverall;
    const nextTurnGap=row.timing.start-nextRoomTurn;
    const immediatePressure=centerGap<=0?26:Math.max(0,16-centerGap);
    const turnPressure=nextTurnGap<=0?22:Math.max(0,12-nextTurnGap);
    return valueScore(row)+immediatePressure+turnPressure;
  }

  function waitScore(row){
    const cushion=row.timing.start-nextRoomTurn;
    return valueScore(row)+(Math.max(0,cushion)*0.6);
  }

  const timedDraftable=draftable.map(withTiming);

  const bestOverall=[...timedDraftable].sort((a,b)=>
    valueScore(b)-valueScore(a)||
    a.timing.center-b.timing.center
  )[0]||null;

  const takeNowPool=timedDraftable.filter(r=>r.timing.start<=nextRoomTurn+2);
  const takeNow=(takeNowPool.length?takeNowPool:timedDraftable)
    .sort((a,b)=>urgencyScore(b)-urgencyScore(a)||valueScore(b)-valueScore(a)||a.timing.center-b.timing.center)[0]||bestOverall;

  const waitPool=timedDraftable.filter(r=>r.timing.start>=nextRoomTurn+3&&r.timing.center<=laterRoomTurn+18);
  const bestWait=(waitPool.length?waitPool:timedDraftable.filter(r=>r.timing.center>nextRoomTurn))
    .sort((a,b)=>waitScore(b)-waitScore(a)||valueScore(b)-valueScore(a)||a.timing.center-b.timing.center)[0]||null;

  return {
    currentOverall,
    currentRound,
    nextRoomTurn,
    laterRoomTurn,
    bestOverall,
    takeNow,
    bestWait
  };
}

function bbTimingState(row,roundContext){
  if(!row||!roundContext){
    return {label:"Clear board",tone:"open",detail:"No room-pressure read yet"};
  }
  const timing=row.timing||bbConsensusWindow(row);
  const start=Math.max(1,Math.round(toNum(timing.start)));
  const end=Math.max(start,Math.round(toNum(timing.end)));
  if(end<=roundContext.nextRoomTurn){
    return {label:"Take now",tone:"now",detail:`Window ${start}-${end}`};
  }
  if(start<=roundContext.nextRoomTurn){
    return {label:"One-turn risk",tone:"soon",detail:`Window ${start}-${end}`};
  }
  if(start<=roundContext.laterRoomTurn){
    return {label:"Can wait",tone:"wait",detail:`Window ${start}-${end}`};
  }
  return {label:"Later value",tone:"open",detail:`Window ${start}-${end}`};
}

function bbTrustSignal(row){
  if(!row)return {label:"Unknown",tone:"neutral",detail:"No read yet"};
  if(row.source==="ecr_imputed")return {label:"Consensus only",tone:"warn",detail:"No prior-season usage"};
  if(row.confidence==="changed teams")return {label:"Role shift",tone:"watch",detail:"New team context"};
  if(row.confidence==="partial season"||row.confidence==="small sample")return {label:"Thin sample",tone:"watch",detail:"Less stable prior"};
  const delta=Math.abs(toNum(row.delta));
  if(delta>=18)return {label:"Big disagreement",tone:"watch",detail:`${Math.round(delta)} rank gap vs ECR`};
  if(delta>=8)return {label:"Worth pressure test",tone:"neutral",detail:`${Math.round(delta)} rank gap vs ECR`};
  return {label:"Clean read",tone:"good",detail:"Model and market mostly aligned"};
}

function bbStackTargets(rows){
  const all=rows||[];
  const mine=all.filter(r=>st.bbDrafted.has(r.id));
  const available=all.filter(r=>!st.bbDrafted.has(r.id)&&!st.bbTaken.has(r.id)).filter(bbIsDraftable);
  const qbs=mine.filter(r=>r.pos==="QB");
  if(qbs.length){
    return available
      .filter(r=>["WR","TE","RB"].includes(r.pos)&&qbs.some(qb=>qb.team===r.team))
      .sort((a,b)=>(b.displayVorp||0)-(a.displayVorp||0))
      .slice(0,6)
      .map(r=>{
        const qb=qbs.find(item=>item.team===r.team);
        return {...r,stackType:"qb_mate",stackLabel:qb?`${qb.name} stack`:"QB stack"};
      });
  }
  const passCatcherTeams=[...new Set(mine.filter(r=>["WR","TE","RB"].includes(r.pos)).map(r=>r.team).filter(Boolean))];
  if(passCatcherTeams.length){
    return available
      .filter(r=>r.pos==="QB"&&passCatcherTeams.includes(r.team))
      .sort((a,b)=>(b.displayVorp||0)-(a.displayVorp||0))
      .slice(0,6)
      .map(r=>({...r,stackType:"qb_attach",stackLabel:`Attach to ${r.team} pass-catchers`}));
  }
  return [];
}

function renderBestBallRoster(rows,projectionLens=null){
  const mine=rows.filter(r=>st.bbDrafted.has(r.id));
  const queue=rows.filter(r=>st.bbQueue.has(r.id));
  const taken=rows.filter(r=>st.bbTaken.has(r.id));
  const available=rows.filter(r=>!st.bbDrafted.has(r.id)&&!st.bbTaken.has(r.id));
  const draftableAvailable=available.filter(bbIsDraftable);
  const nextTargets=bbNextTargets(rows);
  const stackTargets=bbStackTargets(rows);
  const roundContext=bbRoundContext(rows);
  const byPos={};
  mine.forEach(r=>{byPos[r.pos]=(byPos[r.pos]||0)+1});
  const pressure=bbRosterPressure(rows);
  const stacked=pressure.byeStacks.filter(item=>item.warning).map(item=>`Wk ${esc(item.week)} (${item.count})`);
  const topBye=pressure.byeStacks[0]||null;
  const topTeam=pressure.teamStacks[0]||null;
  const unstackedQBs=pressure.qbStacks.filter(item=>item.warning);
  const bestStackedQB=[...pressure.qbStacks].sort((a,b)=>b.count-a.count)[0]||null;
  const byeAction=topBye
    ? (topBye.warning
      ? `Ease off Week ${esc(topBye.week)} unless the value is obvious.`
      : `Current heaviest cluster is Week ${esc(topBye.week)} with only ${topBye.count}.`)
    : "No bye-week pileups yet.";
  const teamAction=topTeam
    ? (topTeam.warning
      ? `You are leaning hard into ${esc(topTeam.team)}. Diversify unless you're making a deliberate bet.`
      : `${esc(topTeam.team)} is your biggest mini-stack, but it's still under control.`)
    : "No crowding yet.";
  const qbPriority=unstackedQBs[0]||null;
  const qbAction=qbPriority
    ? `Add a ${esc(qbPriority.team)} pass-catcher for ${esc(qbPriority.qb)} next if the room lets you.`
    : (bestStackedQB
      ? `${esc(bestStackedQB.qb)} already has ${bestStackedQB.count} teammate${bestStackedQB.count===1?"":"s"} attached.`
      : "Draft a QB and we'll start tracking teammate pressure.");
  const bestOverall=roundContext.bestOverall;
  const takeNow=roundContext.takeNow;
  const bestWait=roundContext.bestWait;
  const pressureCounts={
    now:draftableAvailable.filter(r=>bbTimingState(r,roundContext).tone==="now").length,
    soon:draftableAvailable.filter(r=>bbTimingState(r,roundContext).tone==="soon").length,
    risk:draftableAvailable.filter(r=>["changed teams","partial season","small sample"].includes(r.confidence)||r.source==="ecr_imputed").length
  };

  function timingTag(row,mode){
    if(!row||!row.timing)return "";
    const start=Math.max(1,Math.round(toNum(row.timing.start)));
    const end=Math.max(start,Math.round(toNum(row.timing.end)));
    if(mode==="overall")return `<span class="bb-note-tag">value</span>`;
    if(mode==="take")return end<=roundContext.nextRoomTurn
      ? `<span class="bb-note-tag bb-note-tag-warn">now</span>`
      : `<span class="bb-note-tag">soon</span>`;
    return start>roundContext.nextRoomTurn
      ? `<span class="bb-note-tag bb-note-tag-calm">wait</span>`
      : `<span class="bb-note-tag">one turn</span>`;
  }

  function renderRoundTarget(label,row,meta,mode){
    if(!row)return `<div class="bb-note-row"><span class="bb-note-name">${label}</span><span class="bb-note-meta">No read yet</span></div>`;
    return `<div class="bb-note-row">
      <span class="bb-note-name">${label} ${timingTag(row,mode)}<br><span class="bb-note-sub">${esc(row.name)} · ${esc(row.team)} · ${esc(row.pos)}</span></span>
      <span class="bb-note-meta">${meta}<br>${Number.isFinite(row.displayProj)?row.displayProj.toFixed(1):"—"} pts</span>
    </div>`;
  }

  function timingSummary(row,mode){
    if(!row||!row.timing)return "";
    const start=Math.max(1,Math.round(toNum(row.timing.start)));
    const end=Math.max(start,Math.round(toNum(row.timing.end)));
    if(mode==="overall")return `Consensus window ${start}-${end}`;
    if(mode==="take")return end<=roundContext.nextRoomTurn
      ? `Gone by your turn ${roundContext.nextRoomTurn} · window ${start}-${end}`
      : `Turn pressure building · window ${start}-${end}`;
    return start>roundContext.nextRoomTurn
      ? `Likely there after turn ${roundContext.nextRoomTurn} · window ${start}-${end}`
      : `Can probably survive one turn · window ${start}-${end}`;
  }

  const summary=`<div class="bb-summary-bar">
    <strong>${mine.length}/${BB_ROSTER_SIZE}</strong> drafted
    <span>QB ${byPos.QB||0}/${BB_ROSTER_TARGETS.QB}</span>
    <span>RB ${byPos.RB||0}/${BB_ROSTER_TARGETS.RB}</span>
    <span>WR ${byPos.WR||0}/${BB_ROSTER_TARGETS.WR}</span>
    <span>TE ${byPos.TE||0}/${BB_ROSTER_TARGETS.TE}</span>
    ${queue.length?`<span>${queue.length} targets</span>`:""}
    ${taken.length?`<span>${taken.length} gone</span>`:""}
  </div>`;

  const lensCard=projectionLens?`<div class="card bb-note-card bb-lens-card">
      <div class="card-title">Projection Lens</div>
      <div class="bb-note-copy">How to read this board before we start clicking names.</div>
      <div class="bb-note-grid">
        <div class="bb-note-metric"><span class="bb-note-k">View</span><span class="bb-note-v">${esc(projectionLens.viewLabel)}</span></div>
        <div class="bb-note-metric"><span class="bb-note-k">Projection source</span><span class="bb-note-v">${esc(projectionLens.sourceLabel)}</span></div>
        <div class="bb-note-metric"><span class="bb-note-k">Context flags</span><span class="bb-note-v">${projectionLens.contextSummary}</span></div>
      </div>
      ${projectionLens.bestModel?`<div class="bb-note-row">
        <span class="bb-note-name">Model favorite<br><span class="bb-note-sub">${esc(projectionLens.bestModel.name)} · ${esc(projectionLens.bestModel.team)} · ${esc(projectionLens.bestModel.pos)}</span></span>
        <span class="bb-note-meta">${projectionLens.bestModel.delta>0?"+":""}${Math.round(projectionLens.bestModel.delta)} Δ<br>${Number.isFinite(projectionLens.bestModel.displayProj)?projectionLens.bestModel.displayProj.toFixed(1):"—"} pts</span>
      </div>`:""}
      ${projectionLens.biggestGap?`<div class="bb-note-row">
        <span class="bb-note-name">Biggest disagreement<br><span class="bb-note-sub">${esc(projectionLens.biggestGap.name)} · ${esc(projectionLens.biggestGap.team)} · ${esc(projectionLens.biggestGap.pos)}</span></span>
        <span class="bb-note-meta">${projectionLens.biggestGap.delta>0?"+":""}${Math.round(projectionLens.biggestGap.delta)} Δ<br>ECR ${projectionLens.biggestGap.ecr?projectionLens.biggestGap.ecr.toFixed(0):"—"}</span>
      </div>`:""}
      ${projectionLens.watchName?`<div class="bb-note-row">
        <span class="bb-note-name">Pressure-test first<br><span class="bb-note-sub">${esc(projectionLens.watchName.name)} · ${esc(projectionLens.watchName.team)} · ${esc(projectionLens.watchName.pos)}</span></span>
        <span class="bb-note-meta">${esc(projectionLens.watchName.source==="ecr_imputed"?"no data":projectionLens.watchName.confidence||"watch")}<br>${projectionLens.watchName.delta>0?"+":""}${Math.round(projectionLens.watchName.delta||0)} Δ</span>
      </div>`:""}
    </div>`:"";

  const queueCard=`<div class="card bb-note-card bb-queue-card">
      <div class="bb-queue-head">
        <div>
          <div class="card-title">Target Queue</div>
          <div class="bb-note-copy">${queue.length?`${queue.length} queued target${queue.length===1?"":"s"} for your next turns.`:"Star names in the board to build a real next-up list."}</div>
        </div>
        ${queue.length?`<button type="button" class="bb-mini-btn" onclick="bbClearQueue()">Clear</button>`:""}
      </div>
      <div class="bb-queue-list">
        ${queue.length?queue.slice(0,5).map(r=>`<div class="bb-queue-chip">
          <span class="bb-queue-chip-name">${esc(r.name)}</span>
          <span class="bb-queue-chip-meta">${esc(r.team)} · ${esc(r.pos)} · bye ${r.bye||"—"}</span>
          <span class="bb-note-action" onclick="bbToggleQueue('${esc(r.id)}')">remove</span>
        </div>`).join(""):`<div class="bb-note-empty">No queued targets yet.</div>`}
      </div>
      <div class="bb-note-grid">
        <div class="bb-note-metric"><span class="bb-note-k">Current mix</span><span class="bb-note-v">${queue.length?[...new Set(queue.map(r=>r.pos))].join(" · "):"No queue yet"}</span></div>
        <div class="bb-note-metric"><span class="bb-note-k">Stack angle</span><span class="bb-note-v">${stackTargets.length?"Stack live":"No QB pair yet"}</span></div>
        <div class="bb-note-metric"><span class="bb-note-k">Board status</span><span class="bb-note-v">${taken.length?`${taken.length} gone / ${draftableAvailable.length} draftable live`:`${draftableAvailable.length} draftable live`}</span></div>
      </div>
    </div>`;
  const roundCard=`<div class="bb-pressure-card bb-round-card">
      <div class="bb-pressure-label">Round context</div>
      <div class="bb-pressure-value">Pick ${roundContext.currentOverall} · Round ${roundContext.currentRound}</div>
      <div class="bb-pressure-copy">Next room turn: pick ${roundContext.nextRoomTurn}. Timing uses the FantasyPros consensus window we already carry, so this is a room-behavior read rather than a paid ADP feed.</div>
      ${renderRoundTarget("Best overall",bestOverall,bestOverall?timingSummary(bestOverall,"overall"):"","overall")}
      ${renderRoundTarget("Take now",takeNow,takeNow?timingSummary(takeNow,"take"):"","take")}
      ${renderRoundTarget("Can wait",bestWait,bestWait?timingSummary(bestWait,"wait"):"","wait")}
      <div class="bb-round-signals"><span>${pressureCounts.now} take now</span><span>${pressureCounts.soon} one-turn risk</span><span>${pressureCounts.risk} context checks</span></div>
    </div>`;

  const onDeckCard=`<div class="card bb-note-card bb-ondeck-card">
      <div class="card-title">On Deck</div>
      <div class="bb-note-copy">${nextTargets.length?"Best available names weighted toward your current roster gaps and the live positional cliff.":"No urgent roster gaps yet. Sort by value and keep drafting the board."}</div>
      ${nextTargets.length?nextTargets.map(r=>`<div class="bb-note-row"><span class="bb-note-name">${esc(r.name)}</span><span class="bb-note-meta">${esc(r.team)} · ${esc(r.pos)} · ${Number.isFinite(r.displayProj)?r.displayProj.toFixed(1):"—"} pts</span></div>`).join(""):`<div class="bb-note-empty">Board looks balanced right now.</div>`}
    </div>`;

  const topContext=`<div class="bb-top-context">
    ${queueCard}
    ${roundCard}
    ${onDeckCard}
  </div>`;

  const rail=`<div class="bb-rail-stack">
    ${lensCard}
    <div class="bb-pressure-grid">
      <div class="bb-pressure-card ${topBye&&topBye.warning?"warn":""}">
        <div class="bb-pressure-label">Bye-week pressure</div>
        <div class="bb-pressure-value">${topBye?`Wk ${esc(topBye.week)} · ${topBye.count}`:"Balanced"}</div>
        <div class="bb-pressure-copy">${pressure.byeStacks.length?pressure.byeStacks.slice(0,3).map(item=>`Wk ${item.week} (${item.count})`).join(" · "):"No bye-week pileups yet."}</div>
        <div class="bb-pressure-copy">${byeAction}</div>
      </div>
      <div class="bb-pressure-card ${topTeam&&topTeam.warning?"warn":""}">
        <div class="bb-pressure-label">Team concentration</div>
        <div class="bb-pressure-value">${topTeam?`${esc(topTeam.team)} · ${topTeam.count}`:"No crowding"}</div>
        <div class="bb-pressure-copy">${pressure.teamStacks.length?pressure.teamStacks.slice(0,3).map(item=>`${item.team} (${item.count})`).join(" · "):"No team bets building yet."}</div>
        <div class="bb-pressure-copy">${teamAction}</div>
      </div>
      <div class="bb-pressure-card ${unstackedQBs.length?"warn":""}">
        <div class="bb-pressure-label">QB stack pressure</div>
        <div class="bb-pressure-value">${bestStackedQB?`${esc(bestStackedQB.qb)} +${bestStackedQB.count}`:"No QB yet"}</div>
        <div class="bb-pressure-copy">${pressure.qbStacks.length?pressure.qbStacks.map(item=>item.count?`${item.qb.split(" ").slice(-1)[0]} +${item.count}`:`${item.qb.split(" ").slice(-1)[0]} unstacked`).join(" · "):"Draft a QB and we’ll track teammate pressure here."}</div>
        <div class="bb-pressure-copy">${qbAction}</div>
      </div>
      <div class="card bb-note-card">
        <div class="card-title">Stack Targets</div>
        <div class="bb-note-copy">${stackTargets.length?"These are the cleanest correlation adds based on what you've already drafted.":"Draft a QB or a few pass-catchers first and the stack board will wake up."}</div>
        ${stackTargets.length?stackTargets.slice(0,4).map(r=>`<div class="bb-note-row"><span class="bb-note-name">${esc(r.name)}</span><span class="bb-note-meta">${esc(r.stackLabel)} · ${esc(r.team)} · ${esc(r.pos)}</span></div>`).join(""):`<div class="bb-note-empty">No active stack path yet.</div>`}
      </div>
    </div>
  </div>`;

  return {summary,topContext,rail};
}

function renderBestBallView(){
  const sourceScoring=bbSourceScoring();
  const scoringLabel=st.bbScoring==="full"?"full PPR":".5 PPR";
  const all=bbWithDisplayStats(bbRows(),st.bbScoring);
  const consensusSource=all[0]?.consensusSource||"nflverse FantasyPros best-ball snapshot";
  const consensusFormat=all[0]?.consensusFormat||"best ball";
  const consensusUpdated=all[0]?.consensusUpdated||"";
  const queue=all.filter(r=>st.bbQueue.has(r.id));
  if(!all.length){
    return `<section><div class="card" style="margin:16px">
      <div class="card-title">No projections yet</div>
      <p style="color:var(--ink-1);line-height:1.5">The engine hasn't written a <code>Projections</code> tab yet.
      Run the NFL Engine workflow, then reload.</p></div></section>`;
  }

  const positions=["ALL","QB","RB","WR","TE"];
  const sorts=[["VORP","Value"],["ECR","Consensus"],["DELTA","Disagreement"]];
  const teams=[...new Set(all.map(r=>r.team).filter(Boolean))].sort();
  const searchNeedle=normalizePlayerName(st.bbSearch);
  const scarcityPool=(st.bbDraftableOnly?all.filter(bbIsDraftable):all).filter(r=>!st.bbDrafted.has(r.id)&&!st.bbTaken.has(r.id));
  const scarcityRows=bbScarcityRows(scarcityPool);

  let rows=st.bbPos==="ALL"?all:all.filter(r=>r.pos===st.bbPos);
  if(searchNeedle)rows=rows.filter(r=>
    normalizePlayerName(r.name).includes(searchNeedle)||
    normalizePlayerName(r.team).includes(searchNeedle)
  );
  if(st.bbTeam!=="ALL")rows=rows.filter(r=>r.team===st.bbTeam);
  if(st.bbDraftableOnly)rows=rows.filter(bbIsDraftable);
  if(st.bbHideDrafted)rows=rows.filter(r=>!st.bbDrafted.has(r.id)&&!st.bbTaken.has(r.id));

  const filteredRows=[...rows];
  const filteredDrafted=filteredRows.filter(r=>st.bbDrafted.has(r.id)).length;
  const filteredTaken=filteredRows.filter(r=>st.bbTaken.has(r.id)).length;
  const topDisagreement=[...filteredRows]
    .filter(r=>r.ecr&&r.modelRank)
    .sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta))[0]||null;
  const modelTargets=[...filteredRows]
    .filter(r=>r.ecr&&r.modelRank&&r.delta>=8)
    .sort((a,b)=>b.delta-a.delta)
    .slice(0,3);
  const consensusTargets=[...filteredRows]
    .filter(r=>r.ecr&&r.modelRank&&r.delta<=-8)
    .sort((a,b)=>a.delta-b.delta)
    .slice(0,3);
  const riskRows=[...filteredRows]
    .filter(r=>r.source==="ecr_imputed"||r.confidence==="changed teams"||r.confidence==="partial season"||r.confidence==="small sample")
    .sort((a,b)=>{
      const order=v=>v==="changed teams"?0:v==="partial season"?1:v==="small sample"?2:3;
      return order(a.confidence)-order(b.confidence);
    })
    .slice(0,4);
  const topVorp=[...filteredRows].sort((a,b)=>(b.displayVorp||0)-(a.displayVorp||0))[0]||null;
  const avgProj=filteredRows.length
    ? filteredRows.reduce((sum,r)=>sum+(r.displayProj||0),0)/filteredRows.length
    : 0;
  const noDataCount=filteredRows.filter(r=>r.source==="ecr_imputed").length;
  const changedTeamCount=filteredRows.filter(r=>r.confidence==="changed teams").length;
  const partialSampleCount=filteredRows.filter(r=>r.confidence==="partial season"||r.confidence==="small sample").length;
  const roundContext=bbRoundContext(all);
  const projectionLens={
    viewLabel: scoringLabel,
    sourceLabel: sourceScoring?`${sourceScoring}${sourceScoring!==st.bbScoring?` -> ${scoringLabel}`:""}`:scoringLabel,
    contextSummary: [
      noDataCount?`${noDataCount} no data`:"",
      changedTeamCount?`${changedTeamCount} changed teams`:"",
      partialSampleCount?`${partialSampleCount} partial sample`:""
    ].filter(Boolean).join(" · ")||"clean board",
    bestModel: modelTargets[0]||topVorp||null,
    biggestGap: topDisagreement||null,
    watchName: riskRows[0]||null
  };
  const rosterUI=renderBestBallRoster(all,projectionLens);

  rows=[...rows].sort((a,b)=>{
    if(st.bbSort==="ECR"){
      // Unranked players sort last rather than first, which is what a raw
      // ascending sort on 0 would do.
      const av=a.ecr||9999,bv=b.ecr||9999;return av-bv;
    }
    if(st.bbSort==="DELTA"){
      // Rank disagreement only among players who will actually be drafted.
      // Beyond the draftable pool both rankings are meaningless and their gap
      // is an artifact of the model ranking more players than consensus does.
      const ad=a.ecr&&a.ecr<=BB_DRAFTABLE_ECR?Math.abs(a.delta):-1;
      const bd=b.ecr&&b.ecr<=BB_DRAFTABLE_ECR?Math.abs(b.delta):-1;
      return bd-ad;
    }
    return (b.displayVorp||0)-(a.displayVorp||0);
  });

  const body=rows.slice(0,300).map(r=>{
    const drafted=st.bbDrafted.has(r.id);
    const taken=st.bbTaken.has(r.id);
    const queued=st.bbQueue.has(r.id);
    const timing=bbTimingState(r,roundContext);
    const trust=bbTrustSignal(r);
    // Default timing and agreement are quiet context. Surface only exception
    // signals that require the drafter to make a different decision.
    const timingBadge=["soon","wait"].includes(timing.tone)
      ?`<span class="bb-timing-pill bb-timing-${timing.tone}">${timing.label}</span>`:"";
    const trustBadge=["watch","warn","neutral"].includes(trust.tone)
      ?`<span class="bb-trust-pill bb-trust-${trust.tone}" title="${esc(trust.detail)}">${esc(trust.label)}</span>`:"";
    const deltaCls=r.delta>0?"bb-delta-up":r.delta<0?"bb-delta-dn":"";
    const deltaRounded=Math.round(r.delta);
    const deltaTxt=r.ecr?`${deltaRounded>0?"+":""}${deltaRounded}`:"—";
    const flag=r.source==="ecr_imputed"?`<span class="bb-flag" title="No prior-season usage at all (rookie, or a veteran who did not play); placed from consensus rank">no data</span>`
      :r.confidence==="changed teams"?`<span class="bb-flag" title="Changed teams — prior usage is less predictive">new tm</span>`
      :r.confidence==="partial season"||r.confidence==="small sample"?`<span class="bb-flag" title="${esc(r.confidence)}">${esc(r.confidence==="small sample"?"sm samp":"part szn")}</span>`:"";
    return `<tr class="${drafted?"bb-row-drafted":""}${taken?" bb-row-taken":""}">
      <td><span class="bb-take ${drafted?"active":""}" title="${drafted?"Remove from my roster":"I drafted this player"}" onclick="bbToggleDrafted('${esc(r.id)}')">${drafted?"↺":"+"}</span></td>
      <td><span class="bb-pass ${taken?"active":""}" title="${taken?"Return to available board":"Taken by another team"}" onclick="bbToggleTaken('${esc(r.id)}')">${taken?"↺":"×"}</span></td>
      <td><span class="bb-target ${queued?"active":""}" title="${queued?"Remove from target queue":"Add to target queue"}" onclick="bbToggleQueue('${esc(r.id)}')">${queued?"★":"☆"}</span></td>
      <td>
        <div class="bb-name-row">
          ${renderPlayerHeadshot(r.name)}
          <span class="bb-name">${esc(r.name)}</span>
          <span class="draft-pos draft-pos-${esc(r.pos.toLowerCase())}">${esc(r.pos)}</span>
          ${flag}
        </div>
        <div class="bb-player-sub">
          ${timingBadge}${trustBadge}
          <span class="bb-player-window">${timing.detail}</span>
        </div>
      </td>
      <td>${esc(r.team)}</td>
      <td>${r.bye?esc(r.bye):"—"}</td>
      <td>${Number.isFinite(r.displayProj)?r.displayProj.toFixed(0):"—"}</td>
      <td>${r.projGames?r.projGames.toFixed(1):"—"}</td>
      <td>${Number.isFinite(r.displayVorp)?r.displayVorp.toFixed(0):"—"}</td>
      <td>${r.modelRank?r.modelRank.toFixed(0):"—"}</td>
      <td>${r.ecr?r.ecr.toFixed(1):"—"}</td>
      <td class="${deltaCls}">${deltaTxt}</td>
    </tr>`;
  }).join("");

  return `<section>
    <div style="padding:12px 16px 4px">
      <div style="color:var(--accent);font-size:var(--t-sm);font-weight:700">Best Ball Draft Board <span class="bb-flag">Current preseason board</span></div>
      <div style="color:var(--ink-muted);font-size:var(--t-xs);line-height:1.5;margin-top:2px">
${sourceScoring?`<span class="bb-flag">${esc(scoringLabel)}</span> `:""}
        Draft surface is live for current preseason best-ball work. Model projection and <strong>${esc(consensusSource)}</strong> (${esc(consensusFormat)}) stay side by side here${consensusUpdated?` · updated ${esc(consensusUpdated)}`:""}.
        <strong>Disagreement is a question, not an edge.</strong> Backtested over 7 seasons on a
        model-independent sample, this board beats simple carry-forward on both error and ranking,
        but only by a modest margin. That means the signal is useful, not magical: use it to
        pressure-test consensus, especially when role, availability, and age adjustments disagree
        with the market. Depth-chart role does most of the heavy lifting.${sourceScoring!==st.bbScoring?` Display converted from ${esc(sourceScoring)} scoring using projected receptions.`:""}
      </div>
    </div>
    <div class="bb-toolbar">
      <div class="props-control props-control-search">
        <label for="bbSearchInput">Player or team</label>
        <input type="text" id="bbSearchInput" placeholder="Search Barkley, PHI, QB..." value="${esc(st.bbSearch)}" oninput="bbSetSearch(this.value)"/>
      </div>
      <div class="props-control">
        <label for="bbTeamSelect">Team</label>
        <select id="bbTeamSelect" onchange="bbSetTeam(this.value)"><option value="ALL">All teams</option>${teams.map(team=>`<option value="${esc(team)}" ${st.bbTeam===team?"selected":""}>${esc(team)}</option>`).join("")}</select>
      </div>
    </div>
    <div class="bb-controls-compact">
      <label>Position <select onchange="bbSetPos(this.value)">${positions.map(p=>`<option value="${p}" ${st.bbPos===p?"selected":""}>${p}</option>`).join("")}</select></label>
      <label>Rank by <select onchange="bbSetSort(this.value)">${sorts.map(([key,label])=>`<option value="${key}" ${st.bbSort===key?"selected":""}>${label}</option>`).join("")}</select></label>
      <label>Scoring <select onchange="bbSetScoring(this.value)"><option value="half" ${st.bbScoring==="half"?"selected":""}>.5 PPR</option><option value="full" ${st.bbScoring==="full"?"selected":""}>Full PPR</option></select></label>
      <button class="bb-control-toggle ${st.bbDraftableOnly?"active":""}" onclick="bbToggleDraftable()">Draftable only</button>
      <button class="bb-control-toggle ${st.bbHideDrafted?"active":""}" onclick="bbToggleHide()">Hide unavailable</button>
      <button class="bb-control-reset" onclick="bbResetDraft()">Reset</button>
    </div>
    <div class="bb-layout">
      <div class="bb-main">
        ${rosterUI.summary}
        ${rosterUI.topContext}
        <div class="bb-wrap"><table>
          <thead><tr>
            <th title="Add to my roster">Mine</th><th title="Mark as taken by another team">Gone</th><th title="Save as a target">Queue</th><th>Player</th><th>Tm</th><th>Bye</th>
            <th title="Projected season points in the selected scoring view">Proj</th>
            <th title="Projected games played">G</th>
            <th title="Points above the last startable player at this position in the selected scoring view">VORP</th>
            <th title="Model rank by VORP">Mdl</th>
            <th title="External consensus rank; source and format are disclosed above">ECR</th>
            <th title="ECR minus model rank. Positive = model higher on the player than consensus.">Δ</th>
          </tr></thead>
          <tbody>${body}</tbody>
        </table></div>
      </div>
      <aside class="bb-rail">${rosterUI.rail}</aside>
    </div>
    <div class="stat-grid">
      <div class="stat-box">
        <div class="val">${filteredRows.length}</div>
        <div class="lbl">${st.bbDraftableOnly?"Draftable pool":"Players in view"}</div>
      </div>
      <div class="stat-box">
        <div class="val">${filteredDrafted}</div>
        <div class="lbl">My picks in view</div>
      </div>
      <div class="stat-box">
        <div class="val">${filteredTaken}</div>
        <div class="lbl">Taken in current view</div>
      </div>
      <div class="stat-box">
        <div class="val">${topVorp?topVorp.displayVorp.toFixed(0):"—"}</div>
        <div class="lbl">${topVorp?`${topVorp.name} VORP`:"Top VORP"}</div>
      </div>
      <div class="stat-box">
        <div class="val">${topDisagreement?`${Math.round(topDisagreement.delta)>0?"+":""}${Math.round(topDisagreement.delta)}`:"—"}</div>
        <div class="lbl">${topDisagreement?`${topDisagreement.name} disagreement`:"Biggest disagreement"}</div>
      </div>
    </div>
    <div class="stat-grid" style="padding-top:0">
      <div class="stat-box">
        <div class="val">${avgProj?avgProj.toFixed(0):"—"}</div>
        <div class="lbl">Avg projected points</div>
      </div>
      <div class="stat-box">
        <div class="val">${filteredRows.filter(r=>r.pos==="QB").length}</div>
        <div class="lbl">QB in view</div>
      </div>
      <div class="stat-box">
        <div class="val">${filteredRows.filter(r=>r.pos==="RB").length}</div>
        <div class="lbl">RB in view</div>
      </div>
      <div class="stat-box">
        <div class="val">${filteredRows.filter(r=>r.pos==="WR"||r.pos==="TE").length}</div>
        <div class="lbl">WR/TE in view</div>
      </div>
    </div>
    <div class="bb-insights bb-insights-scarcity">
      ${scarcityRows.map(r=>{
        const cutoffLabel=r.cutoff?`${r.cutoff.name} · ${(r.cutoff.displayProj??r.cutoff.projPpr).toFixed(0)} pts`:"No cutoff yet";
        const nextLabel=r.nextUp?`${r.nextUp.name} · ${(r.nextUp.displayProj??r.nextUp.projPpr).toFixed(0)} pts`:"Pool exhausted";
        return `<div class="card bb-note-card">
          <div class="card-title">${esc(r.pos)} Scarcity</div>
          <div class="bb-note-copy">Starter line at ${r.startersNeeded} drafted. This is the replacement cliff for a 12-team build.</div>
          <div class="bb-note-row"><span class="bb-note-name">Starter cutoff</span><span class="bb-note-meta">${esc(cutoffLabel)}</span></div>
          <div class="bb-note-row"><span class="bb-note-name">Next up</span><span class="bb-note-meta">${esc(nextLabel)}</span></div>
          <div class="bb-note-row"><span class="bb-note-name">Cliff</span><span class="bb-note-meta">${r.cliff>0?`${r.cliff.toFixed(1)} pts drop`:"Flat tier"}</span></div>
        </div>`;
      }).join("")}
    </div>
    <div class="bb-insights">
      <div class="card bb-note-card">
        <div class="card-title">Model Likes More Than Consensus</div>
        <div class="bb-note-copy">Useful when we want upside names the room may let slide.</div>
        ${modelTargets.length?modelTargets.map(r=>`<div class="bb-note-row"><span class="bb-note-name">${esc(r.name)}</span><span class="bb-note-meta">${esc(r.team)} · ${esc(r.pos)} · ${r.delta>0?"+":""}${Math.round(r.delta)}</span></div>`).join(""):`<div class="bb-note-empty">No big model-over-consensus gaps in this view.</div>`}
      </div>
      <div class="card bb-note-card">
        <div class="card-title">Consensus Likes More Than Model</div>
        <div class="bb-note-copy">Good pressure-test list when the market is stronger than our projection.</div>
        ${consensusTargets.length?consensusTargets.map(r=>`<div class="bb-note-row"><span class="bb-note-name">${esc(r.name)}</span><span class="bb-note-meta">${esc(r.team)} · ${esc(r.pos)} · ${Math.round(r.delta)}</span></div>`).join(""):`<div class="bb-note-empty">No big consensus-over-model gaps in this view.</div>`}
      </div>
      <div class="card bb-note-card">
        <div class="card-title">Watchlist</div>
        <div class="bb-note-copy">Names where context matters most before we trust the ranking.</div>
        ${riskRows.length?riskRows.map(r=>`<div class="bb-note-row"><span class="bb-note-name">${esc(r.name)}</span><span class="bb-note-meta">${esc(r.team)} · ${esc(r.pos)} · ${esc(r.source==="ecr_imputed"?"no data":r.confidence||"watch")}</span></div>`).join(""):`<div class="bb-note-empty">No active watchlist flags in this view.</div>`}
      </div>
    </div>
    <div style="padding:0 16px 20px;color:var(--ink-quiet);font-size:var(--t-xs)">
      Showing ${Math.min(rows.length,300)} of ${rows.length}. Draftable pool defaults to the first ${BB_DRAFTABLE_ECR} picks by model rank or consensus rank. Consensus: ${esc(consensusSource)} (${esc(consensusFormat)})${consensusUpdated?` · updated ${esc(consensusUpdated)}`:""}.
    </div>
  </section>`;
}

function renderAppHeader({activeTab,showCtrl,player,metricOpts,curTonight}){
  const navItems=[
    ["dashboard","dash","Dash"],
    ["picks","picks","Picks"],
    ["leaders","leaders","Leaders"],
    ["entry","entry","Game Builder"],
    ["bestball","dash","Best Ball"],
    ["lookup","lookup","Lookup"],
    ["stats","stats","Model Performance"],
    ["method","info","Info"],
  ];
  const navigation=navItems.map(([tab,iconName,label])=>`
    <button class="tab-btn ${activeTab===tab?"active":""}" onclick="switchTab('${tab}')">
      ${icon(iconName)}<span>${label}</span>
    </button>`).join("");
  const controls=showCtrl?`
    <div class="header-controls">
      <div class="mode-toggle">
        <div class="mode-btn" onclick="switchMode('skill')" style="${st.mode==='skill'?'background:var(--over);color:var(--surface-0);border-color:var(--over)':'background:var(--surface-2);color:var(--ink-muted)'}">${icon('bat')} Skill</div>
        <div class="mode-btn" onclick="switchMode('qb')" style="${st.mode==='qb'?'background:var(--over);color:var(--surface-0);border-color:var(--over)':'background:var(--surface-2);color:var(--ink-muted)'}">${icon('ball')} QB</div>
      </div>
      <div class="search-wrap">
        <input type="text" id="dashPlayerSearch" list="playerList" placeholder="Search ${st.mode==='qb'?'quarterback':'skill player'}..." value="${esc(player)}" autocomplete="off"
          onfocus="this.select()"
          onchange="if(this.value)pickDashPlayer(this.value)"
        />
        <datalist id="playerList">${curTonight.filter(p=>p.player_name).map(p=>`<option value="${esc(p.player_name)}">${esc(p.team_abbr||"")}</option>`).join("")}</datalist>
      </div>
      <div class="ctrl-row">
        <select id="metricSel">${metricOpts}</select>
        <input type="number" id="lineInput" value="${st.line}" placeholder="Line" step="0.5"/>
      </div>
    </div>`:"";
  return`
    <div class="header">
      <div class="header-top"><div class="header-title">NFL DFS Dashboard</div><div style="display:flex;gap:8px"><button class="theme-btn" id="themeBtn">${st.theme==="light"?icon('moon')+" Dark":icon('sun')+" Light"}</button><button class="refresh-btn" id="refreshBtn">${icon('refresh')} Refresh</button></div></div>
      <div class="top-nav">${navigation}</div>
      ${controls}
    </div>`;
}

function renderWeekOneLaunchNote(activeTab){
  if(activeTab!=="dashboard"&&activeTab!=="picks")return "";
  return `<section class="week-one-launch" aria-label="Research beta notice">
    <div class="week-one-launch-copy"><span class="week-one-launch-kicker">Research beta</span><span>Model estimates, captured prices. Research desk, not a magic 8-ball.</span></div>
    <div class="week-one-launch-actions"><button type="button" onclick="switchTab('method')">Quick tour <span aria-hidden="true">&rarr;</span></button><button type="button" onclick="st.picksView='picks';switchTab('picks')">${esc(weeklyPickLabel())}</button></div>
  </section>`;
}

function weeklyPickLabel(){
  const week=toNum(rowField((st.weeklyPicks||[])[0]||{},"WEEK"));
  return week?`Week ${week} Picks`:"Weekly Picks";
}

function nextScheduledGameDate(){
  const today=new Date().toLocaleDateString("en-CA",{timeZone:"America/New_York"});
  const upcoming=(st.schedule||[]).map(row=>({
    date:String(rowField(row,"game_date","GAME_DATE","gameday","GAME_DAY")||"").trim(),
    start:scheduleRowStartMs(row),
    type:String(rowField(row,"game_type","GAME_TYPE")||"REG").toUpperCase(),
  })).filter(game=>game.type==="REG"&&/^\d{4}-\d{2}-\d{2}$/.test(game.date)&&
    (Number.isFinite(game.start)?game.start>=Date.now():game.date>=today))
    .sort((a,b)=>(Number.isFinite(a.start)?a.start:Infinity)-(Number.isFinite(b.start)?b.start:Infinity));
  return upcoming[0]?.date||"";
}

function dailyPickLabel(){
  const gameDate=nextScheduledGameDate()||String(rowField((st.picks||[])[0]||{},"GAME_DATE")||"").trim();
  if(!/^\d{4}-\d{2}-\d{2}$/.test(gameDate))return "Daily Picks";
  const date=new Date(`${gameDate}T12:00:00`);
  return Number.isNaN(date.getTime())?"Daily Picks":`${new Intl.DateTimeFormat("en-US",{weekday:"long"}).format(date)} Picks`;
}

function renderPicksPage(activeTab,picksHTML){
  const views=[
    ["shortlist","This Week's Shortlist"],
    ["slips","Slips"],
    ["picks",weeklyPickLabel()],
    ["daily",dailyPickLabel()],
    ["survivor","Survivor"],
    ["history","Pick History"],
    ["markets","Game Markets"],
    ["draft","Draft"],
    ["streaks","Streaks"],
    ["dingers","TDs"],
    ["ks","Passing"],
    ["props","Market Explorer"],
  ];
  const tabs=views.map(([view,label])=>`<button type="button" class="sub-tab ${st.picksView===view?"active":""}" aria-pressed="${st.picksView===view}" onclick="switchPicksView('${view}')">${esc(label)}</button>`).join("");
  return`
    <div id="pg-picks" class="page ${activeTab==="picks"?"active":""}">
      <div class="sub-tabs" style="padding-top:12px">${tabs}</div>
      <div class="cards-wrap">${picksHTML}</div>
      <div class="timestamp">Data from nflverse · multi-book pricing via The Odds API</div>
    </div>`;
}

function renderLookupPage(activeTab){
  const results=st.lkResults.length?`<div class="suggestions" style="display:block">${st.lkResults.map((r,i)=>`
    <div class="sug-item" onclick="pickLkPlayer(${i})">
      <div class="sug-name">${esc(r.kind==="team"?r.name:r.name)}</div>
      <div class="sug-meta">${r.kind==="team"?`TEAM · ${esc(r.abbr)}`:`${esc(r.team||"FA")} · ${esc(r.pos||"")}`}</div>
    </div>`).join("")}</div>`:"";
  const statCard=(value,label,sub="")=>`<div class="stat-box"><div class="val">${value}</div><div class="lbl">${label}</div>${sub?`<div style="margin-top:4px;color:var(--ink-muted);font-size:var(--t-xs)">${sub}</div>`:""}</div>`;
  const notePill=(label,cls="")=>`<span class="lookup-chip ${cls}">${esc(label)}</span>`;
  const renderPropRows=name=>{
    const props=getProps(name).slice(0,6);
    if(!props.length)return `<div class="empty" style="padding:22px">No player props loaded for this player yet.</div>`;
    return `<div class="lookup-mini-list">${props.map(prop=>{
      const metric=entryPropLabel(mbField(prop,"METRIC"));
      const line=mbField(prop,"DK_LINE");
      const over=fmtOdds(mbField(prop,"OVER_ODDS"));
      const under=fmtOdds(mbField(prop,"UNDER_ODDS"));
      return `<div class="lookup-mini-row">
        <div><strong>${esc(metric)}</strong><div class="lookup-mini-meta">Line ${esc(line)}</div></div>
        <div class="lookup-mini-odds">O ${esc(over)} · U ${esc(under)}</div>
      </div>`;
    }).join("")}</div>`;
  };
  const renderPlayerProfile=player=>{
    const projection=player.projection||{};
    const isQb=String(player.pos||"").toUpperCase()==="QB";
    const slate=isQb?(player.qbSlate||{}):(player.slate||{});
    const logs=lookupRecentLogs(player.name,isQb).slice(0,6);
    const team=String(player.team||rowField(projection,"team_now")||"").trim().toUpperCase();
    const opp=String(rowField(slate,"opp_abbr_tonight","opp_abbr","opponent_team")||"").trim().toUpperCase();
    const teamRow=getTeamRanking(team);
    const oppRow=getTeamRanking(opp);
    const nextGame=getScheduleRow(team,opp)||lookupNextGame(team)||{};
    const confidence=String(rowField(projection,"confidence")||"").trim();
    const source=String(rowField(projection,"proj_source")||"").trim();
    const pick=player.pick||getPick(player.name);
    const summaryPills=[
      rowField(projection,"proj_source")?notePill(source==="ecr_imputed"?"Consensus-imputed":"Projection model",source==="ecr_imputed"?"lookup-chip-warn":""): "",
      confidence?notePill(confidence,confidence.includes("changed")||confidence.includes("small")?"lookup-chip-warn":""): "",
      pick?notePill(`Pick board: ${normalizeConfidence(rowField(pick,"confidence"))}`,"lookup-chip-good"): "",
      rowField(projection,"bye")?notePill(`Bye ${rowField(projection,"bye")}`): ""
    ].filter(Boolean).join("");
    const topStats=isQb?[
      statCard(formatLookupStat(rowField(projection,"proj_ppr"),{digits:1}),"Proj PPR",`VORP ${formatLookupStat(rowField(projection,"vorp"),{digits:1})}`),
      statCard(formatLookupStat(rowField(slate,"passing_yards"),{digits:0}),"Pass Yds","season-to-date"),
      statCard(formatLookupStat(rowField(slate,"passing_tds"),{digits:0}),"Pass TD","season-to-date"),
      statCard(formatLookupStat(rowField(slate,"fantasy_points_ppr"),{digits:1}),"Fantasy Pts","season-to-date"),
    ]:[
      statCard(formatLookupStat(rowField(projection,"proj_ppr"),{digits:1}),"Proj PPR",`VORP ${formatLookupStat(rowField(projection,"vorp"),{digits:1})}`),
      statCard(compactPct(rowField(slate,"target_share"),{digits:1}),"Target Share","season average"),
      statCard(formatLookupStat(rowField(slate,"wopr"),{digits:2}),"WOPR","season average"),
      statCard(formatLookupStat(rowField(slate,"fantasy_points_ppr"),{digits:1}),"Fantasy Pts","season-to-date"),
    ];
    const contextCards=[
      statCard(rowField(projection,"ecr")?`#${Math.round(toNum(rowField(projection,"ecr")))}`:"—","Consensus ECR",`${rowField(projection,"consensus_format")||"best ball"} · delta ${compactSignedNumber(rowField(projection,"ecr_vs_model"))}`),
      statCard(rowField(projection,"games_played")?Math.round(toNum(rowField(projection,"games_played"))):"—","Games Played",`proj ${formatLookupStat(rowField(projection,"proj_games"),{digits:1})}`),
      statCard(rowField(projection,"depth_rank")?`${esc(player.pos||"")}${Math.round(toNum(rowField(projection,"depth_rank")))}`:"—","Depth Rank",`mult ${formatLookupStat(rowField(projection,"depth_mult"),{digits:2})}`),
      statCard(opp?esc(opp):"—","Opponent",teamRankValue(oppRow,isQb?"passing_yards":"rushing_yards",isQb?"passing_yards_rank":"rushing_yards_rank",{digits:1,direction:"allowed"})),
    ];
    const logHeaders=isQb
      ?["Week","Opp","Pass Yds","Pass TD","INT","Rush Yds","PPR"]
      :["Week","Opp","Targets","Rec","Rec Yds","Rush Yds","PPR"];
    const logRows=logs.length?logs.map(log=>`<tr>
      <td>${rowField(log,"week")||"—"}</td>
      <td>${esc(rowField(log,"opponent_team","opp_abbr")||"—")}</td>
      <td>${isQb?formatLookupStat(rowField(log,"passing_yards"),{digits:0}):formatLookupStat(rowField(log,"targets"),{digits:0})}</td>
      <td>${isQb?formatLookupStat(rowField(log,"passing_tds"),{digits:0}):formatLookupStat(rowField(log,"receptions"),{digits:0})}</td>
      <td>${isQb?formatLookupStat(rowField(log,"passing_interceptions"),{digits:0}):formatLookupStat(rowField(log,"receiving_yards"),{digits:0})}</td>
      <td>${formatLookupStat(rowField(log,"rushing_yards"),{digits:0})}</td>
      <td>${formatLookupStat(rowField(log,"fantasy_points_ppr"),{digits:1})}</td>
    </tr>`).join(""):`<tr><td colspan="7" style="text-align:center;color:var(--ink-muted)">No weekly game logs loaded yet.</td></tr>`;
    return `
      <div class="profile">
        <div class="profile-img">${teamLogoUrl(team)?renderTeamLogo(team,{size:"profile"}):`<div class="lookup-avatar">${esc((player.pos||"?").slice(0,2))}</div>`}</div>
        <div class="profile-info">
          <h2>${esc(player.name)}</h2>
          <p>${esc(teamNickName(team)||team||"FA")} (${esc(team||"FA")}) · ${esc(player.pos||"")}${opp?` · vs ${esc(opp)}`:""}${rowField(nextGame,"game_date")?` · ${esc(formatLookupDate(rowField(nextGame,"game_date")))} ${esc(rowField(nextGame,"game_time")||"")}`:""}</p>
          <div class="lookup-chip-row">${summaryPills||notePill("Season-long + weekly context")}</div>
        </div>
      </div>
      <div class="stat-grid">${topStats.join("")}</div>
      <div class="lookup-grid">
        <div class="card">
          <div class="card-title">Projection Context</div>
          <div class="stat-grid" style="margin:0">${contextCards.join("")}</div>
        </div>
        <div class="card">
          <div class="card-title">Team Context</div>
          <div class="lookup-mini-list">
            <div class="lookup-mini-row"><div><strong>Next game</strong><div class="lookup-mini-meta">${esc(formatLookupGame(team,opp))}</div></div><div class="lookup-mini-odds">${rowField(nextGame,"spread_line")!==""?`Spread ${rowField(nextGame,"spread_line")}`:""} ${rowField(nextGame,"total_line")!==""?`· Total ${rowField(nextGame,"total_line")}`:""}</div></div>
            <div class="lookup-mini-row"><div><strong>Offense</strong><div class="lookup-mini-meta">${esc(teamDisplayName(team))}</div></div><div class="lookup-mini-odds">${teamRankValue(teamRow,isQb?"passing_yards":"rushing_yards",isQb?"passing_yards_rank":"rushing_yards_rank",{digits:1,direction:"in NFL"})}</div></div>
            <div class="lookup-mini-row"><div><strong>Opponent defense</strong><div class="lookup-mini-meta">${esc(teamDisplayName(opp))}</div></div><div class="lookup-mini-odds">${teamRankValue(oppRow,isQb?"passing_yards":"rushing_yards",isQb?"passing_yards_rank":"rushing_yards_rank",{digits:1,direction:"allowed"})}</div></div>
          </div>
        </div>
      </div>
      <div class="lookup-grid">
        <div class="card">
          <div class="card-title">Props Board</div>
          ${renderPropRows(player.name)}
        </div>
        <div class="card">
          <div class="card-title">Recent Logs</div>
          <div class="lk-tbl-wrap">
            <table>
              <thead><tr>${logHeaders.map(header=>`<th>${header}</th>`).join("")}</tr></thead>
              <tbody>${logRows}</tbody>
            </table>
          </div>
        </div>
      </div>`;
  };
  const renderTeamProfile=team=>{
    const row=getTeamRanking(team.abbr);
    const nextGame=lookupNextGame(team.abbr)||{};
    const players=lookupTeamPlayers(team.abbr);
    const topCards=[
      statCard(teamRankValue(row,"passing_yards","passing_yards_rank",{digits:1,direction:"in NFL"}),"Pass Yds"),
      statCard(teamRankValue(row,"rushing_yards","rushing_yards_rank",{digits:1,direction:"in NFL"}),"Rush Yds"),
      statCard(teamRankValue(row,"passing_tds","passing_tds_rank",{digits:1,direction:"in NFL"}),"Pass TD"),
      statCard(teamRankValue(row,"rushing_tds","rushing_tds_rank",{digits:1,direction:"in NFL"}),"Rush TD"),
    ];
    return `
      <div class="profile">
        <div class="profile-img">${teamLogoUrl(team.abbr)?renderTeamLogo(team.abbr,{size:"profile"}):`<div class="lookup-avatar">${esc(team.abbr)}</div>`}</div>
        <div class="profile-info">
          <h2>${esc(team.name)}</h2>
          <p>${esc(team.abbr)}${rowField(nextGame,"home_abbr")?` · Next ${esc(rowField(nextGame,"away_abbr"))} @ ${esc(rowField(nextGame,"home_abbr"))}`:""}</p>
          <div class="lookup-chip-row">${notePill("Team lookup", "lookup-chip-good")}${rowField(nextGame,"game_date")?notePill(`${formatLookupDate(rowField(nextGame,"game_date"))} ${rowField(nextGame,"game_time")||""}`):""}</div>
        </div>
      </div>
      <div class="stat-grid">${topCards.join("")}</div>
      <div class="lookup-grid">
        <div class="card">
          <div class="card-title">Upcoming Context</div>
          <div class="lookup-mini-list">
            <div class="lookup-mini-row"><div class="lookup-mini-main">${rowField(nextGame,"away_abbr")||rowField(nextGame,"home_abbr")?renderTeamLogoStack(rowField(nextGame,"away_abbr"),rowField(nextGame,"home_abbr")):""}<div><strong>Matchup</strong><div class="lookup-mini-meta">${esc(rowField(nextGame,"away_abbr")&&rowField(nextGame,"home_abbr")?`${rowField(nextGame,"away_abbr")} @ ${rowField(nextGame,"home_abbr")}`:"Schedule not loaded")}</div></div></div><div class="lookup-mini-odds">${rowField(nextGame,"spread_line")!==""?`Spread ${rowField(nextGame,"spread_line")}`:""} ${rowField(nextGame,"total_line")!==""?`· Total ${rowField(nextGame,"total_line")}`:""}</div></div>
            <div class="lookup-mini-row"><div><strong>Conference</strong><div class="lookup-mini-meta">${esc(rowField(row,"team_conf","conference")||"—")}</div></div><div class="lookup-mini-odds">${esc(rowField(row,"team_division","division")||"")}</div></div>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Top Projected Players</div>
          ${players.length?`<div class="lookup-mini-list">${players.map(player=>`<div class="lookup-mini-row"><div><strong>${esc(player.name)}</strong><div class="lookup-mini-meta">${esc(player.pos||"")}</div></div><div class="lookup-mini-odds">${formatLookupStat(rowField(player.projection,"proj_ppr"),{digits:1})} pts</div></div>`).join("")}</div>`:`<div class="empty" style="padding:22px">No projected players loaded for this team yet.</div>`}
        </div>
      </div>`;
  };
  let body=`<div class="lookup-empty">Search by player or team to begin. Try <strong>McBride</strong>, <strong>Allen</strong>, or <strong>ARI</strong>.</div>`;
  if(st.lkSelectionType==="player"&&st.lkPlayer)body=renderPlayerProfile(st.lkPlayer);
  else if(st.lkSelectionType==="team"&&st.lkTeam)body=renderTeamProfile(st.lkTeam);
  else{
    const featuredPlayers=lookupPlayers().slice(0,6);
    const featuredTeams=lookupTeams().slice(0,6);
    body=`<div class="lookup-grid">
      <div class="card">
        <div class="card-title">Top Projection Checks</div>
        <div class="lookup-mini-list">${featuredPlayers.map(player=>`<div class="lookup-mini-row"><div class="lookup-mini-main">${player.team?renderTeamLogo(player.team,{size:"xs"}):""}<div><strong>${esc(player.name)}</strong><div class="lookup-mini-meta">${esc(player.team||"FA")} · ${esc(player.pos||"")}</div></div></div><div class="lookup-mini-odds">${formatLookupStat(rowField(player.projection,"proj_ppr"),{digits:1})} pts</div></div>`).join("")}</div>
      </div>
      <div class="card">
        <div class="card-title">Team Shortcuts</div>
        <div class="lookup-mini-list">${featuredTeams.map(team=>`<div class="lookup-mini-row"><div class="lookup-mini-main">${renderTeamLogo(team.abbr,{size:"xs"})}<div><strong>${esc(team.abbr)}</strong><div class="lookup-mini-meta">${esc(team.name)}</div></div></div><div class="lookup-mini-odds">${teamRankValue(team.row,"passing_yards","passing_yards_rank",{digits:1,direction:"in NFL"})}</div></div>`).join("")}</div>
      </div>
    </div>`;
  }
  return`
    <div id="pg-lookup" class="page ${activeTab==="lookup"?"active":""}">
      <section class="lookup-search-shell"><div class="lookup-search-inner"><div class="lookup-search-kicker">NFL player and team lookup</div><div class="lookup-search-title">Lookup</div><div class="search-wrap lookup-search-wrap"><input type="search" id="lkSearch" placeholder="Search players or teams" value="${esc(st.lkQuery)}" autocomplete="off"/>${results}</div></div></section>
      ${st.lookupError?`<div class="lookup-warning" role="status">${esc(st.lookupError)}</div>`:""}
      ${body}
      <div class="timestamp">Data from nflverse, projections, props, and team aggregates loaded in this dashboard snapshot.</div>
    </div>`;
}

function renderMethodPage(activeTab){
  return `<div id="pg-method" class="page ${activeTab==="method"?"active":""}">
    <div style="padding:16px"><div style="text-align:center;margin-bottom:16px"><div style="font-size:28px;margin-bottom:4px">🏈</div><div style="color:var(--accent);font-weight:800;font-size:var(--t-md)">How This Dashboard Works</div><div style="color:var(--accent-soft);font-size:var(--t-xs);margin-top:4px">A fast Week 1 tour</div></div>
      <div class="quick-tour"><div class="quick-tour-title">Start here</div><ol><li><strong>Shortlist</strong> is the stricter, smaller research set.</li><li><strong>Week 1 Picks</strong> covers the full slate; the day tab is only the next game day.</li><li><strong>Open a player</strong> to check logs, role, line history, and available books.</li><li><strong>Pick History</strong> is the audit trail. A pick is research, never a guarantee.</li></ol></div>
      <div class="card" style="margin-bottom:10px"><div class="card-title">📡 Data Sources</div><div style="font-size:var(--t-sm);color:var(--ink-1);line-height:1.6"><div style="margin-bottom:6px"><span style="color:var(--accent);font-weight:700">nflverse</span> — Weekly player logs, snap counts, schedule, injuries, and team context.</div><div style="margin-bottom:6px"><span style="color:var(--accent);font-weight:700">The Odds API</span> — Live spreads, totals, and player props across supported books.</div><div style="margin-bottom:6px"><span style="color:var(--accent);font-weight:700">Projection layer</span> — Season-long rankings and weekly usage context adapted for NFL.</div><div><span style="color:var(--accent);font-weight:700">Google Sheets</span> — Central warehouse. The engine writes the tabs and the dashboard reads them live.</div></div></div>
      <div class="card" style="margin-bottom:10px"><div class="card-title">⚙️ Calculations</div><div style="font-size:var(--t-sm);color:var(--ink-1);line-height:1.6"><span style="color:var(--accent);font-weight:700">Rolling Form</span> recent-game and season context · <span style="color:var(--accent);font-weight:700">Usage Signals</span> targets, carries, attempts, snaps · <span style="color:var(--accent);font-weight:700">Matchup Ratings</span> shrunk run/pass EPA and success-rate offense vs defense · <span style="color:var(--accent);font-weight:700">EV%</span> calibrated probability at the executable price · <span style="color:var(--accent);font-weight:700">Line Movement</span> opening vs current price snapshots</div></div>
      <div class="card" style="margin-bottom:10px"><div class="card-title">Model Picks</div><div style="font-size:var(--t-sm);color:var(--ink-1);line-height:1.6">Every pick starts with a real posted line, historical hit-rate and price context, then passes through three Gemini review runs before validation. The dashboard tracks provenance, confidence tiers, CLV, and results over time. Treat it as a decision aid, not a promise.</div></div>
      <div class="card" style="margin-bottom:10px"><div class="card-title">Market Edge & Slips</div><div style="font-size:var(--t-sm);color:var(--ink-1);line-height:1.6">The market-edge signal compares historical hit rates to implied odds as one input. Slips combine that signal with model review and recent form.</div></div>
      <div class="card" style="margin-bottom:10px"><div class="card-title">Touchdown Board</div><div style="font-size:var(--t-sm);color:var(--ink-1);line-height:1.6">The touchdown board ranks players by scoring usage, recent role, opponent context, and best-book pricing. It is meant to narrow the field, not force a play.</div></div>
      <div class="card" style="margin-bottom:10px"><div class="card-title">📖 Abbreviations</div><div style="font-size:var(--t-sm);color:var(--ink-1);line-height:1.7">REC — Receptions · REC_YDS — Receiving Yards · REC_TDS — Receiving Touchdowns<br>RUSH_YDS — Rushing Yards · RUSH_TDS — Rushing Touchdowns · CARRIES — Carries · TGT — Targets<br>ANY_TD — Anytime Touchdown · PASS_YDS — Passing Yards · PASS_TDS — Passing Touchdowns<br>COMP — Completions · ATT — Attempts · INT — Interceptions · UD_FP — Underdog Fantasy Points<br>EV% — Expected Value (hit rate minus implied odds) · CLV — Closing Line Value<br>SMASH / STRONG / LEAN — Confidence tiers for tracked recommendations</div></div>
      <div class="card" style="margin-bottom:10px;border:1px solid var(--border-1)"><div class="card-title">🙏 Credits</div><div style="font-size:var(--t-sm);color:var(--ink-1);line-height:1.6"><div>Built by <span style="color:var(--accent);font-weight:700">Stephen Krolikowski</span></div><div>AI review / grading layer (still planned for NFL): <span style="color:var(--accent);font-weight:700">Gemini 3.6 Flash</span> · App: <span style="color:var(--accent);font-weight:700">Claude</span> by Anthropic</div><div>Engine + dashboard fixes with <span style="color:var(--accent);font-weight:700">Codex</span> by OpenAI</div><div>Props: <span style="color:var(--accent);font-weight:700">The Odds API</span> · Data: <span style="color:var(--accent);font-weight:700">nflverse</span></div></div></div>
      <div style="text-align:center;color:var(--ink-quiet);font-size:var(--t-xs);padding:8px 0 20px">For entertainment & research purposes only.</div>
    </div>
  </div>`;
}

function renderMobileNavigation(activeTab){
  const items=[
    ["dashboard","dash","Dash"],
    ["picks","picks","Picks"],
    ["leaders","leaders","Lead"],
    ["entry","entry","Build"],
    ["bestball","dash","BB"],
    ["lookup","lookup","Lookup"],
    ["stats","stats","Model"],
    ["method","info","Info"],
  ];
  return`<div class="tab-bar">${items.map(([tab,iconName,label])=>`
    <button class="tab-btn ${activeTab===tab?"active":""}" onclick="switchTab('${tab}')">${icon(iconName)}<span>${label}</span></button>`).join("")}</div>`;
}

function bindRenderedControls(){
  const bindChange=(id,handler)=>{
    const element=document.getElementById(id);
    if(element)element.addEventListener("change",handler);
  };
  bindChange("metricSel",event=>{st.metric=event.target.value;render()});
  bindChange("lineInput",event=>{st.line=event.target.value;render()});
  bindChange("oppFilter",event=>{st.oppFilter=event.target.value;render()});
  bindChange("vsTeamSel",event=>{st.lkVsTeamId=event.target.value?parseInt(event.target.value):null;fetchLkVsTeam(st.lkPlayer.id,st.lkVsTeamId)});
  bindChange("propsTeamSelect",event=>setPropsTeam(event.target.value));
  bindChange("propsSortSelect",event=>setPropsSort(event.target.value));
  bindChange("propsMinHitSelect",event=>setPropsMinHit(event.target.value));
  bindChange("propsMinEdgeSelect",event=>setPropsMinEdge(event.target.value));
  bindChange("gameMarketSortSelect",event=>setGameMarketSort(event.target.value));

  document.getElementById("themeBtn")?.addEventListener("click",toggleTheme);
  document.getElementById("refreshBtn")?.addEventListener("click",loadAllData);

  const lookupSearch=document.getElementById("lkSearch");
  if(lookupSearch)lookupSearch.addEventListener("input",event=>{
    st.lkQuery=event.target.value;
    clearTimeout(window._lkT);
    window._lkT=setTimeout(()=>searchLkPlayers(event.target.value),300);
  });
  const versusPlayer=document.getElementById("vsPlayerInput");
  if(versusPlayer)versusPlayer.addEventListener("input",event=>{
    clearTimeout(window._vpT);
    window._vpT=setTimeout(()=>searchVsP(event.target.value),300);
  });
  const propsSearch=document.getElementById("propsSearchInput");
  if(propsSearch)propsSearch.addEventListener("input",event=>{st.propsSearch=event.target.value;render()});
}

function researchMetricValue(row,metric){
  const raw=rowField(row,metric,propToLogCol(metric));
  if(raw===null||raw===undefined||String(raw).trim()==="")return null;
  const value=Number(raw);
  return Number.isFinite(value)?value:null;
}

function researchChartLogs(logs,range,opponent,venue,team){
  const matching=logs.filter(row=>(opponent==="ALL"||String(rowField(row,"opp_abbr")).trim().toUpperCase()===opponent)
    &&(venue==="ALL"||nflHomeAwayLabel(row,team).toUpperCase()===venue));
  return range==="SEASON"?matching:matching.slice(0,range==="5"?5:10);
}

function setResearchFilter(key,value){
  if(!["chartRange","chartOpponent","chartVenue"].includes(key))return;
  st[key]=value;
  render();
}

function researchGameDate(row){
  return String(rowField(row,"gameday","game_date")||"Date unavailable");
}

function renderResearchSchedule(){
  const games=(st.schedule||[]).map(row=>({row,start:scheduleRowStartMs(row)}))
    .filter(game=>Number.isFinite(game.start)&&game.start>=Date.now())
    .sort((a,b)=>a.start-b.start).slice(0,16);
  if(!games.length)return "";
  return `<section class="research-schedule" aria-label="Upcoming NFL schedule">${games.map(({row,start})=>{
    const away=rowField(row,"away_abbr"),home=rowField(row,"home_abbr");
    return `<div class="research-schedule-game">${renderTeamLogoStack(away,home)}<div><strong>${esc(away)} @ ${esc(home)}</strong><small>${esc(researchGameDate(row))} · ${esc(entryDisplayTime(new Date(start).toISOString()))}</small></div></div>`;
  }).join("")}</section>`;
}

function renderDashboardPage(){
  const isP=st.mode==="qb";
  const curMetrics=isP?P_METRICS:METRICS;
  const {player,metric,activeTab,oppFilter}=st;
  const metricValue=researchMetricValue;
  const fmtMetric=(value,digits=1)=>Number.isFinite(value)?Number(value).toFixed(digits):"—";
  const card=(label,value,sub="")=>`<div class="analysis-kpi"><div class="analysis-kpi-label">${esc(label)}</div><div class="analysis-kpi-value">${esc(String(value))}</div>${sub?`<div class="research-sample">${esc(sub)}</div>`:""}</div>`;
  const playerRecord=lookupPlayerByName(player)||null;
  const projection=playerRecord?.projection||null;
  const pT=getTonightPlayerRow(player,isP)||playerRecord?.qbSlate||playerRecord?.slate||{};
  const allLogs=getPlayerLogs(player,isP);
  const pProps=nflPlayerProps(player);
  const primaryMarket=nflPrimaryMarket(pProps,isP);
  const availableMetrics=[...new Set([...curMetrics,...pProps.map(p=>normalizePropMetric(rowField(p,"METRIC")))].filter(Boolean))];
  const selectedMetric=availableMetrics.includes(metric)?metric:(primaryMarket?normalizePropMetric(rowField(primaryMarket,"METRIC")):curMetrics[0]);
  const selectedProp=pProps.find(p=>normalizePropMetric(rowField(p,"METRIC"))===selectedMetric)||primaryMarket||null;
  const lineValue=String(st.line!==""&&st.line!==undefined?st.line:rowField(selectedProp||{},"DK_LINE")??"");
  const lineNum=parseFloat(lineValue);
  const metricLabel=nflMetricLabel(selectedMetric);
  const latestPick=getPick(player);
  const matchingPick=latestPick&&normalizePropMetric(rowField(latestPick,"prop_type"))===selectedMetric?latestPick:latestPick;
  const lean=matchingPick?normalizeLeanText(rowField(matchingPick,"lean")):"OVER";
  const flags=getSampleFlags(player,isP);
  const nextGame=getScheduleRow(rowField(pT,"team_abbr"),rowField(pT,"opp_abbr_tonight","opp_abbr"))||lookupNextGame(rowField(pT,"team_abbr"))||{};
  const team=rowField(pT,"team_abbr","team_now","team")||"—";
  const opp=rowField(pT,"opp_abbr_tonight","opp_abbr")||"—";
  const gameTime=gameStartTimeForTeams(team,opp);
  const playerGameMarkets=(st.gameMarkets||[]).filter(row=>{
    const home=String(rowField(row,"HOME_TEAM")||"").trim().toUpperCase();
    const away=String(rowField(row,"AWAY_TEAM")||"").trim().toUpperCase();
    const teamKey=String(team||"").trim().toUpperCase();
    const oppKey=String(opp||"").trim().toUpperCase();
    if(!teamKey||teamKey==="—")return false;
    return (home===teamKey&&away===oppKey) || (home===oppKey&&away===teamKey);
  });
  const matchupStart=scheduleRowStartMs(nextGame);
  const matchupStatus=Number.isFinite(matchupStart)?(matchupStart<=Date.now()?"Locked / started":"Upcoming"):"Start unconfirmed";
  const contextBits=[team,rowField(pT,"pos","position")||"",opp!=="—"?`vs ${opp}`:"",researchGameDate(nextGame),gameTime,matchupStatus].filter(Boolean).join(" · ");
  const teamRow=getTeamRanking(team);
  const oppRow=getTeamRanking(opp);
  const recentLogs=researchChartLogs(allLogs,st.chartRange||"10",st.chartOpponent||"ALL",st.chartVenue||"ALL",team);
  const filteredLogs=oppFilter?allLogs.filter(g=>String(rowField(g,"opp_abbr")).trim().toUpperCase()===oppFilter):allLogs;
  const visibleLogs=st.showFullLog?filteredLogs:filteredLogs.slice(0,10);
  const recentValues=recentLogs.map(g=>metricValue(g,selectedMetric)).filter(Number.isFinite);
  const maxLog=Math.max(1,...recentValues,lineNum||0);
  const barColor=(value)=>{
    if(!Number.isFinite(lineNum))return "var(--accent)";
    const hit=lean==="UNDER"?value<lineNum:value>lineNum;
    const push=value===lineNum;
    return push?"var(--push)":hit?"var(--over)":"var(--under)";
  };
  const bars=recentLogs.length?recentLogs.map(g=>{
    const value=metricValue(g,selectedMetric);
    const height=value===null?0:Math.max(2,Math.round((value/maxLog)*88));
    const week=rowField(g,"week","game_date")||"";
    const oppCell=rowField(g,"opp_abbr")||"";
    const haLabel=nflHomeAwayLabel(g,team);
    const ha=haLabel==="Home"?"vs":haLabel==="Away"?"@":"";
    return `<div class="bar-wrap"><div class="bar-val">${fmtMetric(value,1)}</div><div class="bar" style="height:${height}px;background:${barColor(value)}"></div><div class="bar-date">${esc(String(week).replace(/^202\d-/,""))}</div><div class="bar-date" style="color:var(--ink-muted);margin-top:0">${esc(oppCell?`${ha}${oppCell}`:"")}</div></div>`;
  }).join(""):`<div class="empty" style="padding:18px">No games match these chart filters.</div>`;
  const validValues=rows=>rows.map(row=>metricValue(row,selectedMetric)).filter(Number.isFinite);
  const avg=rows=>{const values=validValues(rows);return values.length?values.reduce((sum,value)=>sum+value,0)/values.length:null};
  const propsHTML=pProps.length
    ?`<div class="analysis-market-list">${pProps.map(p=>{
      const propMetric=normalizePropMetric(rowField(p,"METRIC"));
      const active=propMetric===selectedMetric;
      const bestLine=renderBestBookLine(p,lean);
      const clvLine=renderCurrentClvLine(p,lean);
      return `<div class="analysis-market-row" style="${active?'border-color:var(--accent);background:color-mix(in srgb, var(--accent) 8%, transparent);':''}">
        <div class="analysis-market-name">${esc(nflMetricLabel(propMetric))}</div>
        <div class="analysis-market-line">${esc(rowField(p,"DK_LINE")||"—")}</div>
        <div class="analysis-market-odds"><span class="prop-over">O ${fmtOdds(rowField(p,"OVER_ODDS"))}</span><br><span class="prop-under">U ${fmtOdds(rowField(p,"UNDER_ODDS"))}</span></div>
        <div class="analysis-market-best">${bestLine}${clvLine}${renderPropBestBookBlock(p)}</div>
      </div>`;
    }).join("")}</div>`
    :`<div class="empty" style="padding:20px">
      <div style="font-weight:700;color:var(--ink-1)">No live player props yet.</div>
      <div style="margin-top:6px">${playerGameMarkets.length?"Team-side markets are already live for this matchup below, which is normal in preseason before player props open.":"The board is still waiting on player props for this matchup."}</div>
      ${playerGameMarkets.length?`<div style="margin-top:12px;display:grid;gap:8px">${playerGameMarkets.slice(0,6).map(row=>`<div class="analysis-market-row"><div class="analysis-market-name">${esc(gameMarketTypeLabel(rowField(row,"MARKET_TYPE")))}</div><div class="analysis-market-line">${esc(String(rowField(row,"SELECTION")||"—"))}</div><div class="analysis-market-odds">${fmtOdds(rowField(row,"ODDS"))}</div><div class="analysis-market-best">${esc(String(rowField(row,"BOOK")||"baseline"))}</div></div>`).join("")}</div>`:""}
    </div>`;
  const pickBanner=matchingPick?(()=>{
    const c=normalizeConfidence(rowField(matchingPick,"confidence"));
    const cls=c==="SMASH"?"smash":c==="STRONG"?"strong":"lean";
    const riskText=String(rowField(matchingPick,"injury_context")||"");
    const risk=riskText.toUpperCase().startsWith("LINEUP RISK")?`<div class="lineup-risk-text">${esc(riskText)}</div>`:"";
    return `<div class="analysis-decision ${cls}"><div class="analysis-decision-top"><div><div class="analysis-eyebrow">Current recommendation</div><div class="analysis-decision-call ${lean==="UNDER"?"under":"over"}">${esc(lean)} ${esc(rowField(matchingPick,"line")||rowField(selectedProp||{},"DK_LINE")||"—")}</div><div class="analysis-decision-market">${esc(nflMetricLabel(rowField(matchingPick,"prop_type")||selectedMetric))}</div></div><div class="analysis-decision-tier ${cls}">${esc(c)}</div></div>${rowField(matchingPick,"rationale")?`<div class="analysis-decision-reason">${esc(rowField(matchingPick,"rationale"))}</div>`:""}${risk}</div>`;
  })():"";
  const opponentProfileHTML=oppRow?isP
    ?`<div class="analysis-data-row"><span>Opponent pass offense</span><strong>${teamRankValue(oppRow,"passing_yards","passing_yards_rank",{digits:1,direction:"in NFL"})}</strong></div><div class="analysis-data-row"><span>Opponent rush offense</span><strong>${teamRankValue(oppRow,"rushing_yards","rushing_yards_rank",{digits:1,direction:"in NFL"})}</strong></div>`
    :`<div class="analysis-data-row"><span>Opponent rush defense</span><strong>${teamRankValue(oppRow,"rushing_yards","rushing_yards_rank",{digits:1,direction:"allowed"})}</strong></div><div class="analysis-data-row"><span>Opponent pass defense</span><strong>${teamRankValue(oppRow,"passing_yards","passing_yards_rank",{digits:1,direction:"allowed"})}</strong></div>`
    :`<div class="empty" style="padding:12px 0">Opponent team profile not loaded yet.</div>`;
  const summaryStrip=(isP?["PASS_YDS","PASS_TDS","COMP","RUSH_YDS"]:["REC","REC_YDS","TGT","RUSH_YDS"]).map(m=>{
    const values=allLogs.map(row=>metricValue(row,m)).filter(Number.isFinite);
    return card(nflMetricLabel(m),fmtMetric(values.length?values.reduce((sum,value)=>sum+value,0)/values.length:null),`Avg · n=${values.length}`);
  }).join("");
  const sampleCard=(label,rows)=>card(label,fmtMetric(avg(rows)),`n=${validValues(rows).length}`);
  const seasons=[...new Set(allLogs.map(row=>String(rowField(row,"season")).trim()))];
  const historyLabel=seasons.length===1&&seasons[0]?"Season":"Loaded history";
  const statStrip=[sampleCard(historyLabel,allLogs),sampleCard("L10",allLogs.slice(0,10)),sampleCard("L5",allLogs.slice(0,5)),sampleCard("Last",allLogs.slice(0,1))].join("");
  const h2hLogs=allLogs.filter(row=>String(rowField(row,"opp_abbr")).trim().toUpperCase()===String(opp).toUpperCase());
  const miniBars=items=>{
    const max=Math.max(1,...items.map(([,rows])=>avg(rows)||0));
    return `<div class="mini-bars-container">${items.map(([label,rows],index)=>{
      const value=avg(rows);
      return `<div class="mini-bar-wrap">${value===null?"":`<div class="mini-bar" style="height:${Math.max(0,value/max*60)}px;background:${index?"var(--accent)":"var(--push)"}"></div>`}<div class="mini-bar-label">${esc(label)}</div><div class="mini-bar-val">${fmtMetric(value)}</div><div class="research-sample">n=${validValues(rows).length}</div></div>`;
    }).join("")}</div>`;
  };
  const splitsHTML=`<section class="research-splits"><div class="split-card"><div class="analysis-section-title">H2H vs ${esc(opp)}</div>${miniBars([["H2H",h2hLogs],[historyLabel,allLogs]])}</div><div class="split-card"><div class="analysis-section-title">Home / Away</div>${miniBars([["Home",allLogs.filter(row=>nflHomeAwayLabel(row,team)==="Home")],["Away",allLogs.filter(row=>nflHomeAwayLabel(row,team)==="Away")]])}</div><p class="analysis-section-meta">Loaded history; missing values and unknown venues excluded.</p></section>`;
  const opps=[...new Set(allLogs.map(g=>String(rowField(g,"opp_abbr")).trim().toUpperCase()).filter(Boolean))].sort();
  const chartSelect=(label,key,options)=>`<label>${label}<select aria-label="Chart ${label.toLowerCase()}" onchange="setResearchFilter('${key}',this.value)">${options.map(([value,text])=>`<option value="${esc(value)}" ${(st[key]||(key==="chartRange"?"10":"ALL"))===value?"selected":""}>${esc(text)}</option>`).join("")}</select></label>`;
  const chartControls=chartSelect("Range","chartRange",[["5","Last 5"],["10","Last 10"],["SEASON","All loaded"]])+chartSelect("Opponent","chartOpponent",[["ALL","All opponents"],...opps.map(o=>[o,o])])+chartSelect("Venue","chartVenue",[["ALL","Home + away"],["HOME","Home"],["AWAY","Away"]]);
  const oppOpts=`<option value="">All Opponents</option>`+opps.map(o=>`<option value="${esc(o)}" ${oppFilter===o?"selected":""}>${esc(o)}</option>`).join("");
  const logRows=visibleLogs.map(g=>{
    const value=metricValue(g,selectedMetric);
    const outcome=Number.isFinite(lineNum)&&value!==null?(lean==="UNDER"?value<lineNum:value>lineNum):null;
    const cls=outcome===null?"":outcome?"hit":value===lineNum?"push":"miss";
    return `<tr><td>${esc(String(rowField(g,"week","game_date")||"—"))}</td><td>${esc(rowField(g,"opp_abbr")||"—")}</td><td>${esc(nflHomeAwayLabel(g,team))}</td><td class="${cls}">${fmtMetric(value,1)}</td><td>${fmtMetric(metricValue(g,"UD_FP"),1)}</td><td>${fmtMetric(metricValue(g,isP?"PASS_TDS":"ANY_TD"),1)}</td></tr>`;
  }).join("");
  const lastUpdated=rowField(selectedProp||{},"LAST_UPDATED")||rowField(pT,"LAST_UPDATED")||"—";

  return `<div id="pg-dash" class="page ${activeTab==="dashboard"?"active":""}">
    ${renderResearchSchedule()}
    ${player?`<div class="analysis-shell">
      <header class="analysis-hero">
        <div class="analysis-hero-top">
          <div class="analysis-player-identity">
            ${renderPlayerHeadshot(player,{size:"hero"})}
            <div>
              <div class="analysis-player">${esc(player)}</div>
              <div class="analysis-context">${esc(contextBits||"Team and matchup loading")}</div>
            </div>
          </div>
          <div class="analysis-focus">
            <div class="analysis-focus-label">${esc(nflMetricLabel(selectedMetric))} · research line</div>
            <div class="analysis-focus-value">${esc(lineValue||"Not set")}</div>
          </div>
        </div>
        <div class="analysis-kpis">${summaryStrip}</div>
      </header>
      <div class="analysis-layout research-grid">
          <section class="analysis-section research-chart-panel">
            <div class="analysis-section-head"><div class="analysis-section-title">Game chart · ${esc(nflMetricLabel(selectedMetric))}</div></div>
            <div class="research-controls">${chartControls}</div>
            <p class="analysis-section-meta">${recentLogs.length} matching games of ${allLogs.length} loaded · n=${recentValues.length}. Chart filters only.</p>
            <div class="analysis-chart"><div class="bar-chart">${bars}</div>${Number.isFinite(lineNum)?`<div class="line-indicator">Reference line ${lineNum}</div>`:""}</div>
          </section>
          <section class="analysis-section research-averages-panel"><div class="analysis-section-title">Averages</div><div class="research-averages">${statStrip}</div><p class="analysis-section-meta">${historyLabel==="Season"?esc(seasons[0]):"Loaded history"} · ${esc(metricLabel)} · unfiltered</p></section>
          ${splitsHTML}
          <section class="analysis-rail-section research-matchup">
            <div class="analysis-rail-title">Matchup · Vegas</div>
            <div class="analysis-rail-heading">${esc(team)} vs ${esc(opp)}</div>
            <div class="analysis-rail-sub">${esc(researchGameDate(nextGame))} · ${esc(gameTime||"Time TBD")} · ${esc(rowField(nextGame,"stadium","venue_name","venue")||"Venue TBD")}</div>
            <div style="margin-top:8px">
              <div class="analysis-data-row"><span>Spread</span><strong>${esc(rowField(nextGame,"spread_line","spread")??"—")}</strong></div>
              <div class="analysis-data-row"><span>Total</span><strong>${esc(rowField(nextGame,"total_line","over_under")??"—")}</strong></div>
              <div class="analysis-data-row"><span>Status</span><strong>${esc(matchupStatus)}</strong></div>
            </div>
          </section>
      </div>
      <section class="analysis-section research-markets"><div class="analysis-section-head"><div class="analysis-section-title">Sportsbook markets</div><div class="analysis-section-meta">Captured snapshot, not a live availability claim</div></div>${propsHTML}</section>
      <details class="research-context-details"><summary>Opponent and player context</summary>
          <section class="analysis-rail-section"><div class="analysis-rail-title">Opponent profile</div>${opponentProfileHTML}</section>
          <section class="analysis-rail-section">
            <div class="analysis-rail-title">Player context</div>
            <div class="analysis-data-row"><span>Position</span><strong>${esc(rowField(pT,"pos","position")||rowField(projection||{},"position")||"—")}</strong></div>
            <div class="analysis-data-row"><span>Team baseline</span><strong>${teamRow?teamRankValue(teamRow,isP?"passing_yards":"rushing_yards",isP?"passing_yards_rank":"rushing_yards_rank",{digits:1,direction:"in NFL"}):"—"}</strong></div>
            <div class="analysis-data-row"><span>Flags</span><strong>${flags.returning?"Returning":flags.limited?"Limited sample":"Stable"}</strong></div>
          </section>
      </details>
      ${pickBanner?`<section class="analysis-section">${pickBanner}</section>`:""}
      <section class="analysis-game-log">
        <div class="analysis-section-head"><div><div class="analysis-section-title">Game log · ${st.showFullLog?"Full history":"Recent sample"}</div><div class="analysis-section-meta">${filteredLogs.length} matching game${filteredLogs.length===1?"":"s"} loaded</div></div></div>
        <div class="log-controls"><label for="oppFilter">Opponent</label><select id="oppFilter">${oppOpts}</select>${filteredLogs.length>10?`<button class="log-expand-btn" onclick="toggleFullLog()">${st.showFullLog?"Show recent sample":`Show full history (${filteredLogs.length})`}</button>`:""}</div>
        <div class="log-table-wrap"><table><thead><tr><th>WEEK</th><th>OPP</th><th>HOME/AWAY</th><th>${esc(nflMetricLabel(selectedMetric))}</th><th>${esc(nflMetricLabel("UD_FP"))}</th><th>${esc(nflMetricLabel(isP?"PASS_TDS":"ANY_TD"))}</th></tr></thead><tbody>${logRows||`<tr><td colspan="6" style="text-align:center;color:var(--ink-muted)">No logs available for this filter.</td></tr>`}</tbody></table></div>
      </section>
    </div>`:`<div class="empty" style="padding:70px 20px">Select a player above to open the NFL analysis workspace.</div>`}
    <div class="timestamp">As of: ${fmtNowEastern()} · Last Refreshed: ${esc(String(lastUpdated||"—"))}</div>
    <div class="timestamp" style="color:var(--border-1);font-size:var(--t-xs);padding-top:0">NFL analysis workspace rebuilt for live props, projections, and recent game logs.</div>
  </div>`;
}

function render(){
  var picksHTML="";
  const focus=saveFocus();
  const app=document.getElementById("app");
  if(st.loading){app.innerHTML=`<div class="field-loader" role="status" aria-live="polite"><div class="field-loader-mark" aria-hidden="true"><div class="field-loader-grid"></div><div class="field-loader-route"></div><div class="field-loader-spiral"></div><span class="field-loader-pylon left-top"></span><span class="field-loader-pylon left-bottom"></span><span class="field-loader-pylon right-top"></span><span class="field-loader-pylon right-bottom"></span></div><div class="field-loader-title">Loading the slate</div><div class="field-loader-copy">Scheming up the next Philly Special…</div></div>`;return}
  if(st.error){app.innerHTML=`<div class="error">⚠️ ${st.error}<br><br><span style="color:var(--ink-muted);font-size:var(--t-sm)">Make sure your Google Sheet is set to "Anyone with the link can view"</span></div>`;return}

  const isP=st.mode==="qb";
  const curMetrics=isP?P_METRICS:METRICS;
  const {player,metric,activeTab}=st;
  const curTonight=isP?st.pTonight:st.tonight;
  const metricOpts=curMetrics.map(m=>`<option value="${m}" ${m===metric?"selected":""}>${m}</option>`).join("");

  // === PICKS TAB ===
  const convergenceHTML=renderConvergenceHTML();
  picksHTML="";
  if(st.picksView==="shortlist"){
    picksHTML=renderShortlistPicksView();
  }else if(st.picksView==="bets"){
    picksHTML=renderBetsBoardView(convergenceHTML);
  }else if(st.picksView==="slips"){
    picksHTML=renderSlipsBoardView(convergenceHTML);
  }else if(st.picksView==="picks"){
    picksHTML=renderModelPicksView(convergenceHTML,{
      sourceNote:st.weeklyPicksAvailable
        ?"The weekly board separates shortlisted selections from research-only candidates."
        :"Picks_Weekly is unavailable, so this is temporarily showing the next game-day board."
    });
  }else if(st.picksView==="daily"){
    picksHTML=renderDailyPicksView(convergenceHTML);
  }else if(st.picksView==="survivor"){
    picksHTML=renderSurvivorView();
  }else if(st.picksView==="history"){
    picksHTML=renderPickHistoryView();
  }else if(st.picksView==="markets"){
    picksHTML=renderGameMarketsOnlyView();
  }else if(st.picksView==="dingers"){
    picksHTML=renderDingerBoardView(convergenceHTML);
  }else if(st.picksView==="ks"){
    picksHTML=renderKsBoardView(convergenceHTML);
  }else if(st.picksView==="streaks"){
    picksHTML=renderStreaksBoardView(convergenceHTML);
  }else if(st.picksView==="draft"){
    picksHTML=renderDraftBoardView(convergenceHTML);
  }else{
    picksHTML=renderPropExplorerView();
  }

  const showCtrl=activeTab==="dashboard";
  app.innerHTML=`
  ${renderAppHeader({activeTab,showCtrl,player,metricOpts,curTonight})}
  ${renderDataWarnings()}
  ${renderWeekOneLaunchNote(activeTab)}

  ${renderDashboardPage()}

  ${renderPicksPage(activeTab,picksHTML)}

  <div id="pg-stats" class="page ${activeTab==="stats"?"active":""}">${renderStatsView()}</div>
  <div id="pg-leaders" class="page ${activeTab==="leaders"?"active":""}">${renderLeadersView()}</div>
  <div id="pg-entry" class="page ${activeTab==="entry"?"active":""}">${renderGameEntryView()}</div>
  <div id="pg-bestball" class="page ${activeTab==="bestball"?"active":""}">${renderBestBallView()}</div>

  ${renderLookupPage(activeTab)}

  ${renderMethodPage(activeTab)}

  ${renderMobileNavigation(activeTab)}`;

  bindRenderedControls();
  applyTheme();
  restoreFocus(focus);
}

async function searchLkPlayers(q){
  st.lkQuery=q;
  st.lookupError="";
  st.lkResults=lookupSearchResults(q);
  render();
}
function pickLkPlayer(i){
  const result=st.lkResults[i];
  if(!result)return;
  st.lkQuery=result.kind==="team"?result.abbr:result.name;
  st.lkResults=[];
  st.lkSubTab="career";
  st.lkCareer=null;
  st.lkYby=null;
  st.lkVsTeamStats=null;
  st.lkVsPlayerStats=null;
  st.lkVsPlayerId=null;
  st.lkVsPlayerName="";
  st.lkVsTeamId=null;
  if(result.kind==="team"){
    st.lkSelectionType="team";
    st.lkTeam=result;
    st.lkPlayer=null;
  }else{
    st.lkSelectionType="player";
    st.lkPlayer=result;
    st.lkTeam=null;
    st.lkPlayerType=String(result.pos||"").toUpperCase()==="QB"?"qb":"skill";
    if(st.lkPlayerType==="qb"){
      st.mode="qb";
      st.metric="PASS_YDS";
    }else{
      st.mode="skill";
      st.metric="REC";
    }
    st.player=result.name;
  }
  render();
}
async function fetchLkCareer(id){
  st.lkLoading.career=false;
  st.lkCareer=null;
  st.lkYby=null;
}
async function fetchLkVsTeam(id,teamId){
  st.lkLoading.vsTeam=false;
  st.lkVsTeamStats=[];
}
function combSplits(splits){
  const t={};const keys=["gamesPlayed","atBats","hits","doubles","triples","homeRuns","rbi","runs","stolenBases","baseOnBalls","strikeOuts","totalBases","plateAppearances","hitByPitch","sacFlies","wins","losses","gamesStarted","inningsPitched"];
  const stats=splits.map(s=>s.stat);for(const k of keys){const s=stats.reduce((a,s)=>a+(parseFloat(s[k])||0),0);if(s>0)t[k]=s}
  if(t.atBats>0){t.avg=(t.hits/t.atBats).toFixed(3);t.slg=((t.totalBases||0)/t.atBats).toFixed(3)}
  const pa=t.plateAppearances||(t.atBats+(t.baseOnBalls||0)+(t.hitByPitch||0)+(t.sacFlies||0));
  if(pa>0){t.obp=((t.hits+(t.baseOnBalls||0)+(t.hitByPitch||0))/pa).toFixed(3);t.ops=(parseFloat(t.obp||0)+parseFloat(t.slg||0)).toFixed(3)}
  return t;
}
async function searchVsP(q){st.lkVsPlayerResults=[];render()}
function pickVsP(id,name){st.lkVsPlayerId=null;st.lkVsPlayerName="";st.lkVsPlayerResults=[]}
async function fetchLkVsPlayer(pid,oid){st.lkLoading.vsPlayer=false;st.lkVsPlayerStats=null}
function switchLkSub(t){st.lkSubTab=t;if(t==="vsTeam")st.lkVsTeamStats=null;render()}

async function loadTeams(){
  return fetchOptionalSheet("Teams","Team metadata is unavailable.");
}

function loadAllData(){
  st.loading=true;st.error=null;st.dataWarnings=[];st.lookupError="";resetDerived();render();
  Promise.all([
  loadTeams(),
  fetchOptionalSheet("Slate_Skill","The skill-player pool is unavailable."),
  fetchOptionalSheet("Skill_Game_Logs","Recent skill-player history is unavailable."),
  fetchOptionalSheet("Home_Away_Splits"),
  fetchOptionalSheet("Venue_Weather"),
  fetchOptionalSheet("Slate_QB"),
  fetchOptionalSheet("Schedule"),
  fetchOptionalSheet("Starting_QBs","Starting quarterbacks are unavailable."),
  fetchOptionalSheet("QB_Game_Logs","Recent quarterback history is unavailable."),
  fetchOptionalSheet("QB_Home_Away"),
  fetchSheet("Picks_Weekly")
    .then(rows=>({available:true,rows}))
    .catch(error=>{reportNonFatal("Picks_Weekly unavailable; using the next game-day board as a temporary weekly fallback.",error,"Week 1 board is unavailable; showing the next game-day board.");return{available:false,rows:[]}}),
  fetchSheet("Picks_Current")
    .then(rows=>({available:true,rows}))
    .catch(error=>{reportNonFatal("Picks_Current unavailable; using Daily_Picks history fallback.",error,"Current model picks are unavailable; showing the latest history snapshot.");return{available:false,rows:[]}}),
  fetchOptionalSheet("Daily_Picks"),
  fetchOptionalSheet("Player_Props","Sportsbook markets are unavailable."),
  fetchOptionalSheet("All_Books_Props"),
  fetchOptionalSheet("Game_Markets"),
  fetchOptionalSheet("Team_Rankings"),
  fetchOptionalSheet("Projections","Season projections are unavailable."),
  fetchOptionalSheet("Pick_Performance"),
  fetchOptionalSheet("Pick_Performance_Snapshots")
]).then(async ([teams,tonight,logs,splits,weather,qbSlateRows,schedule,pTonight,pLogs,pSplits,weeklyPickSource,currentPickSource,picksHistory,props,allBooksProps,gameMarkets,teamRankings,projections,pickPerformance,pickPerformanceSnaps])=>{
  st.comparisonPerformance=normalizeKeys(cleanRows(await fetchOptionalSheet("Comparison_Performance").catch(()=>[])));
  resetDerived();
  st.teams=normalizeKeys(cleanRows(teams||[]));
  st.tonight=normalizeKeys(cleanRows(tonight));
  st.gameLogs=normalizeKeys(cleanRows(logs));
  st.splits=normalizeKeys(cleanRows(splits));
  st.weather=normalizeKeys(cleanRows(weather));
  st.qbSlateRows=normalizeKeys(cleanRows(qbSlateRows));
  st.schedule=normalizeKeys(cleanRows(schedule));
  // Slate_QB is the roster-backed QB pool that powers Draft. Starting_QBs is
  // supplemental and often empty before confirmations arrive, so it cannot be
  // the primary source for the quarterback board.
  st.pTonight=st.qbSlateRows.length
    ?st.qbSlateRows
    :normalizeKeys(cleanRows(pTonight));
  st.pGameLogs=normalizeKeys(cleanRows(pLogs));
  st.pSplits=normalizeKeys(cleanRows(pSplits));
  const normalizePickRows=rows=>normalizeKeys(cleanRows(rows||[])).map(p=>({
    ...p,
    player: cleanName(rowField(p,"player","PLAYER_NAME")),
    prop_type: normalizePropMetric(rowField(p,"prop_type","METRIC")),
    lean: normalizeLeanText(rowField(p,"lean")),
    confidence: normalizeConfidence(rowField(p,"confidence")),
    DATE: normalizeDate(rowField(p,"DATE")),
    RUN_NUMBER: toNum(rowField(p,"RUN_NUMBER"))
  }));
  const normalizedWeeklyPicks=normalizePickRows(weeklyPickSource.rows);
  const normalizedCurrentPicks=normalizePickRows(currentPickSource.rows);
  st.picksHistory=normalizePickRows(picksHistory);
  st.weeklyPicksAvailable=!!weeklyPickSource.available;
  st.currentPicksAvailable=!!currentPickSource.available;
  st.weeklyPicks=weeklyPickSource.available?normalizedWeeklyPicks:normalizedCurrentPicks;
  st.picks=currentPickSource.available?normalizedCurrentPicks:st.picksHistory;
  console.log(
    `📍 Picks source: ${weeklyPickSource.available?"Picks_Weekly":"Picks_Current fallback"} / `+
    `${currentPickSource.available?"Picks_Current":"Daily_Picks fallback"} `+
    `(${st.weeklyPicks.length} weekly, ${st.picks.length} daily, ${st.picksHistory.length} history)`
	  );
	  st.props=normalizeKeys(cleanRows(props));
	  st.allBooksProps=normalizeKeys(cleanRows(allBooksProps||[]));
	  st.gameMarkets=normalizeKeys(cleanRows(gameMarkets||[]));
	  const teamRankingRows=normalizeKeys(cleanRows(teamRankings||[]));
	  const teamRankingKeys=new Set(Object.keys(teamRankingRows[0]||{}).map(canonicalFieldKey));
	  // NFL team aggregates. The MLB baseline checked for off_k_pct/pit_hr9 here,
	  // which no football tab will ever have — it silently zeroed the tab.
	  const hasTeamRankingSchema=['team_abbr','passing_yards','rushing_yards'].every(key=>teamRankingKeys.has(key));
	  st.teamRankings=hasTeamRankingSchema?teamRankingRows:[];
	  if(teamRankingRows.length&&!hasTeamRankingSchema)console.warn('⚠️ Team_Rankings is not populated yet; ignoring GViz fallback data.');
	  st.projections=normalizeKeys(cleanRows(projections||[]));
	  st.pickPerformance=normalizeKeys(cleanRows(pickPerformance||[]));
	  st.pickPerformanceSnaps=normalizeKeys(cleanRows(pickPerformanceSnaps||[]));
	  const DASHBOARD_EXPECTS = {
	    Teams: ['team_abbr', 'team_name', 'team_logo_espn'],
	    Slate_Skill: ['player_name', 'team_abbr', 'opp_abbr', 'pos',
	                  'targets', 'target_share', 'snap_pct', 'fantasy_points_ppr'],
	    Slate_QB: ['player_name', 'team_abbr', 'opp_abbr',
	               'attempts', 'passing_yards', 'passing_tds'],
	    Picks_Weekly: ['DATE', 'RUN_NUMBER', 'player', 'prop_type', 'line', 'lean',
	                  'confidence', 'rationale', 'HIT'],
	    Picks_Current: ['DATE', 'RUN_NUMBER', 'player', 'prop_type', 'line', 'lean',
	                  'confidence', 'rationale', 'HIT'],
	    Daily_Picks: ['DATE', 'RUN_NUMBER', 'player', 'prop_type', 'line', 'lean',
	                  'confidence', 'rationale', 'HIT'],
	    Player_Props: ['PLAYER_NAME', 'METRIC', 'DK_LINE', 'OVER_ODDS', 'UNDER_ODDS'],
	    All_Books_Props: ['PLAYER_NAME', 'METRIC', 'LINE', 'BOOK', 'OVER_ODDS', 'UNDER_ODDS'],
	    Game_Markets: ['GAME', 'MARKET_TYPE', 'SELECTION', 'LINE', 'ODDS'],
	    Team_Rankings: ['team_abbr', 'passing_yards', 'rushing_yards'],
	  };
	  const _schemaSources = {
        Teams: st.teams,
	    Slate_Skill: st.tonight,
	    Picks_Weekly: st.weeklyPicks,
	    Picks_Current: normalizedCurrentPicks,
	    Daily_Picks: st.picksHistory,
	    Player_Props: st.props,
	    All_Books_Props: st.allBooksProps,
	    Game_Markets: st.gameMarkets,
	    Slate_QB: st.qbSlateRows,
	    Team_Rankings: st.teamRankings,
	  };
	  const _schemaIssues = [];
	  for (const [sheet, expectedCols] of Object.entries(DASHBOARD_EXPECTS)) {
	    const rows = _schemaSources[sheet];
	    if (!rows || !rows.length) continue;
	    const actualCols = new Set(Object.keys(rows[0]));
	    const missing = expectedCols.filter(c => !actualCols.has(c));
	    if (missing.length) _schemaIssues.push(`${sheet}: missing [${missing.join(', ')}]`);
	  }
	  if (_schemaIssues.length) {
	    console.warn('⚠️ SCHEMA DRIFT DETECTED:');
	    _schemaIssues.forEach(i => console.warn('  ' + i));
	  } else {
	    console.log('✅ Dashboard schema audit: all expected columns present');
	  }
	  st.dataVersion+=1;
  syncDraftSlateSelection();
  st.latestPickDate=getLatestPickDate();
  const latestPickRun=getLatestPickRun();
  const latestPicks=st.latestPickDate?st.picks.filter(p=>normalizeDate(rowField(p,"DATE"))===st.latestPickDate&&toNum(rowField(p,"RUN_NUMBER"))===latestPickRun):[];
  st.pickGuard=getPickGuard(st.latestPickDate,latestPicks.length);
  st.loading=false;st.loadedAt=new Date().toLocaleTimeString();

  st.mode="skill";st.metric="REC";
  st.player=firstValidPlayer(st.tonight);

  if(!st.player&&st.pTonight.length>0){
    st.mode="qb";st.metric="PASS_YDS";
    st.player=firstValidPlayer(st.pTonight);
  }

  console.log(`🚀 Dashboard loaded — mode:${st.mode}, player:"${st.player}"`);
  console.log(`   Batters: ${st.tonight.length}, Logs: ${st.gameLogs.length}, Pitchers: ${st.pTonight.length}`);
  console.log(`   Props: ${st.props.length}, Picks: ${st.picks.length}, Weather: ${st.weather.length}`);
  console.log(`   Team rankings: ${st.teamRankings.length}`);
  if(st.pickGuard)console.warn(`⚠️ ${st.pickGuard.text}`);
  if(st.tonight.length>0)console.log(`   Skill player row 0 keys:`,Object.keys(st.tonight[0]).slice(0,8));
  if(st.pTonight.length>0)console.log(`   QB row 0 keys:`,Object.keys(st.pTonight[0]).slice(0,8));
  // JSON.stringify(undefined) returns undefined, not a string, so .slice()
  // throws on an empty slate. Only reachable when no rows loaded at all —
  // which is exactly when you most need the diagnostics to survive.
  if(!st.player){
    if(st.tonight.length)console.error(`❌ NO DEFAULT PLAYER FOUND. Skill player row 0:`,JSON.stringify(st.tonight[0]).slice(0,200));
    else console.error("❌ NO DEFAULT PLAYER FOUND — Slate_Skill returned no rows.");
  }
  if(!st.gameLogs.length)console.warn("⚠️ Skill_Game_Logs unavailable — dashboard loaded without game log history.");
  if(!st.tonight.length)console.warn("⚠️ Slate_Skill unavailable — dashboard loaded without skill-player rows.");
  if(!st.tonight.length&&!st.pTonight.length&&!st.props.length&&!st.picks.length){
    st.error="Could not load NFL dashboard data. Google returned no usable rows for the current dashboard sheets — has the engine run since the tab contract changed?";
  }
  render();
}).catch(err=>{
  console.error("❌ Load failed:",err);
  st.loading=false;
  st.error=err?.message?.startsWith("Sheet load failed:")?`Could not load required NFL sheet: ${err.message.replace("Sheet load failed: ","")}.`:"Could not load NFL dashboard data. A required sheet request failed.";
  render();
});
}
loadAllData();
