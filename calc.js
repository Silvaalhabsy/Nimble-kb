(()=>{const L=['1/4','1/3','1/2',...Array.from({length:20},(_,i)=>String(i+1))];
const T='12,9,7,3,1d4+1,9|15,11,8,5,1d6+2,9|18,15,11,7,1d6+3,10|26,20,16,11,2d8+2,10|34,27,20,13,2d8+4,11|41,33,25,15,2d8+6,11|49,39,29,18,2d8+9,12|58,46,35,19,2d8+10,12|68,54,41,21,2d8+12,13|79,63,47,24,3d8+10,13|91,73,55,26,3d8+12,14|104,83,62,28,4d8+10,14|118,94,71,30,4d8+12,15|133,106,80,33,5d8+11,15|149,119,89,35,5d8+13,16|166,132,100,38,6d8+11,16|184,147,110,40,6d8+13,17|203,162,122,43,7d8+11,17|223,178,134,45,7d8+13,18|244,195,146,48,8d8+12,18|266,213,160,50,8d8+14,19|289,231,173,52,9d8+12,19|313,250,189,54,9d8+13,20'.split('|').map(s=>s.split(','));
const box=document.createElement('details');box.innerHTML=`<summary>Monster calculator</summary><form id="cf">
<label>Type<select id="ct"><option>Basic</option><option>Legendary</option></select></label>
<label>Name<input id="cn" placeholder="Monster name"></label>
<label>Level (basic monster, or party level if legendary)<select id="cl">${L.map(x=>`<option${x=='1'?' selected':''}>${x}</option>`).join('')}</select></label>
<label>Armor<select id="ca"><option value="0">None</option><option value="1">Medium</option><option value="2">Heavy</option></select></label>
<label>Special abilities (each lowers HP one step, basic only)<input id="cs" type="number" min="0" value="0"></label>
<p id="co"></p><button type="button" id="cv">Save as entry</button></form>
<form><p>Encounter check (basic monsters)</p><label>Heroes<input id="eh" type="number" min="1" value="4"></label><label>Hero level<input id="el" type="number" min="1" value="1"></label><label>Monster levels, comma separated<input id="em" placeholder="1/3, 1/3, 2"></label><p id="eo"></p></form>`;
document.querySelector('#tools').before(box);const g=id=>document.getElementById(id);let out;
function calc(){const lv=g('cl').value,a=+g('ca').value;
if(g('ct').value=='Basic'){const r=T[Math.max(0,L.indexOf(lv)-(+g('cs').value||0))],d=T[L.indexOf(lv)];out=`Level ${lv}. HP ${r[a]} ${['unarmored','Medium','Heavy'][a]}. Damage ${d[3]} per round (${d[4]}). Save DC ${d[5]}.`}
else{const n=+lv;if(!(n>=1&&Number.isInteger(n))){out='Legendary monsters need party level 1 to 20.';g('co').textContent=out;return}
out=`Party level ${n}. HP ${a==2?15+20*n+' Heavy':25+25*n+' Medium'}, Bloodied at ${Math.floor((a==2?15+20*n:25+25*n)/2)}, Last Stand ${10*n}. Save DC ${10+Math.floor(n/2)}. Small attack ${7+n}, big attack ${14+2*n}. Acts after each hero.`+(a==0?' Legendary stats assume armor, shown as Medium.':'')}
g('co').textContent=out}
function enc(){const hero=g('eh').value*g('el').value,m=g('em').value.split(',').filter(s=>s.trim()).reduce((s,x)=>{const [p,q=1]=x.split('/');return s+p/q},0),r=m/hero;
g('eo').textContent=!m||!hero?'':`${Math.round(r*100)}% of hero levels: ${r<=.5?'Easy':r<=.75?'Medium':r<=1.01?'Hard':r<1.5?'Deadly':'Very deadly'}.`}
box.oninput=()=>{calc();enc()};box.onsubmit=e=>e.preventDefault();
g('cv').onclick=()=>{calc();rows.push({c:'Homebrew monsters',n:g('cn').value||'Unnamed monster',p:'HB',t:out});chips();save();g('co').textContent=out+' Saved in this browser; use Edit, then Download data.js to keep it.'};calc()})();
