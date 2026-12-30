{
const $=i=>document.getElementById(i);

/* ---------- silhouettes : hanche p, angle du tronc t, de la tête h, mains a, chevilles l, pieds f ; coudes et genoux calculés */
const barre=x=>`M${x},122V91Q${x},81 ${x+10},81H${x+29}Q${x+39},81 ${x+39},91V122`;
const SOL='<path class="sol" d="M-300,125.5H500"/>'; /* le sol traverse tout le cadre */
const BARD=x=>`${SOL}<path class="eq2" d="${barre(x+6)}" transform="translate(0,-4)"/>`, BARF=x=>`<path class="eq" d="${barre(x)}"/>`;
const SOFA='<path class="sofa" d="M24,124V104Q24,99 29,99H57Q62,99 62,104V124Z"/>',CH=x=>`<path class="chaise" d="M${x},100H${x+32}M${x+4},100V123M${x+28},100V123"/>`;
const F={
 genoux:{m:'p',ms:1500,k:[{p:[100,73],t:88,h:88,a1:[114,52],a2:[88,66],l1:[100,121],l2:[112,97],f1:0,f2:-10},{p:[100,73],t:88,h:88,a1:[101,69],a2:[101,69],l1:[100,121],l2:[100,121],f1:0,f2:0},{p:[100,73],t:88,h:88,a1:[88,66],a2:[114,52],l1:[112,97],l2:[100,121],f1:-10,f2:0}]},
 pedale:{m:'p',ms:2400,e:-1,k:[{p:[112,117],t:180,h:178,a1:[110,121],l1:[126,72],l2:[133,98],f1:80,f2:60},{p:[112,117],t:180,h:178,a1:[110,121],l1:[133,98],l2:[126,72],f1:60,f2:80}]},
 cercles:{m:'s',ms:2600,v:'f',st:1,sl:1,k:[{p:[100,73],t:90,h:90,A1:[-90,31],A2:[270,31],l1:[107,121],l2:[93,121],f1:-10,f2:190},{p:[100,73],t:90,h:90,A1:[270,31],A2:[-90,31],l1:[107,121],l2:[93,121],f1:-10,f2:190}]},
 eventail:{m:'p',ms:3000,v:'f',st:1,k:[{p:[100,113],t:90,h:90,A1:[-40,31],A2:[220,31],K1:[127,114],K2:[73,114],l1:[92,121],l2:[108,121],f1:180,f2:0},{p:[100,113],t:90,h:90,A1:[86,31],A2:[94,31],K1:[127,114],K2:[73,114],l1:[92,121],l2:[108,121],f1:180,f2:0}]},
 squat:{m:'p',ms:2600,k:[{p:[98,73],t:88,h:88,a1:[114,66],l1:[98,121],f1:0},{p:[78,100],t:58,h:66,a1:[123,80],l1:[98,121],f1:0}]},
 pont:{m:'p',ms:3000,e:-1,k:[{p:[88,117],t:180,h:180,a1:[88,121],l1:[112,121],f1:0},{p:[86,104],t:205.7,h:184,a1:[88,121],l1:[112,121],f1:0}]},
 chien:{m:'p',ms:4200,sl:1,k:[{p:[103.6,100],t:17.6,h:16,a1:[134,121],l1:[60,115],f1:-85},{p:[87.6,77.7],t:-43,h:-58,a1:[134,121],l1:[60,117],f1:-62}]},
 pompes:{sl:1,k:[{p:[97.5,100.3],t:18,h:14,a1:[126,121],l1:[52,115],f1:-85},{p:[97,113],t:3,h:8,a1:[126,121],l1:[52,117],f1:-85}]},
 pontl:{up:1,e:-1,k:[{p:[88,117],t:180,h:182,a1:[88.5,121],l1:[131,120],f1:72},{p:[86.5,106.5],t:200.5,h:184,a1:[88.5,121],l1:[131,120],f1:72}]},
 laterale:{m:'h',sl:1,ms:5200,bun:1,e:-1,e2:1,fl:4,k:[{p:[107.5,110.4],t:169.6,h:163,a1:[63,121],a2:[78,74.5],l1:[155,119],l2:[155,113],f1:60,f2:60},{p:[107.5,110.4],t:169.6,h:163,a1:[63,121],a2:[78,74.5],l1:[155,119],l2:[150,95],f1:60,f2:60}]},
 hollow:{m:'h',sl:1,k:[{p:[104,117],t:168,h:150,a1:[47,98],l1:[150.5,106],f1:8},{p:[104,117],t:166,h:148,a1:[46.5,101],l1:[151,109.5],f1:8}]},
 lsit:{m:'h',ms:6000,b:BARD(78),o:BARF(78),k:[{p:[95,80.3],t:84,h:86,a1:[98,81],l1:[141,69],l2:[112,99],f1:20,f2:-20},{p:[95,80.3],t:84,h:86,a1:[98,81],l1:[112,99],l2:[141,69],f1:-20,f2:20}]},
 longue:{m:'h',sl:1,k:[{p:[96.4,106.7],t:9,h:6,a1:[150,121],l1:[50,114],f1:-85},{p:[96.4,105],t:7.5,h:6,a1:[150,121],l1:[50,114],f1:-85}]},
 dips:{b:BARD(80),o:BARF(80),k:[{p:[98,80.5],t:85,h:85,a1:[100,81],l1:[80,106],f1:215},{p:[99,94],t:76,h:80,a1:[100,81],l1:[78,116],f1:195}]},
 ecartes:{v:'f',st:1,sl:1,el:1,up:1,k:[{p:[100,73],t:90,h:90,a1:[104,49],a2:[96,49],l1:[107,121],l2:[93,121],f1:-10,f2:190},{p:[100,73],t:90,h:90,a1:[140,43],a2:[60,43],l1:[107,121],l2:[93,121],f1:-10,f2:190}]},
 ecartes2:{v:'f',st:1,el:1,up:1,k:[{p:[100,113],t:90,h:90,a1:[104,89],a2:[96,89],K1:[127,114],K2:[73,114],l1:[92,121],l2:[108,121],f1:180,f2:0},{p:[100,113],t:90,h:90,a1:[140,83],a2:[60,83],K1:[127,114],K2:[73,114],l1:[92,121],l2:[108,121],f1:180,f2:0}]},
 developpe:{v:'f',sl:1,up:1,db:'h',e:1,e2:-1,k:[{p:[100,73],t:90,h:90,a1:[118,37],a2:[82,37],l1:[107,121],l2:[93,121],f1:-10,f2:190},{p:[100,73],t:90,h:90,a1:[110,13],a2:[90,13],l1:[107,121],l2:[93,121],f1:-10,f2:190}]},
 developpe2:{up:1,db:'h',e:1,k:[{p:[96,97],t:89,h:89,a1:[106,62],K1:[97,121],l1:[73,121],f1:180},{p:[96,97],t:90,h:90,a1:[99,37],K1:[97,121],l1:[73,121],f1:180}]},
 rowing:{up:1,sl:1,b:BARD(60),o:BARF(60),k:[{p:[98.3,113.8],t:172.7,h:172,a1:[80,81],l1:[146,120],f1:78},{p:[101.8,102.2],t:158.1,h:158,a1:[80,81],l1:[146,120],f1:78}]},
 squat2:{db:'h',k:[{p:[98,73],t:88,h:88,a1:[102,73],l1:[98,121],f1:0},{p:[79,99],t:60,h:66,a1:[98,102],l1:[98,121],f1:0}]},
 bulgare:{db:'h',b:SOL+'<path class="sofa" d="M24,124V104Q24,99 29,99H57Q62,99 62,104V124Z"/>',k:[{p:[93,77],t:88,h:88,a1:[98,77],l1:[108,121],l2:[60,95],f1:0,f2:185},{p:[86,98],t:80,h:84,a1:[95,98],l1:[108,121],l2:[60,95],f1:0,f2:185}]},
 pistol:{k:[{p:[97,73],t:88,h:88,a1:[126,53],l1:[98,121],l2:[117,113],f1:0,f2:25},{p:[80,106],t:52,h:62,a1:[128,84],l1:[100,121],l2:[127,112],f1:0,f2:45}]},
 rdl2:{db:'h',k:[{p:[97,73],t:88,h:88,a1:[101,73],l1:[98,121],f1:0},{p:[86,76],t:14,h:10,a1:[112,99],l1:[98,121],f1:0}]},
 rdl:{db:'h',k:[{p:[97,73],t:88,h:88,a1:[101,73],l1:[98,121],L2:[262,46],f1:0,f2:-50},{p:[89,74.5],t:10,h:6,a1:[117,99],l1:[98,121],L2:[172,47],f1:0,f2:255}]},
 thrust:{up:1,e:-1,b:SOL+'<path class="sofa" d="M24,124V104Q24,99 29,99H57Q62,99 62,104V124Z"/>',k:[{p:[80,115],t:134.6,h:150,a1:[85,107],l1:[113,121],L2:[22,46],f1:0,f2:60},{p:[89,96],t:176,h:170,a1:[91,88],l1:[113,121],L2:[4,47],f1:0,f2:60}]},
 biceps:{up:1,db:'c',ar:[[121,80,123,42,9]],k:[{p:[99,73],t:89,h:88,E1:[101,59],a1:[102,74],l1:[99,121],f1:0},{p:[99,73],t:89,h:88,E1:[101,59],a1:[115.5,63],l1:[99,121],f1:0},{p:[99,73],t:89,h:88,E1:[101,59],a1:[110.6,47.5],l1:[99,121],f1:0}]},
 squatp:{m:'h',v:'f',e:-1,e2:1,k:[{p:[100,105],t:90,h:90,a1:[103,87],a2:[97,87],l1:[117,121],l2:[83,121],f1:-10,f2:190},{p:[100,107],t:90,h:90,a1:[103,89],a2:[97,89],l1:[117,121],l2:[83,121],f1:-10,f2:190}]},
 dos:{m:'h',ms:5000,k:[{p:[104,117],t:180,h:180,a1:[107,98],l1:[125,103],f1:-20},{p:[103,115],t:180,h:176,a1:[100,94],l1:[118,99],f1:-20}]},
 fente:{m:'h',ms:5000,k:[{p:[85,98],t:92,h:90,a1:[105,90],l1:[114,121],l2:[50,121],f1:0,f2:185},{p:[92,101],t:97,h:92,a1:[108,94],l1:[114,121],l2:[50,121],f1:0,f2:185}]},
 essuie:{m:'p',ms:5200,v:'f',st:1,k:[{p:[100,113],t:90,h:90,a1:[121,105],a2:[79,105],K1:[107,117],K2:[55,112],l1:[132,121],l2:[68,121],f1:-10,f2:190},{p:[100,113],t:90,h:90,a1:[121,105],a2:[79,105],K1:[127,94],K2:[73,94],l1:[132,121],l2:[68,121],f1:-10,f2:190},{p:[100,113],t:90,h:90,a1:[121,105],a2:[79,105],K1:[145,112],K2:[93,117],l1:[132,121],l2:[68,121],f1:-10,f2:190}]},
 grenouille:{m:'h',ms:5000,v:'f',sol:'<rect class="tapis" x="44" y="12" width="112" height="114" rx="8"/>',k:[{p:[100,78],t:90,h:90,E1:[119,44],E2:[81,44],a1:[108,30],a2:[92,30],K1:[128,80],K2:[72,80],l1:[128,103],l2:[72,103],f1:-20,f2:200},{p:[100,86],t:90,h:90,E1:[119,44],E2:[81,44],a1:[108,30],a2:[92,30],K1:[133,86],K2:[67,86],l1:[133,109],l2:[67,109],f1:-20,f2:200}]},
 ischios:{m:'h',sl:1,ms:5000,bf:1,k:[{p:[96,117],t:180,h:176,a1:[87,95],L1:[64,48],l2:[143,121],f1:150,f2:80},{p:[96,117],t:180,h:176,a1:[84,93],L1:[84,48],l2:[143,121],f1:172,f2:80}]},
 ecart:{m:'h',ms:5000,v:'f',sl:1,e:-1,e2:1,k:[{p:[100,115],t:90,h:90,a1:[114,113],a2:[86,113],l1:[150,121],l2:[50,121],f1:75,f2:105},{p:[100,115],t:90,h:90,tl:17,hl:8,a1:[122,121],a2:[78,121],l1:[150,121],l2:[50,121],f1:75,f2:105}]},
 enfant:{m:'h',ms:5000,k:[{p:[82,106],t:-13,h:-8,a1:[141,121],K1:[95,120],l1:[70,121],f1:180},{p:[78,107],t:-13,h:-8,a1:[138,121],K1:[95,120],l1:[70,121],f1:180}]},
 ouverture:{m:'p',ms:5200,st:1,k:[{p:[80,97],t:13.6,h:-14,a1:[92,113],a2:[110,121],K1:[80,121],l1:[57,121],f1:180},{p:[80,97],t:13.6,h:32,a1:[113,59],a2:[110,121],K1:[80,121],l1:[57,121],f1:180}]},
 avantbras:{m:'h',ms:5000,st:1,o:'<path class="el" d="M112,122.5H102"/>',k:[{p:[82,97],t:13.6,h:-6,a1:[112,121],K1:[80,121],l1:[57,121],f1:180},{p:[73,100],t:13.6,h:-6,a1:[112,121],K1:[80,121],l1:[57,121],f1:180}]},
 mur:{m:'h',sl:1,e:-1,b:SOL+'<path class="sol" d="M153,56V125"/>',k:[{p:[141,117],t:180,h:178,a1:[139,121],l1:[145,69],f1:160},{p:[141,117],t:180,h:178,a1:[139,121],l1:[145,69],f1:150}]},
 grimpe:{m:'h',ms:4200,v:'f',e:1,e2:-1,sol:'',k:[{p:[97,92],t:82,h:80,a1:[118,33],a2:[74,49],l1:[124,111],l2:[84,138],f1:20,f2:200},{p:[99,93],t:85,h:84,a1:[118,33],a2:[74,49],l1:[124,111],l2:[84,138],f1:20,f2:200}]}
};
/* une silhouette par version : on repart d'une base et on change ce qui change vraiment */
Object.assign(F,{
 pompes1:{sl:1,b:BARD(88),o:BARF(88),k:[{p:[79.4,76.6],t:55,h:52,a1:[107,81],l1:[52,116],f1:-60},{p:[87.7,83.9],t:42,h:40,a1:[107,81],l1:[52,116],f1:-60}]},
 pompes3:{sl:1,b:SOL+SOFA,k:[{p:[93,90.8],t:1.5,h:4,a1:[124,121],l1:[46,92],f1:-70},{p:[93,104.4],t:-14.6,h:-4,a1:[124,121],l1:[46,92],f1:-80}]},
 rdlb:{db:'h',b:BARD(126),o:BARF(126),k:[{p:[97,73],t:88,h:88,a1:[101,73],a2:[119,65],l1:[98,121],L2:[262,46],f1:0,f2:-50},{p:[89,74.5],t:10,h:6,a1:[114,99],a2:[137,81],l1:[98,121],L2:[172,47],f1:0,f2:255}]},
 lat1:{m:'h',ms:5200,sl:1,bun:1,e:-1,e2:1,fl:4,k:[{p:[107.5,110.4],t:169.6,h:163,a1:[63,121],a2:[78,74.5],l1:[155,119],l2:[154,112.5],f1:60,f2:60},{p:[107.5,109],t:167.5,h:162,a1:[63,121],a2:[78,73.5],l1:[155,119],l2:[154,112.5],f1:60,f2:60}]},
 lat3:{m:'h',ms:5200,sl:1,bun:1,e:-1,e2:1,fl:4,b:SOL+CH(138),k:[{p:[107.7,101],t:187.7,h:178,a1:[63,121],a2:[78,74.5],l1:[152,117],l2:[152,94],f1:60,f2:60},{p:[107.7,101],t:187.7,h:178,a1:[63,121],a2:[78,74.5],l1:[152,105],l2:[152,94],f1:60,f2:60}]},
 hollow1:{m:'h',k:[{p:[104,117],t:168,h:150,a1:[101,94],l1:[133,97],f1:5},{p:[104,117],t:166,h:148,a1:[100.5,96],l1:[133,99.5],f1:5}]},
 hollow3:{m:'p',ms:2200,sl:1,ar:[[34,104,40,82,-6],[164,92,166,114,6]],k:[{p:[104,117],t:176,h:160,a1:[44,109],l1:[148,98],f1:20},{p:[104,117],t:160,h:140,a1:[49,87],l1:[151.5,114],f1:0}]},
 lsit1:{m:'h',b:BARD(78),o:BARF(78),k:[{p:[95,80.3],t:84,h:86,a1:[98,81],l1:[112,97],f1:-20},{p:[95,80.3],t:84,h:86,a1:[98,81],l1:[113,94],f1:-20}]},
 lsit3:{m:'h',sl:1,b:BARD(78),o:BARF(78),k:[{p:[95,80.3],t:84,h:86,a1:[98,81],l1:[142,69],f1:20},{p:[95,80.3],t:84,h:86,a1:[98,81],l1:[142,72.5],f1:20}]},
 longue1:{m:'h',sl:1,k:[{p:[97.5,100.3],t:18,h:14,a1:[133,121],l1:[52,115],f1:-85},{p:[97.5,98.8],t:16.5,h:13,a1:[133,121],l1:[52,115],f1:-85}]},
 longue2:{m:'h',sl:1,k:[{p:[96.8,102.9],t:13.3,h:10,a1:[144,121],l1:[50,114],f1:-85},{p:[96.8,101.3],t:11.8,h:9,a1:[144,121],l1:[50,114],f1:-85}]},
 longue3:{m:'h',sl:1,k:[{p:[96.8,102.9],t:13.3,h:10,a1:[144,121],l1:[50,114],l2:[47,99],f1:-85,f2:-80},{p:[96.8,101.3],t:11.8,h:9,a1:[144,121],l1:[50,114],l2:[47,96],f1:-85,f2:-80}]},
 dips1:{b:BARD(80),o:BARF(80),k:[{p:[98,80.5],t:85,h:85,a1:[100,81],l1:[114,121],f1:0},{p:[99,94],t:76,h:80,a1:[100,81],l1:[114,121],f1:0}]},
 dips3:{...F.dips,sac:1},
 ecartes3:{...F.ecartes,el:3},ecartes4:{...F.ecartes2,el:3},
 dev1:{v:'f',up:1,db:'h',e:1,e2:-1,k:[{p:[100,76.5],t:90,h:90,a1:[118,41],a2:[82,41],l1:[107,121],l2:[93,121],f1:-10,f2:190},{p:[100,73],t:90,h:90,a1:[110,13],a2:[90,13],l1:[107,121],l2:[93,121],f1:-10,f2:190}]},
 row1:{up:1,b:BARD(60),o:BARF(60),k:[{p:[98.3,113],t:174,h:172,a1:[80,81],l1:[122,121],f1:0},{p:[103,97],t:168,h:166,a1:[80,81],l1:[122,121],f1:0}]},
 row3:{up:1,sl:1,b:CH(134)+BARD(60),o:BARF(60),k:[{p:[98.8,103.9],t:191.8,h:188,a1:[80,81],l1:[146,94],f1:78},{p:[98.4,91],t:176.2,h:175,a1:[80,81],l1:[146,94],f1:78}]},
 pistolb:{b:BARD(120),o:BARF(120),k:[{p:[97,73],t:88,h:88,a1:[120,64],l1:[98,121],l2:[114,113.5],f1:0,f2:25},{p:[80,106],t:52,h:62,a1:[127,81],l1:[100,121],l2:[127,112],f1:0,f2:45}]},
 thrust1:{up:1,e:-1,k:[{p:[88,117],t:180,h:180,a1:[88,121],l1:[112,121],L2:[38,46],f1:0,f2:85},{p:[86,104],t:205.7,h:184,a1:[88,121],l1:[112,121],L2:[24,46],f1:0,f2:70}]},
 thrust3:{...F.thrust,dh:1},
 pontl2:{up:1,e:-1,k:F.pontl.k.map((q,i)=>({...q,L2:[i?16:28,47],f2:75}))}
});
F.row4={...F.row3,tn:3000};F.pontl3={...F.pontl2,dh:1};
/* flèches : aller et retour du mouvement [x1,y1,x2,y2,courbure] */
const FL={v1:[[157,92,157,114]],hanche:[[86,94,86,74]],rdl:[[114,28,146,60,-8]],tire:[[44,113,44,92]],bras:[[138,38,138,14]],dips:[[138,44,138,64]],large:[[118,30,142,30],[82,30,58,30]]};
F.pompes4={...F.pompes3,sac:1};F.biceps1={...F.biceps,db:0,ep:1};
Object.entries({pompes:'v1',pompes3:'v1',pompes4:'v1',rdl:'rdl',rdl2:'rdl',rdlb:'rdl',rowing:'tire',row1:'tire',row3:'tire',row4:'tire',developpe:'bras',dev1:'bras',dips:'dips',dips1:'dips',dips3:'dips',ecartes:'large',ecartes3:'large',thrust1:'hanche',pontl:'hanche',pontl2:'hanche',pontl3:'hanche'}).forEach(([x,f])=>F[x].ar=FL[f]);
Object.entries({pompes1:[[130,36,146,55,-3]],squat2:[[130,42,130,72]],bulgare:[[132,48,132,70]],pistolb:[[62,74,62,106]],thrust:[[96,78,96,58]],thrust3:[[96,74,96,54]],pontl3:[[88,84,88,64]],developpe2:[[126,64,126,38]],ecartes2:[[118,70,142,70],[82,70,58,70]],ecartes4:[[118,70,142,70],[82,70,58,70]]}).forEach(([x,a])=>F[x].ar=a);F.bulgare2={...F.bulgare,sac:1};F.lat4={...F.laterale,tx:1};
const fleche=([a,b,c,d,k=0])=>{const L=Math.hypot(c-a,d-b),x=(a+c)/2-k*(d-b)/L,y=(b+d)/2+k*(c-a)/L,t=(X,Y)=>[-2.55,2.55].map(w=>{const A=Math.atan2(Y-y,X-x)+w;return`M${X},${Y}L${(X+6.5*Math.cos(A)).toFixed(1)},${(Y+6.5*Math.sin(A)).toFixed(1)}`}).join('');return`<path class="fle" d="M${a},${b}Q${x.toFixed(1)},${y.toFixed(1)} ${c},${d}${t(a,b)}${t(c,d)}"/>`};
const pol=(o,a,r)=>[o[0]+r*Math.cos(a*Math.PI/180),o[1]-r*Math.sin(a*Math.PI/180)];
const mix=(a,b,t)=>{const o={};for(const c in a){const u=a[c],v=b[c]??u;o[c]=Array.isArray(u)?u.map((x,i)=>x+(v[i]-x)*t):u+(v-u)*t}for(const c in b)if(!(c in a)){const z={tl:30,hl:12}[c];o[c]=z+(b[c]-z)*t}return o};
const ik=(a,b,l,m,s)=>{const X=b[0]-a[0],Y=b[1]-a[1],D=Math.hypot(X,Y)||.01,u=X/D,w=Y/D,d=Math.max(Math.abs(l-m)+.1,Math.min(D,l+m-.05)),x=(l*l-m*m+d*d)/(2*d),h=Math.sqrt(Math.max(0,l*l-x*x));return[[a[0]+u*x-s*w*h,a[1]+w*x+s*u*h],[a[0]+u*d,a[1]+w*d]]};
const pts=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
const halt=(q,a,k=1)=>`<g transform="translate(${q[0].toFixed(1)},${q[1].toFixed(1)}) rotate(${a}) scale(${k},1)"><path class="eq" style="stroke-width:3" d="M-8,0H8"/><path class="eq" style="stroke-width:5.5" d="M-7.5,-4V4M7.5,-4V4"/></g>`;
/* place réelle de chaque mouvement (gauche, haut, droite) : le dessin remplit son cadre au lieu de flotter dedans */
const CADRE={genoux:[82,24,130],pedale:[63,59,143],cercles:[57,7,145],eventail:[57,47,145],squat:[72,24,128],pont:[38,91,125],chien:[54,71,151],pompes:[46,76,162],pontl:[38,73,139],laterale:[56,71,163],hollow:[42,93,164],lsit:[76,31,154],longue:[44,87,155],dips:[65,31,143],ecartes:[57,19,145],ecartes2:[57,59,145],developpe:[72,6,143],developpe2:[60,30,131],rowing:[39,75,154],squat2:[73,24,135],bulgare:[24,28,137],pistol:[74,24,136],rdl2:[80,24,148],rdl:[33,24,148],thrust:[24,57,144],biceps:[86,24,130],squatp:[67,51,135],dos:[54,86,138],fente:[39,49,127],essuie:[51,59,151],grenouille:[43,11,157],ischios:[47,62,148],ecart:[45,61,157],enfant:[57,100,146],ouverture:[44,54,129],avantbras:[44,77,130],mur:[92,60,151],pompes1:[46,34,148],pompes3:[24,76,162],rdlb:[33,24,173],lat1:[56,70,163],lat3:[55,71,172],hollow1:[57,88,146],hollow3:[28,81,167],lsit1:[76,31,126],lsit3:[76,31,155],longue1:[46,75,145],longue2:[44,81,149],longue3:[43,81,149],dips1:[78,31,143],dips3:[65,31,143],ecartes3:[57,19,145],ecartes4:[57,59,145],dev1:[72,6,143],row1:[39,75,135],row3:[39,75,168],pistolb:[57,24,167],thrust1:[38,73,135],thrust3:[24,53,144],pontl2:[38,73,139],row4:[39,75,168],pontl3:[38,63,139],pompes4:[24,74,162],bulgare2:[24,28,137],lat4:[56,71,163],biceps1:[86,24,130]};
const cadre=id=>{if(id==='grimpe')return[62,20,80,130];const[a,b,c]=CADRE[id];return[a-6,b-6,c-a+12,138-b]};
const figure=(id,c='',v=cadre(id))=>`<svg class="fig ${F[id].v==='f'?'face ':''}${c}" style="--w:${v[2]};--h:${v[3]}" data-f="${id}" viewBox="${v.join(' ')}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${F[id].b??F[id].sol??SOL}<polyline class="far l"/><polyline class="far a"/><path class="torse"/><polyline class="q"/><circle r="7.4"/><polyline class="h l"/><polyline class="n l"/><polyline class="h a"/><polyline class="n a"/><g class="dyn"></g>${F[id].o||''}${(F[id].ar||[]).map(fleche).join('')}</svg>`;
const dessine=(svg,t)=>{
  const f=F[svg.dataset.f],n=f.k.length-1,i=Math.min(n-1,Math.floor(t*n)),P=mix(f.k[i],f.k[i+1],t*n-i),face=f.v==='f';
  const H=P.p,S=pol(H,P.t,P.tl??30),C=pol(S,P.h,P.hl??12),side=(o,w,s)=>face?pol(o,P.t-90*s,w):o;
  const S1=side(S,9,1),S2=side(S,9,-1),H1=side(H,5,1),H2=side(H,5,-1),fl=f.fl??(face?4:7);
  const bras=(s,n,sg)=>{const m=P['a'+n]??(P['A'+n]&&pol(s,...P['A'+n]));if(!m)return[];if(P['E'+n])return[s,P['E'+n],m];if(f.st)return[s,m];return[s,...ik(s,m,16,15,sg)]};
  const jambe=(o,n,sg)=>{const m=P['l'+n]??(P['L'+n]&&pol(o,...P['L'+n]));if(!m)return[];const j=P['K'+n]?[o,P['K'+n],m]:f.sl?[o,m]:[o,...ik(o,m,24,24,sg)];return[...j,pol(j[j.length-1],P['f'+n]??0,fl)]};
  const e=f.e??1,b1=bras(S1,1,e),b2=bras(S2,2,f.e2??e),j1=jambe(H1,1,-1),j2=jambe(H2,2,face?1:-1);
  const q=c=>svg.querySelector(c),set=(c,a)=>svg.querySelectorAll(c).forEach(x=>x.setAttribute('points',pts(a)));
  set('.far.l',j2);set('.far.a',b2);set('.h.l,.n.l',j1);set('.h.a,.n.a',b1);
  q('.torse').setAttribute('d',face?`M${pts([S1])}L${pts([S2])}L${pts([H2])}L${pts([H1])}Z`:`M${pts([S])}L${pts([H])}`);
  const c=q('circle');c.setAttribute('cx',C[0]);c.setAttribute('cy',C[1]);
  set('.q',face||f.bun?[pol(C,P.h,7.6),pol(C,P.h,8.6)]:[pol(pol(C,P.h+90,6),P.h,3),pol(pol(C,P.h+90,10.5),P.h,0),pol(pol(C,P.h+90,11.5),P.h,-7)]);
  let d='';const m1=b1[b1.length-1],m2=b2[b2.length-1];
  if(f.db==='c')d+=halt(m1,Math.atan2(m1[1]-P.E1[1],m1[0]-P.E1[0])*180/Math.PI+90,1-.65*t*t); /* supination : l'haltère se présente par le bout */
  else if(f.db)d+=halt(m1,0)+(face?halt(m2,0):'');
  if(f.dh)d+=halt([H[0]+2,H[1]-10],0);
  if(f.sac){const u=pol(pol(H,P.t,17),P.t+90,11);d+=`<rect class="sac" x="-5.5" y="-11" width="11" height="22" rx="4" transform="translate(${u[0].toFixed(1)},${u[1].toFixed(1)}) rotate(${(90-P.t).toFixed(1)})"/>`}
  if(f.ep)d+=`<path class="el" d="M${pts([m1])}L104,123.5H98"/>`;
  if(f.el)d+=`<path class="el c${f.el}" d="M${pts([m2])}Q${S[0]},${(S[1]+Math.abs(m1[0]-m2[0])*.16+4).toFixed(1)} ${pts([m1])}"/>`;
  if(f.tx){const u=a=>[a[0][0]+(a[1][0]-a[0][0])*.42,a[0][1]+(a[1][1]-a[0][1])*.42];d+=`<path class="el c2" d="M${pts([u(j1)])}L${pts([u(j2)])}"/>`}
  if(f.bf){const p=j1[j1.length-2],z=j1[j1.length-1];d+=`<path class="el" d="M${pts([m1])}L${((p[0]+z[0])/2).toFixed(1)},${((p[1]+z[1])/2-4).toFixed(1)}"/>`}
  q('.dyn').innerHTML=d;
};
const lisse=x=>x*x*(3-2*x),phase=(f,ts)=>{
  if(f.m==='s')return ts%f.ms/f.ms;
  if(f.m)return(1-Math.cos(2*Math.PI*ts/(f.ms??3800)))/2;
  const[a,b,c]=f.up?[900,f.tn||700,3000]:[3000,350,900],T=ts%(a+b+c+500);
  return T<a?lisse(T/a):T<a+b?1:T<a+b+c?1-lisse((T-a-b)/c):0};
const vus=new Set(),fixe=matchMedia('(prefers-reduced-motion:reduce)').matches;
const oeil=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?vus.add(e.target):vus.delete(e.target)));
const anime=r=>r.querySelectorAll('.fig:not([data-ok])').forEach(s=>{s.dataset.ok=1;dessine(s,fixe?.999:0);if(!fixe)oeil.observe(s)});

