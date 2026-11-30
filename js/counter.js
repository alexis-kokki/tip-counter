'use strict';

function selectDay(d){if(!validDate(d))return;if((state.pending||state.zeroSelected)&&d!==state.day){alert('Επιβεβαίωσε ή μηδένισε πρώτα το προσωρινό ποσό.');return}month=d.slice(0,7);update({day:d})}

function add(c){if(Number.isSafeInteger(c))update({pending:c===0?0:Math.max(0,state.pending+c),zeroSelected:c===0})}

function custom(){let c=parse($('custom').value);if(c)add(c);else alert('Εισάγετε έγκυρο ποσό.')}

function confirmTip(){if(!state.pending&&!state.zeroSelected)return;let r={id:crypto.randomUUID(),day:state.day,time:time(),customer:next(state.day),cents:state.pending,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};update({records:[...state.records,r],pending:0,zeroSelected:false})}

function history(rs){return rs.length?[...rs].sort((a,b)=>b.day.localeCompare(a.day)||b.customer-a.customer).map(r=>'<div class="record"><span>Πελάτης '+r.customer+' · '+r.time+'<br><b>'+money(r.cents)+'</b></span><button data-edit="'+r.id+'">Επεξεργασία</button><button data-delete="'+r.id+'">Διαγραφή</button></div>').join(''):'<small>Δεν υπάρχουν καταχωρίσεις.</small>'}

function metrics(rs){return '<section class="center"><small>Συνολικά φιλοδωρήματα</small><div class="big">'+money(sum(rs))+'</div><div>'+rs.length+' πελάτες · Μέσο tip '+money(rs.length?sum(rs)/rs.length:0)+'</div><small>Με tip: '+(rs.length?Math.round(rs.filter(r=>r.cents>0).length/rs.length*100):0)+'% · Μέσο θετικό tip '+money(rs.some(r=>r.cents>0)?sum(rs)/rs.filter(r=>r.cents>0).length:0)+'</small></section>'}

function entry(){let rs=state.records.filter(r=>r.day===state.day);return '<input type="date" id="day" value="'+state.day+'">'+metrics(rs)+'<section><h2>Νέος πελάτης '+next(state.day)+'</h2><small>Προσωρινό ποσό</small><div class="big">'+money(state.pending)+'</div><div class="grid">'+state.buttons.map(c=>'<button data-add="'+c+'">+'+money(c)+'</button>').join('')+'<button data-add="0" class="'+(state.zeroSelected?'selected':'')+'">0,00 €</button></div><div class="row" style="margin-top:12px"><input id="custom" inputmode="decimal" placeholder="Άλλο ποσό"><button id="addCustom">Προσθήκη</button></div><button class="primary" id="confirm" '+(!state.pending&&!state.zeroSelected?'disabled':'')+'>Επιβεβαίωση '+money(state.pending)+'</button><button style="width:100%;margin-top:8px" id="reset">Μηδενισμός</button></section><section><h2>Ιστορικό πελατών</h2>'+history(rs)+'</section>'}
