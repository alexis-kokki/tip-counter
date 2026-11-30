'use strict';

function download(name,data,type){let a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}

function csv(rs){download('tips.csv','\uFEFFΗμερομηνία;Ώρα;Πελάτης;Ποσό EUR\n'+rs.map(r=>[r.day,r.time,r.customer,(r.cents/100).toFixed(2).replace('.',',')].join(';')).join('\n'),'text/csv;charset=utf-8')}

function settings(){return '<section><h2>Ρυθμίσεις</h2><button id="theme">Εναλλαγή εμφάνισης</button><p>Κουμπιά ποσών (€)</p><input id="presets" value="'+state.buttons.map(c=>(c/100).toFixed(2)).join(' ')+'"><button id="savePresets">Αποθήκευση</button><button id="defaultPresets">Επαναφορά</button></section><section><h2>Αντίγραφα ασφαλείας</h2><p>'+state.records.length+' εγγραφές</p><p>Τελευταία εξαγωγή: '+(state.lastBackup||'—')+'</p><button id="csv">CSV</button> <button id="backup">JSON backup</button><p>Εισαγωγή JSON</p><input id="import" type="file" accept=".json,application/json"><p>Η διαγραφή δεδομένων του browser μπορεί να διαγράψει τις εγγραφές.</p><button id="wipe">Διαγραφή όλων</button></section><section><h2>Εγκατάσταση</h2><button id="install">Εγκατάσταση εφαρμογής</button><p>Chrome → μενού ⋮ → Προσθήκη στην αρχική οθόνη.</p></section>'}