/* ---------- programme : chaque exercice a 2 à 4 versions, de la plus facile à la plus dure ; la page n'en montre qu'une.
   d : version de départ, à ajuster avec « Plus facile » et « Plus dur ». u : unité (rep, lg = série longue, jam = par jambe, len = lentes, ten, lsi, cot = tenues) */
const MV={
 pompes:{d:2,c:'Corps en planche, coudes à 45°. Poitrine près du sol, puis repousse fort.',v:[{n:'Pompes',ch:'Mains sur les barres',f:'pompes1'},{n:'Pompes',ch:'Au sol',f:'pompes'},{n:'Pompes',ch:'Pieds sur le canapé',f:'pompes3'},{n:'Pompes',ch:'Pieds sur le canapé, sac à dos de 7&nbsp;kg bien serré',f:'pompes4'}]},
 rdl:{d:2,c:"Dos plat, genou à peine plié. Recule les fesses et descends la charge le long de la jambe, jusqu'à sentir tirer derrière la cuisse.",v:[{n:'Soulevé de terre roumain',ch:'Deux jambes, deux haltères de 10&nbsp;kg',u:'lg',f:'rdl2'},{n:'Soulevé de terre roumain, une jambe',ch:"Un haltère de 10&nbsp;kg, l'autre main sur la barre",u:'jam',f:'rdlb'},{n:'Soulevé de terre roumain, une jambe',ch:'Deux haltères de 10&nbsp;kg',u:'jam',f:'rdl'}]},
 pontl:{d:2,c:'Sur le dos, talons loin des fesses, jambes presque tendues. Monte le bassin en tirant dans les talons, pause 1&nbsp;s.',v:[{n:'Pont talons loin',ch:'Deux jambes',u:'lg',f:'pontl'},{n:'Pont talons loin',ch:'Une jambe',u:'jam',f:'pontl2'},{n:'Pont talons loin',ch:'Une jambe, un haltère de 10&nbsp;kg posé sur le bassin',u:'jam',f:'pontl3'}]},
 laterale:{d:2,u:'cot',c:"Coude sous l'épaule, bassin haut, corps aligné.",v:[{n:'Planche latérale',ch:"Pieds l'un sur l'autre",f:'lat1'},{n:'Planche latérale',ch:'Jambe du dessus levée',f:'laterale'},{n:'Planche latérale',ch:'Jambe du dessus levée, élastique textile aux genoux',f:'lat4'},{n:'Planche latérale',ch:'Pied du dessus sur une chaise',f:'lat3',l:2}]},
 hollow:{d:2,u:'ten',c:'Bas du dos collé au sol, épaules et jambes décollées. Si le dos se creuse, remonte les jambes.',v:[{n:'Gainage creux (hollow)',ch:'Genoux pliés',f:'hollow1'},{n:'Gainage creux (hollow)',ch:'Jambes tendues, bras aux oreilles',f:'hollow'},{n:'Gainage creux (hollow)',ch:'En bascule, sans casser la forme',f:'hollow3'}]},
 lsit:{d:1,u:'lsi',c:'Bras tendus, épaules loin des oreilles, genoux hauts.',v:[{n:'L-sit aux barres',ch:'Genoux pliés',f:'lsit1'},{n:'L-sit aux barres',ch:'Une jambe tendue, change à mi-temps',f:'lsit'},{n:'L-sit aux barres',ch:'Deux jambes tendues',f:'lsit3'}]},
 longue:{d:2,u:'ten',c:'Fesses serrées, côtes rentrées. Pousse fort dans le sol.',v:[{n:'Planche bras longs',ch:'Mains 10&nbsp;cm devant les épaules',f:'longue1'},{n:'Planche bras longs',ch:'Mains 30&nbsp;cm devant les épaules',f:'longue2'},{n:'Planche bras longs',ch:'Mains 30&nbsp;cm devant, un pied décollé',f:'longue3'}]},
 dips:{d:1,c:"Épaules basses, coudes vers l'arrière. Arrête-toi quand les coudes sont à l'angle droit.",v:[{n:'Dips',ch:'Pieds au sol, les jambes aident',f:'dips1'},{n:'Dips',ch:'Poids du corps',f:'dips'},{n:'Dips',ch:'Sac à dos de 7&nbsp;kg bien serré',f:'dips3'}]},
 ecartes:{d:1,u:'len',c:"Bras tendus devant toi, à hauteur d'épaules. Serre les omoplates et ouvre jusqu'à toucher la poitrine, reviens en 3&nbsp;s. Trop dur&nbsp;? Écarte plus les mains au départ.",v:[{n:"Ouvertures à l'élastique (pull-apart)",ch:'Élastique turquoise, un seul brin de la boucle',f:'ecartes'},{n:"Ouvertures à l'élastique (pull-apart)",ch:'Élastique jaune, un seul brin de la boucle',f:'ecartes3'}]},
 developpe:{d:2,c:'Debout, fessiers et ventre serrés, sans cambrer. Finis les bras près des oreilles.',v:[{n:'Développé haltères',ch:'Deux haltères de 8&nbsp;kg, avec élan des jambes',f:'dev1'},{n:'Développé haltères',ch:'Deux haltères de 8&nbsp;kg',f:'developpe'},{n:'Développé haltères',ch:'Deux haltères de 10&nbsp;kg',f:'developpe'}]},
 rowing:{d:3,c:'Une main par barre, corps gainé. Tire la poitrine entre les barres, pause 1&nbsp;s en haut.',v:[{n:'Tirage sous les barres',ch:'Genoux pliés',f:'row1'},{n:'Tirage sous les barres',ch:'Jambes tendues',f:'rowing'},{n:'Tirage sous les barres',ch:'Pieds sur une chaise',f:'row3'},{n:'Tirage sous les barres',ch:'Pieds sur une chaise, pause 3&nbsp;s en haut',f:'row4'}]},
 squat:{d:2,c:'Le genou suit la pointe du pied. Descends en 3&nbsp;s, pousse dans le talon pour remonter.',v:[{n:'Squat haltères',ch:'Deux haltères de 10&nbsp;kg',u:'lg',f:'squat2'},{n:'Fente bulgare',ch:'Deux haltères de 10&nbsp;kg, pied arrière sur le canapé',u:'jam',f:'bulgare'},{n:'Fente bulgare',ch:'Deux haltères de 10&nbsp;kg, sac à dos de 7&nbsp;kg',u:'jam',f:'bulgare2'},{n:'Squat sur une jambe',ch:'Une main sur la barre',u:'jam',f:'pistolb',l:2}]},
 thrust:{d:2,u:'jam',c:'Un pied au sol, monte le bassin à hauteur des épaules, pause 1&nbsp;s.',v:[{n:'Hip thrust une jambe',ch:'Dos au sol',f:'thrust1'},{n:'Hip thrust une jambe',ch:'Haut du dos sur le canapé',f:'thrust'},{n:'Hip thrust une jambe',ch:'Dos au canapé, un haltère de 10&nbsp;kg sur le bassin',f:'thrust3'}]},
 biceps:{d:2,c:'Coudes collés au corps. Pars paumes face à face, tourne-les vers le haut en montant, redescends en 3&nbsp;s. Debout ou assise.',v:[{n:'Curl marteau avec rotation',ch:'Élastique jaune sous les pieds',f:'biceps1'},{n:'Curl marteau avec rotation',ch:'Deux haltères de 8&nbsp;kg',f:'biceps'},{n:'Curl marteau avec rotation',ch:'Deux haltères de 10&nbsp;kg',f:'biceps'}]}
};
/* tractions à la salle ; m : ce qu'on met dans le sac */
MV.tractions={d:2,v:[{ch:'Élastique bleu, un pied dedans'},{ch:'Sans poids'},{ch:'Sac à dos de 4&nbsp;kg',m:'les deux haltères de 2&nbsp;kg'},{ch:'Sac à dos de 7&nbsp;kg',m:'les deux haltères de 2&nbsp;kg et les deux de 1,5&nbsp;kg'},{ch:'Sac à dos de 10&nbsp;kg',m:'un haltère de 10&nbsp;kg'}]};
/* t : secondes par série et sa récup ; plus long quand il faut faire les deux jambes. Un tour dure toujours 3 min */
const SE=[
 {id:'pompes',n:'Pompes et ischios',r:"Rien ici ne fatigue les doigts, donc ça passe même la veille de l'escalade. Des ischios forts tiennent mieux les crochets de talon.",x:['pompes','rdl','laterale'],t:[55,70,55]},
 {id:'gainage',n:'Gainage pour le dévers',r:"Des tenues courtes et à fond, pour garder les pieds au mur. Placé de préférence la veille de l'escalade.",x:['hollow','lsit','longue'],t:[60,60,60]},
 {id:'dips',n:'Dips et épaules',r:"Les muscles qui poussent travaillent pendant que ceux qui tirent récupèrent. Placé de préférence le lendemain de l'escalade.",x:['dips','ecartes','developpe'],t:[60,60,60]},
 {id:'traction',n:'Traction et jambes',r:"La séance la plus complète, donc placée loin de l'escalade. Les jambes servent à pousser sur un pied haut, les biceps aux blocages et aux prises inversées.",x:['rowing','squat','biceps'],t:[55,70,55]}
];
/* version au sol, en option, les soirs de jambes lourdes */
MV.ecartes2={...MV.ecartes,c:"Assise en tailleur, dos droit, bras tendus à hauteur d'épaules. Ouvre jusqu'à toucher la poitrine, reviens en 3&nbsp;s.",v:MV.ecartes.v.map((w,i)=>({...w,f:i?'ecartes4':'ecartes2'}))};
MV.developpe2={...MV.developpe,c:'À genoux, fessiers et ventre serrés, sans cambrer. Finis les bras près des oreilles.',v:[{n:'Développé haltères',ch:'Un haltère de 10&nbsp;kg tenu à deux mains'},...MV.developpe.v.slice(1)].map(w=>({...w,f:'developpe2'}))};
const ALT={squat:'thrust',rdl:'pontl',ecartes:'ecartes2',developpe:'developpe2'},cl=x=>x.replace('2','');
const lourd=()=>et.sol===jour(new Date()),xs=s=>s.x.map(x=>lourd()&&ALT[x]||x);
const EC=[['genoux','Genoux hauts sur place'],['cercles','Grands cercles de bras'],['squat','Squats souples'],['chien','Planche, puis chien tête en bas']];
const EC2=[['pedale','Pédalage doux, sur le dos'],['pont','Pont, monte le bassin'],['eventail','Bras en éventail, assise'],['chien','Planche, puis chien tête en bas']];
/* mobilité : une entrée par minute à la fin de chaque ligne ; les six premiers font 8 minutes */
const MO=[
 ['avantbras','Avant-bras','À quatre pattes, doigts vers les genoux, recule doucement.',['']],
 ['enfant',"Posture de l'enfant",'Bras loin devant, aisselles vers le sol.',['']],
 ['ouverture','Ouverture du dos',"À quatre pattes, passe le bras dessous, puis ouvre-le vers le plafond.",[', gauche',', droite']],
 ['fente','Fente basse',"Genou arrière au sol, fessier serré, bassin vers l'avant.",[', gauche',', droite']],
 ['grenouille','Grenouille','Genoux très écartés, avant-bras au sol, recule le bassin.',['']],
 ['essuie','Essuie-glaces',"Assise, pieds écartés, laisse tomber les deux genoux d'un côté, puis de l'autre.",['']],
 ['squatp','Squat profond','Talons au sol, les coudes écartent les genoux.',['']],
 ['ecart','Écart assis','Dos long, penche-toi depuis les hanches.',['','']],
 ['ischios',"Ischios à l'élastique","L'élastique jaune sous le pied, une jambe tendue vers le plafond, l'autre au sol.",[', gauche',', droite']],
 ['dos','Genoux à la poitrine',"Sur le dos, ramène les deux genoux, le bas du dos s'étale au sol.",['']],
 ['mur','Jambes au mur','Relâche tout, respire par le ventre.',['']]
];
const FACILES=[1,1,1,2,1,1,1,2]; /* séries légères sur 4 ; semaines 4 et 8 allégées */

