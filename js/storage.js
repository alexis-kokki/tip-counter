'use strict';

const $=id=>document.getElementById(id), key='tip-counter-v1';

const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Athens',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());

const time=()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Athens',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());

let state={records:[],pending:0,zeroSelected:false,day:today(),light:false,buttons:[10,20,50,100,200],lastBackup:''};

try{const saved=localStorage.getItem(key);if(saved)state={...state,...JSON.parse(saved)};if(!state.pending&&!state.zeroSelected)state.day=today()}catch(e){$('status').textContent='Πρόβλημα ανάγνωσης αποθήκευσης.'}

let tab='entry',month=state.day.slice(0,7),filter='week',from=today(),to=today(),editing=null,installPrompt=null;

const money=c=>(c/100).toLocaleString('el-GR',{style:'currency',currency:'EUR'});

const sum=a=>a.reduce((s,r)=>s+r.cents,0);

const parse=s=>{s=String(s).trim().replace(',','.');return /^\d+(\.\d{1,2})?$/.test(s)&&Number(s)<=100000?Math.round(Number(s)*100):0};

const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!isNaN(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;

const dateShift=(d,n)=>{let x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};

const next=(d,rs=state.records)=>Math.max(0,...rs.filter(r=>r.day===d).map(r=>r.customer))+1;

function save(s){try{localStorage.setItem(key,JSON.stringify(s));state=s;return true}catch(e){alert('Η αποθήκευση απέτυχε. Τα δεδομένα δεν άλλαξαν.');return false}}

function update(p){if(save({...state,...p}))render()}