/* ---------- mémoire de l'appareil (versions, semaine, jours faits) */
const CLE='prepa-escalade',et={sol:'',w:{},s0:'2026-12-28',p:{},b:{},d:{},t:{},son:1};
try{Object.assign(et,JSON.parse(localStorage.getItem(CLE)||'{}'))}catch{}
for(const k in et.d)if(et.d[k]==='retour')et.d[k]='mobilite'; /* ancien nom */
/* le départ était prévu le 4 janvier : les téléphones déjà réglés passent une seule fois au 30 décembre, avec leurs jours cochés. dep : jour du premier soir */
if(!et.dep){if(et.s0==='2027-01-04'){et.s0='2026-12-28';if(et.w['2027-01-04'])et.w['2026-12-28']??=et.w['2027-01-04']}et.dep='2026-12-30'}
const garde=()=>{try{localStorage.setItem(CLE,JSON.stringify(et))}catch{}};
const jour=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),lu=d=>plus(d,-(d.getDay()+6)%7);
const date=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const reelle=()=>Math.round((lu(new Date())-date(et.s0))/6048e5)+1,semaine=()=>Math.min(8,Math.max(1,reelle()));
const attend=()=>jour(new Date())<et.s0,finies=()=>reelle()>8; /* avant le départ, après les huit semaines */
const niv=x=>Math.min(MV[x].v.length,et.p[cl(x)]||MV[x].d);
/* par semaine, puis série légère, pas de réglage et mots */
const U={rep:{s:[5,6,7,5,5,6,7,5],l:5,pas:2,m:'répétitions',b:'rép.'},lg:{s:[10,11,12,10,10,11,12,10],l:8,pas:2,m:'répétitions',b:'rép.'},jam:{s:[4,5,6,4,4,5,6,4],l:4,pas:1,m:'répétitions par jambe',b:'rép. par jambe'},len:{s:[10,10,10,10,10,10,10,10],l:8,pas:2,m:'répétitions lentes',b:'rép. lentes'},
 ten:{s:[15,18,20,15,15,18,20,15],l:12,pas:3,h:1,m:'secondes'},lsi:{s:[10,12,15,10,10,12,15,10],l:8,pas:3,h:1,m:'secondes'},cot:{s:[12,15,18,12,12,15,18,12],l:10,pas:3,h:1,max:18,m:'secondes par côté'}};
const cible=(x,dur=1,v=niv(x))=>{const w=MV[x].v[v-1],k=w.u||MV[x].u||'rep',u=U[k],n=Math.min(u.max||99,Math.max(3,(dur?u.s[semaine()-1]:u.l)+(dur?et.b[cl(x)]||0:0)));return{w,k,u,n,h:u.h,t:`${n}\u00a0${u.m}`}};
const series=()=>4-FACILES[semaine()-1];
/* plus facile (-1) ou plus dur (+1) : on change de version, et en bout de liste on joue sur le nombre */
const peut=(x,a)=>{const w=niv(x)+a,b=(et.b[cl(x)]||0)+a*cible(x).u.pas;return w>0&&w<=MV[x].v.length||Math.abs(b)<=2*cible(x).u.pas};
const regle=(x,a)=>{const k=cl(x),w=niv(x)+a;if(!peut(x,a))return;if(w>0&&w<=MV[x].v.length){et.p[k]=w;et.b[k]=0}else et.b[k]=(et.b[k]||0)+a*cible(x).u.pas;garde();refait()};
/* à la semaine 5, chaque exercice passe un cran plus dur, une seule fois ; et.av5 garde les réglages d'avant */
const palier=()=>{const w=semaine(),v=et.av5;
  if(w>4&&!v){et.av5={p:{...et.p},b:{...et.b}};[...SE.flatMap(s=>s.x),'thrust','pontl','tractions'].forEach(x=>{const k=cl(x),n=niv(x)+1;if(n<=MV[x].v.length){et.p[k]=n;et.b[k]=0}else et.b[k]=(et.b[k]||0)+cible(x).u.pas});garde()}
  else if(w<5&&v){if(!v.non){et.p=v.p;et.b=v.b}delete et.av5;garde()}};
const leger=x=>MV[x].v[niv(x)-1].l||Math.max(1,niv(x)-1); /* version de la série légère */
const min=t=>t[0].toLowerCase()+t.slice(1);
const carte=x=>{const c=cible(x),l=4-series(),v=leger(x),z=cible(x,0,v);return`<figure>${figure(c.w.f||x)}</figure><h3>${c.w.n}</h3><p class="ch">${c.w.ch}</p><p class="ser" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i>l?'':'f'}"></i>`).join('')}</p><p class="but"><b>${series()}&nbsp;séries de&nbsp;${c.n}</b> ${c.u.m}</p><p class="lg">D'abord ${l}&nbsp;série${l>1?'s':''} légère${l>1?'s':''}&nbsp;: ${v===niv(x)?z.t+', sans forcer':(z.w.n===c.w.n?'':min(z.w.n)+', ')+min(z.w.ch)+', '+z.t}.</p><p class="c">${MV[x].c}${/sac à dos/i.test(c.w.ch)?" Dans le sac&nbsp;: les deux haltères de 2&nbsp;kg et les deux de 1,5&nbsp;kg, calés dans une serviette.":''}</p><div class="pm"><button data-d="-1" ${peut(x,-1)?'':'disabled'}>Plus facile</button><button data-d="1" ${peut(x,1)?'':'disabled'}>Plus dur</button></div>`};
const refait=()=>document.querySelectorAll('[data-x]').forEach(a=>{const h=carte(a.dataset.x);if(a.h!==h){a.h=h;a.innerHTML=h;anime(a)}});

/* ---------- l'agenda : les séances maison se placent autour des jours de grimpe */
const JR=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
const NOM={grimpe:'Escalade',mobilite:'Mobilité',repos:'Repos',passe:'Passé',...Object.fromEntries(SE.map(s=>[s.id,s.n]))};
const VAL={traction:16,dips:15,pompes:14.5,gainage:14,gainage2:2.4,traction2:2,pompes2:1.8,dips2:1.6,repos:0},base=x=>x.replace('2','');
const auj=()=>(new Date().getDay()+6)%7,cle=n=>jour(plus(lu(new Date()),7*n)); /* n : 0 cette semaine, 1 la suivante */
const grimpes=k=>{const a=Object.keys(et.w).filter(x=>x<=k).sort().pop();return a?et.w[a].g:[]};
/* la semaine se déduit de trois choses : les jours de grimpe, les séances faites et la date du jour.
   Un jour passé sans séance est « Passé » : ce qui n'a pas été fait se replace dans les jours qui restent. */
const agence=(n,g)=>{
  const L=lu(new Date()),a=n?-1:auj(),faits=JR.map((_,i)=>i<=a&&NOM[et.d[jour(plus(L,i))]]?et.d[jour(plus(L,i))]:'');
  const tous=[...grimpes(cle(n-1)).map(x=>x-7),...g,...(et.w[cle(n+1)]?.g??g).map(x=>x+7)];
  const p=JR.map((_,i)=>g.includes(i)?'grimpe':faits[i]||(i<a?'passe':'')),libres=p.flatMap((x,i)=>x?[]:[i]);
  const sac=['traction','dips','pompes','gainage'].filter(x=>!p.includes(x)&&!faits.includes(x));
  /* un soir sans escalade est un soir de renfo : après les quatre séances, on en refait une, le gainage d'abord.
     Seule une semaine sans aucune escalade garde un soir de repos. */
  const reste=libres.length-sac.length;
  if(reste>0)sac.push(...['gainage2','traction2','pompes2','dips2'].slice(0,!g.length?2:libres.length>5?reste+1:4));
  while(sac.length<libres.length)sac.push('repos');
  const pts=sac.map(x=>libres.map(i=>{ /* A : jours depuis la dernière grimpe, B : jours avant la prochaine */
    const A=Math.min(9,...tous.filter(c=>c<i).map(c=>i-c)),B=Math.min(9,...tous.filter(c=>c>i).map(c=>c-i)),tire=B===1?-7-(A===1?4:0):A===1?-4:2;
    return VAL[x]+{traction:tire,dips:(A===1?2:0)-(B===1?1:0)+(B>2?.1:0),pompes:B===1?.5:0,gainage:(B===1?2:0)-(A===1?.5:0)+(A<3?.1:0),repos:0}[base(x)]}));
  let top=-1e9,sol=p;const cur=[];
  const essai=(j,pris,s)=>{
    if(j===libres.length){const q=[...p];cur.forEach((x,i)=>q[libres[i]]=base(x));
      q.forEach((x,i)=>{const y=q[(i+1)%7];if(x==='dips'&&y==='pompes'||x==='pompes'&&y==='dips')s-=3});
      SE.forEach(({id})=>{const t=q.flatMap((x,i)=>x===id?[i]:[]);t.forEach((b,k)=>{if(!k)return;const d=Math.min(b-t[k-1],7-b+t[k-1]);if(d<3)s-=d<2?9:id==='traction'?5:2})}); /* la même séance : trois jours d'écart si possible */
      if(s>top){top=s;sol=q}return}
    sac.forEach((x,i)=>{if(pris>>i&1)return;cur[j]=x;essai(j+1,pris|1<<i,s+pts[i][j])})};
  essai(0,0,0);return sol};
const sem=n=>{const k=cle(n),g=grimpes(k);return{g,p:agence(n,g),av:g.filter(i=>jour(plus(date(k),i))>=et.dep)}}; /* av : jours d'escalade depuis le premier soir */
const salle=()=>({n:4-2*(FACILES[semaine()-1]>1),...MV.tractions.v[niv('tractions')-1]}); /* moitié moins les semaines légères */
const tractions=w=>{const t=w.p.flatMap((x,i)=>x==='traction'?[i]:[]);const g=w.av.length?w.av:w.g;return t.length?[g.find(i=>t.every(j=>{const d=Math.abs(i-j);return Math.min(d,7-d)>1}))??g[0]]:[g[0],g[g.length-1]]};

/* ---------- le mur */
const PL=[[8,84],[21,77],[35,64],[49,57],[63,41],[77,32],[91,14]],PP=[[15,91],[33,78],[17,64.5],[35,51.5],[18,38],[34,25],[16,11.5]];
const courbe=a=>a.length<2?'':a.reduce((s,p,i)=>{if(!i)return`M${p}`;const o=a[i-2]||a[i-1],q=a[i-1],z=a[i+1]||p,k=.17;return`${s}C${q[0]+(p[0]-o[0])*k},${q[1]+(p[1]-o[1])*k} ${p[0]-(z[0]-q[0])*k},${p[1]-(z[1]-q[1])*k} ${p}`},'');
let vue=0;
/* « Soulevé de terre roumain, une jambe » devient « Soulevé de terre » sous un petit dessin */
const court=n=>n.replace(/ \(.*| roumain|, une jambe| aux barres| sous les barres| haltères| marteau avec rotation| à l'élastique| bras longs/g,'');
const sortir=id=>{const s=SE.find(s=>s.id===id);if(!s)return'';
  const t=xs(s).flatMap(x=>[niv(x),leger(x)].map(v=>MV[x].v[v-1].n+' '+MV[x].v[v-1].ch)).join(' ').replace(/&nbsp;/g,' '),h=[8,10].filter(k=>t.includes(` de ${k} kg`)),e=[...new Set([...t.matchAll(/élastique (turquoise|bleu|jaune|textile)/gi)].map(m=>m[1]))];
  return`<p class="note">À sortir&nbsp;: ${[/barre|Dips/.test(t)&&'barres',/chaise/.test(t)&&'chaise',h.length&&`haltères de ${h.join(' et ')}&nbsp;kg`,e.length&&`élastique${e.length>1?'s':''} ${e.join(' et ')}`,/sac à dos/i.test(t)&&'sac à dos de 7&nbsp;kg'].filter(Boolean).join(', ')}.</p>`};
const troupe=x=>{
  const s=SE.find(s=>s.id===x),l=s?xs(s).map(k=>{const w=MV[k].v[niv(k)-1];return[w.f||k,court(w.n),x]}):x==='grimpe'?[['grimpe','À la salle','grimpe'],['ouverture','Dos','mobilite'],['grenouille','Hanches','mobilite']]:x==='mobilite'?MO.slice(2,5).map(m=>[m[0],m[1],x]):[];
  return l.length?`<div class="troupe" style="grid-template-columns:${l.map(([f])=>`minmax(0,${cadre(f)[2]}fr)`).join(' ')}">${l.map(([f,n,id])=>`<a href="#${id}">${figure(f)}<b>${n}</b></a>`).join('')}</div>`:''};
/* ce que disent les tests, en une phrase */
const gains=()=>TESTS.flatMap(([k])=>{const d=note(k,8)-note(k,1);return d>0?[`+${d}${{pompes:d>1?' pompes':' pompe',hollow:'\u00a0s de gainage',lsit:'\u00a0s de L-sit',tractions:d>1?' tractions':' traction'}[k]}`]:[]}).join(', ').replace(/.$/,'$&.');
const mur=()=>{
  const att=attend();if(att)vue=1;$('o0').parentElement.hidden=att;$('o1').textContent=`Semaine du ${jm(plus(lu(new Date()),7))}`;
  const a=vue?-1:auj(),w=sem(vue),tr=tractions(w),L=plus(lu(new Date()),7*vue);
  $('voie').innerHTML=JR.map((j,i)=>{const x=w.p[i],fait=et.d[jour(plus(L,i))],c={grimpe:' vol',mobilite:' mob',repos:' rep',passe:' rep'}[x]||'';
    return`<li class="${i===a?'now ':''}${fait?'fait':''}" style="--x:${PL[i][0]}%;--y:${PL[i][1]}%;--mx:${PP[i][0]}%;--my:${PP[i][1]}%">${i===a?`<div class="grimpeuse">${figure('grimpe','',[14,4,172,126])}</div>`:''}<a${x==='repos'||x==='passe'?'':` href="#${x==='grimpe'?'mobilite':x}"`}${i===a?' aria-current="date"':''}><span class="prise-c"><i class="prise${c}"></i></span><span><b>${j}</b>${x==='grimpe'?(tr.includes(i)?'Escalade et tractions':'Escalade')+'<br>puis mobilité':NOM[x]}${fait?', fait':''}</span></a></li>`}).join('');
  for(const[t,c,P]of[['topoL','cordeL',PL],['topoP','cordeP',PP]]){const bas=P===PL?[[-4,150],[-3.5,98]]:[[P[0][0]-6,112]];$(t).setAttribute('d',courbe([...bas,...P]));$(c).setAttribute('d',courbe([...bas,...P.slice(0,a+1)]))}
  /* ce soir, toujours d'après la semaine en cours */
  const c=vue&&!att?sem(0):w,x=c.p[att?0:auj()],quand=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}).replace(/ 1 /,' 1er ');
  if(att){const n=Math.round((date(et.s0)-date(jour(new Date())))/864e5);
    $('soir').innerHTML=`<p class="quand">Début lundi ${jm(date(et.s0))}</p><p class="quoi">${n>1?`Dans ${n}\u00a0jours`:"C'est demain"}</p>${troupe(x)}<p class="note">Premier soir&nbsp;: ${x==='grimpe'?'escalade, puis mobilité':min(NOM[x])}. D'ici là, coche tes jours d'escalade de la semaine et fais un essai, il ne sera pas compté.</p><button class="go" data-go="${x==='grimpe'?'mobilite':x}">Essayer le minuteur</button>`}
  else{
  $('soir').innerHTML=`<p class="quand">Ce soir, ${quand}</p><p class="quoi">${NOM[x]}</p>${troupe(x)}`+(x==='grimpe'?`<p class="note">${tractions(c).includes(auj())?`À la salle, après l'échauffement&nbsp;: ${salle().n}&nbsp;séries de 3&nbsp;tractions, ${min(salle().ch)}. `:''}En rentrant, mobilité&nbsp;: choisis ta durée.</p><div class="duo"><button class="go" data-go="mobilite" aria-label="Lancer la mobilité, 15 minutes">15&nbsp;min</button><button class="go alt" data-go="mobilite8" aria-label="Lancer la mobilité, 8 minutes">8&nbsp;min</button></div>`:x==='repos'?'<p class="note">Rien de prévu ce soir.</p>':`${sortir(x)}<button class="go" data-go="${x}">Lancer, 15&nbsp;min</button><label class="lourd"><input type="checkbox" id="jl" ${lourd()?'checked':''}><span>Jambes lourdes ce soir&nbsp;: version au sol</span></label>`);
  const m=manque(),ici=x==='grimpe'?m.includes('tractions')&&'note ton maximum de tractions':x!=='repos'&&m.some(k=>k!=='tractions')&&(semaine()>4?'refais tes tests':'fais tes tests de départ');
  if(ici)$('soir').insertAdjacentHTML('beforeend',`<a class="rap" href="#progres">Semaine ${semaine()}&nbsp;: ${ici}</a>`);
  $('soir').insertAdjacentHTML('afterbegin',finies()?`<div class="info"><p><b>Huit semaines faites.</b> ${gains()||'Refais les tests pour voir tes progrès.'}</p><button data-p="suite">Repartir pour huit semaines</button></div>`:semaine()===5&&et.av5&&!et.av5.vu&&!et.av5.non?'<div class="info"><p><b>Semaine 5.</b> Tout passe un cran plus dur, et tu repars à 5&nbsp;répétitions.</p><button data-p="vu">Compris</button><button data-p="non">Garder comme avant</button></div>':'')}
  /* jours cochés, ordre et jours des séances */
  JR.forEach((_,i)=>$('g'+i).checked=w.g.includes(i));
  [0,1].forEach(n=>$('o'+n).setAttribute('aria-pressed',vue===n));
  const js=id=>w.p.flatMap((y,i)=>y===id?[i]:[]),dit=l=>l.map((i,k)=>(k?k<l.length-1?', ':' et ':'')+(k?JR[i].toLowerCase():JR[i])).join('');
  const rang=id=>{const l=js(id);return l.find(i=>i>=a)??(l.length?l[0]+7:99)};
  [...SE].sort((p,q)=>rang(p.id)-rang(q.id)).forEach(s=>$('seances').append($(s.id)));
  const avant=x==='grimpe',mb=$('mobilite');if(avant!==!!(mb.compareDocumentPosition($('seances'))&4))avant?$('seances').before(mb):$('seances').after(mb);
  /* pas de place cette semaine : on donne la date suivante */
  const apres=vue?[]:sem(1).p,lundi=plus(lu(new Date()),7);
  document.querySelectorAll('[data-j]').forEach(p=>{const i=apres.indexOf(p.dataset.j);p.textContent=dit(js(p.dataset.j))||(i<0?vue?'Pas la semaine suivante':'Pas cette semaine':`Prochaine fois\u00a0: ${JR[i].toLowerCase()} ${jm(plus(lundi,i))}`)});
  document.querySelectorAll('.je').forEach(e=>e.textContent=dit(w.g)||"Coche tes jours d'escalade en haut de la page");
  const T=w.g.filter(i=>tr.includes(i)),S=w.g.filter(i=>!tr.includes(i)),noms=l=>l.length?'\u00a0: '+l.map(i=>JR[i].toLowerCase()).join(', '):'';
  const G=salle();$('gn').textContent=G.n;$('gc').innerHTML=G.ch+(G.m?`&nbsp;: ${G.m}`:'');document.querySelectorAll('#gp button').forEach(b=>b.disabled=!MV.tractions.v[niv('tractions')-1+ +b.dataset.d]);
  $('gt').textContent=noms(T);$('gs').textContent=noms(S);
  anime($('voie'));anime($('soir'));plis();
};
$('choix').insertAdjacentHTML('beforeend',JR.map((j,i)=>`<label><input type="checkbox" id="g${i}" value="${i}" aria-label="${j}"><span aria-hidden="true">${j.slice(0,3)}</span></label>`).join(''));
$('soir').addEventListener('change',e=>{if(e.target.id!=='jl')return;et.sol=e.target.checked?jour(new Date()):'';garde();cartes();mur();anime(document);$('jl').focus()});
const toutRevoir=()=>{vue=0;palier();mur();semaines();bilan();refait()};
$('soir').addEventListener('click',e=>{const q=e.target.closest('[data-p]')?.dataset.p;if(!q)return;
  if(q==='vu')et.av5.vu=1;
  else if(q==='non'){et.p=et.av5.p;et.b=et.av5.b;et.av5={non:1}}
  else{(et.h??=[]).push({s0:et.s0,t:et.t});et.t={1:{...et.t[8]}};et.s0=jour(lu(new Date()));et.dep=jour(new Date());et.b={};et.r={};delete et.av5} /* les tests de fin deviennent ceux du départ */
  garde();toutRevoir()});
$('choix').addEventListener('change',e=>{
  const i=+e.target.value,g=grimpes(cle(vue));et.w[cle(vue)]={g:e.target.checked?[...g,i].sort():g.filter(x=>x!==i)};
  garde();mur()});
$('gp').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;et.p.tractions=niv('tractions')+ +b.dataset.d;garde();mur();bilan();if(b.disabled)(b.previousElementSibling||b.nextElementSibling).focus()});
[0,1].forEach(n=>$('o'+n).onclick=()=>{vue=n;mur()});

/* ---------- sur téléphone : la partie du soir s'ouvre toute seule, un appui ouvre ou replie les autres */
const ouverts=new Set();let duSoir='';
const plis=()=>{
  const x=attend()?sem(1).p[0]:sem(0).p[auj()],id=x==='grimpe'?'mobilite':x;
  if(id!==duSoir){ouverts.delete(duSoir);ouverts.add(duSoir=id)}
  document.querySelectorAll('.pli').forEach(s=>{const o=ouverts.has(s.id);s.classList.toggle('plie',!o);s.querySelector('.plih button').setAttribute('aria-expanded',o)})};
document.addEventListener('click',e=>{
  const b=e.target.closest('.plih button'),a=e.target.closest('a[href^="#"]');
  if(b){const id=b.closest('section').id;if(!ouverts.delete(id))ouverts.add(id);plis()}
  else if(a){ouverts.add(a.hash.slice(1));plis()}});

/* ---------- séances */
const cartes=()=>{$('seances').innerHTML=SE.map(s=>`<section class="seance pli" id="${s.id}"><h2 class="plih"><button type="button" aria-expanded="false"><span><small data-j="${s.id}"></small>${s.n}</span></button></h2><div class="w"><div class="tete"><div><p class="j" data-j="${s.id}"></p><h2>${s.n}</h2><p class="r">${s.r}</p></div><button class="go" data-go="${s.id}">Lancer, 15&nbsp;min</button></div><div class="mvts">${xs(s).map(x=>`<article data-x="${x}"></article>`).join('')}</div></div></section>`).join('');
$('post').innerHTML=MO.map(([f,n,c,m])=>`<div>${figure(f)}<h3>${n}</h3><p><b>${m.length<2?'1&nbsp;min':m[0]?'2&nbsp;min, 1&nbsp;par côté':'2&nbsp;min'}.</b> ${c}</p></div>`).join('');refait()};
cartes();
$('seances').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const a=b.closest('[data-x]'),d=b.dataset.d;regle(a.dataset.x,+d);const c=a.querySelector(`[data-d="${d}"]`);(c.disabled?a.querySelector(`[data-d="${-d}"]`):c).focus()});

/* ---------- huit semaines */
const jm=d=>d.toLocaleDateString('fr-FR',{day:'numeric',month:'long'}).replace(/^1 /,'1er ').replace(' ','\u00a0');
const semaines=()=>{const w=semaine(),d=date(et.s0);
  $('ws').textContent=attend()?`Début lundi ${jm(d)}`:finies()?'Terminées':`Semaine ${w} sur 8`;$('dates').textContent=`Huit semaines, du ${jm(et.dep>et.s0&&et.dep<jour(plus(d,7))?date(et.dep):d)} au ${jm(plus(d,55))}`;
  $('sem').innerHTML=FACILES.map((f,i)=>`<button data-w="${i+1}" aria-pressed="${!attend()&&!finies()&&w===i+1}" aria-label="Semaine ${i+1}, ${4-f} séries de ${U.rep.s[i]}">${[0,1,2].map(k=>`<i class="${k<4-f?'':'f'}"></i>`).join('')}S${i+1}<small>${4-f} séries<br>de ${U.rep.s[i]}</small></button>`).join('')};
$('sem').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;et.s0=jour(plus(lu(new Date()),-7*(b.dataset.w-1)));if(b.dataset.w==='1')et.dep=jour(new Date());garde();toutRevoir()});

/* ---------- progrès : mêmes tests en semaine 1 et en semaine 8, gardés dans l'appareil.
   En début de programme, le résultat choisit aussi la version de départ (seuils estimés). */
const TESTS=[
 ['pompes','Pompes au sol',"Le plus possible d'affilée",n=>n<6?1:n<12?2:n<20?3:4],
 ['hollow','Gainage creux','Jambes tendues, le plus longtemps possible',n=>n<12?1:n<36?2:3,1],
 ['lsit','L-sit aux barres','Genoux pliés, le plus longtemps possible',n=>n<20?1:n<40?2:3,1],
 ['tractions','Tractions',"À la salle après l'échauffement, le plus possible d'affilée",n=>n<4?1:n<7?2:n<9?3:n<12?4:5]
];
const note=(k,s)=>et.t[s]?.[k],colonne=()=>semaine()>4?8:1;
const manque=()=>{const w=semaine();return!attend()&&(w===1||w===8)?TESTS.map(t=>t[0]).filter(k=>note(k,w)==null):[]};
const bilan=()=>{
  $('tests').innerHTML=TESTS.map(([k,n,q,reg,h])=>{const[a,b]=[note(k,1),note(k,8)],d=b-a;
    return`<tr><th scope="row">${n}<small>${q}${h?', en secondes':''}</small>${reg&&a!=null&&et.r?.[k]&&semaine()<5?`<small class="reg">Départ réglé&nbsp;: ${min(MV[k].v[et.r[k]-1].ch)}</small>`:''}${h?`<button type="button" data-c="${k}">Chrono</button>`:''}</th>${[1,8].map(s=>`<td><input type="number" inputmode="numeric" min="0" max="999" data-t="${k}" data-s="${s}" value="${note(k,s)??''}" aria-label="${n}, semaine ${s}${h?', en secondes':''}"></td>`).join('')}<td class="g">${a==null||b==null?'':(d>0?'+':'')+d}</td></tr>`}).join('');
  const f=Object.keys(et.d).filter(k=>k>=et.s0).length,m=manque().length;
  $('ps').textContent=attend()?`À partir du lundi ${jm(date(et.s0))}`:m?`Semaine ${semaine()} : ${m} test${m>1?'s':''} à faire`:f?`${f} soir${f>1?'s':''} fait${f>1?'s':''}`:'';
  $('faits').textContent=f?`Soirs faits depuis le début\u00a0: ${f}.`:'Chaque soir terminé avec le minuteur sera compté ici.'};
const inscris=(k,s,v)=>{
  const n=v===''||!(+v>=0)?null:Math.min(999,Math.round(+v)),t=TESTS.find(t=>t[0]===k);(et.t[s]??={})[k]=n;
  if(s===1&&n!=null&&t[3]&&semaine()<3){et.p[k]=t[3](n);et.b[k]=0;(et.r??={})[k]=et.p[k];refait()}
  garde();bilan();mur()};
$('tests').addEventListener('change',e=>{const i=e.target;if(i.dataset.t)inscris(i.dataset.t,+i.dataset.s,i.value)});
/* chrono : trois bips, puis le temps monte jusqu'à l'appui suivant */
let chr=null;
$('tests').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;
  if(chr){const c=chr;clearInterval(c.i);chr=null;veille(0);const t=Math.floor((performance.now()-c.t0)/1e3);b.classList.remove('on');b.textContent='Chrono';
    if(t>0&&c.k===b.dataset.c){bip(523,.12);bip(523,.2,.17);inscris(c.k,colonne(),t)}return}
  ctx??=new(window.AudioContext||window.webkitAudioContext)();ctx.resume?.();veille(1);
  let vu=-1;const c=chr={k:b.dataset.c,t0:performance.now()+5000};b.classList.add('on');
  const pas=()=>{const t=Math.floor((performance.now()-c.t0)/1e3);if(t===vu)return;vu=t;
    if(t<0){b.textContent=`En place\u00a0: ${-t}`;if(t>-4)bip(880,.13)}else{b.textContent=`Stop, ${t}\u00a0s`;if(!t){bip(1175,.42);parle('Tiens',300)}else if(t%10===0)parle(`${t} secondes`)}};
  pas();c.i=setInterval(pas,100)});

/* ---------- minuteur : une liste d'étapes {k,d,l,n,q,p,f} */
const etapes=id=>{
  if(id.startsWith('mobilite'))return MO.slice(0,id==='mobilite'?99:6).flatMap(([f,n,c,m])=>m.map((s,i)=>({k:'m',d:60,l:'Mobilité',n:n+s,q:c,p:!s&&i?'Deuxième minute, un peu plus loin.':'',f,mir:s===', droite'})));
  const s=SE.find(s=>s.id===id),fac=FACILES[semaine()-1],E=(lourd()?EC2:EC).map(([f,n])=>({k:'w',d:30,l:'Échauffement',n,f}));
  for(let r=1;r<5;r++)xs(s).forEach((x,j)=>{
    const dur=r>fac,c=cible(x,dur,dur?niv(x):leger(x)),base={n:c.w.n,ch:c.w.ch,c,fac:!dur,f:c.w.f||x,x,r};
    const ph=c.k==='cot'?[['Côté gauche',c.n],['Change de côté',4,1],['Côté droit',c.n]]:c.h?[['Tiens',c.n]]:[[dur?'À toi':'Série légère',s.t[j]-20]];
    E.push(...ph.map(([l,d,z])=>({...base,k:z?'r':'e',d,l})),{k:'r',d:s.t[j]-ph.reduce((a,p)=>a+p[1],0),l:'Récup',suite:1,r});
  });
  E.push({k:'c',d:60,l:'Retour au calme',n:'Jambes au mur',q:'Respire par le ventre, relâche tout.',p:'',f:'mur'});
  E.forEach((e,i)=>{if(e.suite){const z=E[i+1];Object.assign(e,{n:`<small>Ensuite</small>${z.n}`,q:z.c?(z.fac?'Série légère, ':'')+z.c.t:z.q,p:z.ch||'',f:z.f})}});
  return E;
};
let M=null,ctx=null,verrou=null;
const total=E=>E.reduce((a,e)=>a+e.d,0);
const bip=(f,d=.14,dans=0)=>{if(!et.son||!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+dans;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.6,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+d+.02)};
const syn=window.speechSynthesis,MODES=syn?[1,2,0]:[2,0],SONS={1:'Voix',2:'Bips',0:'Muet'}; /* 1 voix et bips, 2 bips, 0 rien */
if(!MODES.includes(et.son))et.son=MODES[0];
const oral=t=>t.replace(/<[^>]*>/g,' ').replace(/&nbsp;|\u00a0/g,' ').replace(/ \([^)]*\)/g,'').replace(/ × /g,' fois ').replace(/ kg\b/g,' kilos').replace(/ cm\b/g,' centimètres').replace(/\b1 s\b/g,'1 seconde').replace(/(\d) s\b/g,'$1 secondes');
let mots=null;
/* voix françaises, la meilleure d'abord ; Android écrit fr_FR au lieu de fr-FR */
const voix=()=>{const q=v=>(/^fr[-_]FR/i.test(v.lang)?2:0)+(/premium|enhanced|natural|améliorée|google/i.test(v.name)?1:0);return(syn?.getVoices()??[]).filter(v=>/^fr/i.test(v.lang)).sort((a,b)=>q(b)-q(a))};
const parle=(t,dans=0)=>{if(et.son!==1||!syn||!t)return;try{
  const v=voix()[0];
  mots=new SpeechSynthesisUtterance(oral(t));mots.lang='fr-FR';if(v)mots.voice=v;mots.rate=1.05;
  const m=mots,va=()=>{if(m===mots)syn.speak(m)};if(syn.speaking||syn.pending){syn.cancel();dans=Math.max(dans,90)}
  dans?setTimeout(va,dans):va()}catch{}};
const chut=()=>{mots=null;try{syn?.cancel()}catch{}};
/* une phrase pour présenter une étape ; la version n'est dite que si elle est nouvelle */
const presente=z=>{let t=z.n;if(z.c){const v=z.n+z.ch;if(M.dit[z.x]!==v){M.dit[z.x]=v;t+=`. ${z.ch}`}t+=`. ${z.fac?'Série légère, ':''}${z.c.t}.`}return t};
const annonce=(e,av,ap)=>{const z=M.E[M.i+1],passe=n=>av>n&&ap<=n;
  if(e.k==='e'&&passe(5)&&e.d>8)parle(e.c.h?'Encore 5 secondes':'Fin dans 5 secondes');
  else if(e.suite&&passe(10))parle(`Dans 10 secondes : ${z.n}`);
  else if(e.k==='w'&&z.k==='e'&&passe(10))parle(`Dans 10 secondes : ${presente(z)}`);
  else if((e.k==='w'&&z.k==='w'||e.k==='m'&&z&&z.n!==e.n)&&passe(5))parle(`Ensuite : ${z.n}`)};
const vibre=n=>{try{navigator.vibrate?.(n)}catch{}};
const veille=async on=>{try{if(on&&!verrou)verrou=await navigator.wakeLock.request('screen');else if(!on){await verrou?.release();verrou=null}}catch{verrou=null}return!!verrou};
const montre=()=>{
  const e=M.E[M.i],s=SE.find(s=>s.id===M.id),reps=e.k==='e'&&!e.c.h;
  $('t').dataset.k=e.k;$('tl').textContent=e.l;$('te').innerHTML=e.n;$('tq').innerHTML=e.k==='e'?e.ch:e.q||'\u00a0';$('tp').innerHTML=e.k==='e'?'':e.p||'';
  $('tz').textContent=e.k==='e'?"J'ai fini":'Passer';
  const av=M.E[M.i-1];$('ti').innerHTML=e.suite&&av?.c&&!av.fac?`<span>${av.n}, c'était</span><button data-a="1">Trop facile</button><button data-a="-1">Trop dur</button>`:'';
  $('tn').innerHTML=(s?s.n:'Mobilité')+(e.r?`<br>série ${e.r} sur 4`:'');
  if($('tv').dataset.f!==e.f+!!e.mir){$('tv').dataset.f=e.f+!!e.mir;vus.forEach(v=>$('tv').contains(v)&&vus.delete(v));$('tv').innerHTML=figure(e.f,e.mir?'mir':'');anime($('tv'))}
  chiffre();
};
const chiffre=()=>{
  const e=M.E[M.i],r=Math.ceil(e.d-M.t);
  if(!M.fin){if(e.k==='e'&&!e.c.h){$('tc').innerHTML=`${e.c.n}<small>${e.c.u.b}</small>`;$('tp').textContent=`Récup dans ${r}\u00a0s`}else{$('tc').innerHTML=`${r}<small>s</small>`;const z=M.E[M.i+1];if((e.k==='w'||e.k==='m')&&z&&r<=10&&z.n!==e.n)$('tp').innerHTML=`Ensuite&nbsp;: ${z.n}`}}
  $('t').style.setProperty('--p',M.fin?0:Math.min(1,Math.max(0,M.t)/e.d).toFixed(3));
  const fait=M.E.slice(0,M.i).reduce((a,x)=>a+x.d,0)+M.t;
  [...$('tg').children].forEach((x,i)=>x.style.setProperty('--v',Math.max(0,Math.min(1,fait/60-i))*100+'%'));
  $('tb').textContent=M.fin?'Terminer':M.run?'Pause':M.t||M.i?'Reprendre':'Démarrer';
};
const sonne=(e,dans=380)=>{
  if(e.k==='e'){bip(1175,.42);vibre(180);parle(e.c.h?`${e.l}, ${e.d} secondes`:`${e.l}, ${e.c.t}`,dans)}
  else if(e.k==='r'){bip(523,.12);bip(523,.2,.17);vibre([70,60,70]);parle(e.suite?`Récup. Ensuite : ${presente(M.E[M.i+1])}`:e.l,dans)}
  else{bip(740,.25);vibre(90);const pareil=e.k==='m'&&M.E[M.i-1]?.n===e.n;
    parle(pareil?'Deuxième minute, un peu plus loin.':`${M.i?e.k==='c'?'Retour au calme. ':'':e.k==='w'?"C'est parti. Échauffement : ":"C'est parti. "}${e.n}. ${e.q||''}`,dans)}};
/* fin : les sept soirs de la semaine en voie, la corde jusqu'à ce soir, et la suite */
const arrivee=()=>{
  if(attend()){$('t').dataset.k='fin';$('tn').textContent=$('tl').textContent=$('tc').textContent=$('tp').textContent=$('ti').innerHTML='';$('te').textContent='Essai terminé';$('tq').textContent=`Début lundi ${jm(date(et.s0))}`;return}
  const a=auj(),w=sem(0),L=lu(new Date()),pt=i=>[23+i*11.4,90-i*12.6],f=JR.map((_,i)=>!!et.d[jour(plus(L,i))]),n=f.filter(Boolean).length,p=a<6?w.p[a+1]:sem(1).p[0],l=JR.map((_,i)=>pt(i));
  $('t').dataset.k='fin';$('tn').textContent='';$('tl').textContent='';$('tc').textContent='';$('ti').innerHTML='';
  $('te').textContent='Séance faite';$('tq').textContent=`${n} soir${n>1?'s':''} fait${n>1?'s':''} cette semaine`;$('tp').textContent=`Demain : ${p==='grimpe'?'escalade, puis mobilité':min(NOM[p])}`;
  $('tv').dataset.f='';$('tv').innerHTML=`<div class="arr"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="topo" d="${courbe([[-12,97],[5,95],...l])}"/><path class="corde" d="${courbe([[-12,97],[5,95],...l.slice(0,a+1)])}"/></svg>${l.map(([x,y],i)=>`<span class="${f[i]?'fait':''}${i===a?' ici':''}${i>a?' av':''}" style="left:${x}%;top:${y}%">${i===a?`<span class="grimpeuse">${figure('grimpe','',[14,4,172,126])}</span>`:''}<span class="prise-c"><i class="prise${w.p[i]==='grimpe'?' vol':!f[i]&&i<a?' rep':''}"></i></span><b>${JR[i][0]}</b></span>`).join('')}</div>`;anime($('tv'))};
const va=(i,son=1)=>{
  if(i>=M.E.length){M.fin=1;M.run=0;M.i=M.E.length-1;M.t=M.E[M.i].d;if(!attend())et.d[jour(new Date())]=M.id.replace('8','');garde();bilan();montre();arrivee();[660,880,1175].forEach((f,k)=>bip(f,.3,k*.18));parle('Séance faite. Bravo.',700);veille(0);mur();return}
  M.fin=0;M.i=Math.max(0,i);M.t=0;if(son)sonne(M.E[M.i]);montre();
};
const tic=()=>{
  if(!M||!M.run)return;const n=performance.now();let d=(n-M.der)/1e3;M.der=n;
  if(d>120){M.run=0;chiffre();return}
  while(d>0&&M.run){const e=M.E[M.i],r=e.d-M.t;
    if(d>=r){d-=r;va(M.i+1,d<1)}
    else{const av=Math.ceil(r);M.t+=d;d=0;const ap=Math.ceil(e.d-M.t);if(ap<av){if(ap<4&&ap>0)bip(880,.13);annonce(e,av,ap)}chiffre()}}
};
setInterval(tic,200);
const joue=on=>{if(on){ctx??=new(window.AudioContext||window.webkitAudioContext)();ctx.resume?.();M.der=performance.now();if(et.son===1&&M.i===0&&syn.getVoices().length&&!voix().length)$('tp').textContent='Pas de voix française sur ce téléphone, seuls les bips sonnent.';veille(1).then(ok=>{if(!ok&&M&&M.i===0&&M.E[0].k==='w')$('tp').textContent="Si l'écran s'éteint, allonge le verrouillage automatique du téléphone."})}else{veille(0);chut()}M.run=on;chiffre()};
const ouvre=(id,d)=>{const E=etapes(id);M={id,E,i:0,t:0,run:0,dit:{},...d};$('tv').dataset.f='';$('tg').innerHTML='<i></i>'.repeat(total(E)/60);$('ts').textContent=SONS[et.son];if(!$('t').open)$('t').showModal();montre()};
const ferme=()=>{chut();if(M?.id==='mobilite'&&M.i>7&&!attend()){et.d[jour(new Date())]=M.id;garde();mur()}if(M)M.run=0;veille(0);M=null;if($('t').open)$('t').close()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){ouvre(b.dataset.go);joue(true);sonne(M.E[0],0)}});
$('ti').addEventListener('click',ev=>{
  const a=+ev.target.dataset.a;if(!a)return;const x=M.E[M.i-1].x,ok=peut(x,a);regle(x,a);
  M.E=etapes(M.id);montre();const c=cible(x),q=M.E.slice(M.i).some(z=>z.k==='e'&&z.x===x)?'Prochaine série':'La prochaine fois';
  $('ti').innerHTML=ok?`<span>${q}&nbsp;: ${c.w.n}, ${min(c.w.ch)}, ${c.t}</span>`:`<span>C'est déjà le maximum prévu. Ralentis la descente à 5&nbsp;s.</span>`});
$('tb').onclick=()=>M.fin?ferme():joue(!M.run);
$('ta').onclick=()=>va(M.t>2&&!M.fin?M.i:M.i-1);/* fini en avance : les secondes restantes passent dans la récup, la minute garde sa durée */
$('tz').onclick=()=>{if(M.fin)return ferme();const e=M.E[M.i],reste=e.d-M.t;va(M.i+1);if(e.k==='e'&&!M.fin){M.t=-reste;chiffre()}};
$('tx').onclick=ferme;$('t').addEventListener('close',()=>{if(M)ferme()});
$('ts').onclick=()=>{et.son=MODES[(MODES.indexOf(et.son)+1)%MODES.length];garde();$('ts').textContent=SONS[et.son];chut();bip(740);if(et.son===1)parle('Voix activée',300)};
$('t').addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('tz').click();else if(e.key==='ArrowLeft')$('ta').click()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&M?.run){verrou=null;veille(1);tic()}});

/* rouverte un autre jour sans avoir été fermée : on se remet au bon soir */
let ne=jour(new Date());
const nouveauJour=()=>{if(jour(new Date())===ne||M||document.hidden)return;scrollTo(0,0);location.reload()};
document.addEventListener('visibilitychange',nouveauJour);setInterval(nouveauJour,6e4);

/* ---------- départ */
const demarre=()=>{palier();mur();semaines();bilan();refait();anime(document);
  if(!fixe){let der=0;const boucle=ts=>{if(ts-der>32){der=ts;const o=$('t').open;vus.forEach(s=>{if(!o||$('t').contains(s))dessine(s,phase(F[s.dataset.f],ts))})}requestAnimationFrame(boucle)};requestAnimationFrame(boucle)}};
demarre();
/* ---------- l'appli : copie hors connexion, et résultats que le téléphone n'efface pas */
if('serviceWorker'in navigator&&/^https|localhost/.test(location.protocol+location.hostname)){navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.ready.then(()=>$('hc').textContent='La copie hors connexion est prête sur ce téléphone.')}
/* le navigateur propose l'installation : un seul bouton à toucher */
let propose=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();propose=e;$('inst').hidden=false;$('im').hidden=true});
addEventListener('appinstalled',()=>{$('inst').hidden=true;$('im').hidden=false;$('im').textContent="L'appli est installée : ouvre-la depuis son icône."});
$('inst').onclick=()=>propose?.prompt();
if(/iPhone|iPad/.test(navigator.userAgent))$('im').textContent="Dans Safari, touche Partager, puis « Sur l'écran d'accueil ».";
$('essai').onclick=()=>{
  ctx??=new(window.AudioContext||window.webkitAudioContext)();ctx.resume?.();const son=et.son;et.son=1;bip(880,.13);bip(880,.13,.4);bip(1175,.42,.8);vibre(180);
  const n=syn?.getVoices().length,ok=voix().length;if(ok||!n)parle('À toi, 5 répétitions',1300);et.son=son;
  $('vx').textContent=ok||syn&&!n?"Trois bips, puis « À toi, 5 répétitions ». Rien entendu ? Monte le volume des médias.":"Ce téléphone n'a pas de voix française : les bips marchent quand même. Pour la voix, installe l'appli de synthèse vocale de Google depuis le Play Store, puis rouvre la page."};
if(matchMedia('(display-mode:standalone)').matches)navigator.storage?.persist?.().catch(()=>{});
/* ---------- sauvegarde : un lien qui contient les résultats. Ils sont après le #, le navigateur ne les envoie donc pas au site */
const tube=async(d,s)=>new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(s)).arrayBuffer());
const emballe=async o=>btoa(String.fromCharCode(...await tube(JSON.stringify(o),new CompressionStream('deflate-raw')))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const deballe=async t=>JSON.parse(new TextDecoder().decode(await tube(Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw'))));
/* d'un lien reçu, on ne garde que ce que l'appli connaît : des dates, des jours et des nombres */
const propre=o=>{
  const D=/^\d{4}-\d\d-\d\d$/,a=Object.hasOwn,nb=(v,x,y)=>Number.isInteger(v)&&v>=x&&v<=y,trie=(x,f)=>Object.fromEntries(Object.entries(x&&typeof x==='object'?x:{}).filter(([k,v])=>f(k,v))),
    p=x=>trie(x,(k,v)=>a(MV,k)&&nb(v,1,9)),b=x=>trie(x,(k,v)=>a(MV,k)&&nb(v,-60,60)),t=x=>Object.fromEntries([1,8].map(s=>[s,trie(x?.[s],(k,v)=>TESTS.some(t=>t[0]===k)&&nb(v,0,999))]));
  if(!D.test(o?.s0))throw new Error('lien illisible');
  const r={s0:o.s0,dep:D.test(o.dep)?o.dep:o.s0,w:{},d:trie(o.d,(k,v)=>D.test(k)&&typeof v==='string'&&a(NOM,v)),p:p(o.p),b:b(o.b),r:p(o.r),t:t(o.t),son:nb(o.son,0,9)?o.son:1};
  for(const[k,v]of Object.entries(o.w||{}))if(D.test(k)&&Array.isArray(v?.g))r.w[k]={g:[...new Set(v.g.filter(i=>nb(i,0,6)))].sort()};
  if(o.av5)r.av5=o.av5.non?{non:1}:{p:p(o.av5.p),b:b(o.av5.b),...(o.av5.vu?{vu:1}:{})};
  if(Array.isArray(o.h))r.h=o.h.filter(x=>D.test(x?.s0)).map(x=>({s0:x.s0,t:t(x.t)}));
  return r};
$('cop').onclick=async()=>{
  const u=`${location.origin}${location.pathname}#r=${await emballe(et)}`,copie=async()=>{await navigator.clipboard.writeText(u);return'Lien copié : colle-le dans un message à toi-même. '};
  let dit='';try{if(navigator.share)await navigator.share({title:'Renfo, mes résultats',url:u});else dit=await copie()}catch(e){if(e.name==='AbortError')return;try{dit=await copie()}catch{$('cs').textContent="Ce navigateur ne sait pas partager de lien. Ouvre la page dans Chrome.";return}}
  $('cs').textContent=dit+'Garde ce lien pour toi, il contient tes résultats.'};
const recoit=()=>{const m=/^#r=([\w-]+)$/.exec(location.hash);if(!m)return;history.replaceState(null,'',location.pathname);
  deballe(m[1]).then(propre).then(o=>{const n=Object.keys(o.d).length;if(confirm(`Reprendre les résultats de ce lien (${n} soir${n>1?'s':''} fait${n>1?'s':''}) ? Ils remplacent ceux de ce téléphone.`)){localStorage.setItem(CLE,JSON.stringify(o));location.reload()}},()=>alert("Ce lien est incomplet. Renvoie-le depuis l'autre téléphone."))};
recoit();addEventListener('hashchange',recoit);
}
