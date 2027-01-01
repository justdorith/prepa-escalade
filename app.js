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
/* en attendant d'avoir des haltères de 6 kg : 10 kg à deux mains, soit 5 kg par bras. La phrase disparaît toute seule le 16 janvier */
const ATTEND=Date.now()<Date.UTC(2027,0,16),SIX='Deux haltères de 6&nbsp;kg'+(ATTEND?', ou un de 10&nbsp;kg à&nbsp;deux&nbsp;mains':'');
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
 developpe:{d:1,de:'2027-01-02',avant:'Deux haltères de 8&nbsp;kg',c:'Debout, fessiers et ventre serrés, sans cambrer. Finis les bras près des oreilles, redescends en 3&nbsp;s.',v:[{n:'Développé haltères',ch:SIX,u:'moy',f:'developpe'},{n:'Développé haltères',ch:'Deux haltères de 8&nbsp;kg, avec élan des jambes',f:'dev1'},{n:'Développé haltères',ch:'Deux haltères de 8&nbsp;kg',f:'developpe',l:1},{n:'Développé haltères',ch:'Deux haltères de 10&nbsp;kg',f:'developpe',l:1}]},
 rowing:{d:3,c:'Une main par barre, corps gainé. Tire la poitrine entre les barres, pause 1&nbsp;s en haut.',v:[{n:'Tirage sous les barres',ch:'Genoux pliés',f:'row1'},{n:'Tirage sous les barres',ch:'Jambes tendues',f:'rowing'},{n:'Tirage sous les barres',ch:'Pieds sur une chaise',f:'row3'},{n:'Tirage sous les barres',ch:'Pieds sur une chaise, pause 3&nbsp;s en haut',f:'row4'}]},
 squat:{d:2,c:'Le genou suit la pointe du pied. Descends en 3&nbsp;s, pousse dans le talon pour remonter.',v:[{n:'Squat haltères',ch:'Deux haltères de 10&nbsp;kg',u:'lg',f:'squat2'},{n:'Fente bulgare',ch:'Deux haltères de 10&nbsp;kg, pied arrière sur le canapé',u:'jam',f:'bulgare'},{n:'Fente bulgare',ch:'Deux haltères de 10&nbsp;kg, sac à dos de 7&nbsp;kg',u:'jam',f:'bulgare2'},{n:'Squat sur une jambe',ch:'Une main sur la barre',u:'jam',f:'pistolb',l:2}]},
 thrust:{d:2,u:'jam',c:'Un pied au sol, monte le bassin à hauteur des épaules, pause 1&nbsp;s.',v:[{n:'Hip thrust une jambe',ch:'Dos au sol',f:'thrust1'},{n:'Hip thrust une jambe',ch:'Haut du dos sur le canapé',f:'thrust'},{n:'Hip thrust une jambe',ch:'Dos au canapé, un haltère de 10&nbsp;kg sur le bassin',f:'thrust3'}]},
 biceps:{d:2,c:'Coudes collés au corps. Pars paumes face à face, tourne-les vers le haut en montant, redescends en 3&nbsp;s. Debout ou assise.',v:[{n:'Curl marteau avec rotation',ch:'Élastique jaune sous les pieds',f:'biceps1'},{n:'Curl marteau avec rotation',ch:'Deux haltères de 8&nbsp;kg',f:'biceps'},{n:'Curl marteau avec rotation',ch:'Deux haltères de 10&nbsp;kg',f:'biceps'}]}
};
/* t : secondes par série et sa récup ; plus long quand il faut faire les deux jambes. Un tour dure toujours 3 min */
const SE=[
 {id:'pompes',n:'Pompes et ischios',r:"Rien ici ne fatigue les doigts, donc ça passe même la veille de l'escalade. Des ischios forts tiennent mieux les crochets de talon.",x:['pompes','rdl','laterale'],t:[55,70,55]},
 {id:'gainage',n:'Gainage pour le dévers',r:"Des tenues courtes et à fond, pour garder les pieds au mur. Placé de préférence la veille de l'escalade.",x:['hollow','lsit','longue'],t:[60,60,60]},
 {id:'dips',n:'Dips et épaules',r:"Les muscles qui poussent travaillent pendant que ceux qui tirent récupèrent. Placé de préférence le lendemain de l'escalade.",x:['dips','ecartes','developpe'],t:[60,60,60]},
 {id:'traction',n:'Tirage et jambes',r:"La séance la plus complète, donc placée loin de l'escalade. Les jambes servent à pousser sur un pied haut, les biceps aux blocages et aux prises inversées.",x:['rowing','squat','biceps'],t:[55,70,55]}
];
/* version au sol, en option, les soirs de jambes lourdes */
MV.ecartes2={...MV.ecartes,c:"Assise en tailleur, dos droit, bras tendus à hauteur d'épaules. Ouvre jusqu'à toucher la poitrine, reviens en 3&nbsp;s.",v:MV.ecartes.v.map((w,i)=>({...w,f:i?'ecartes4':'ecartes2'}))};
MV.developpe2={...MV.developpe,c:'À genoux, fessiers et ventre serrés, sans cambrer. Finis les bras près des oreilles, redescends doucement.',v:[MV.developpe.v[0],{n:'Développé haltères',ch:'Deux haltères de 6&nbsp;kg, descente en 4&nbsp;s'},...MV.developpe.v.slice(2)].map(w=>({...w,f:'developpe2'}))};
const ALT={squat:'thrust',rdl:'pontl',ecartes:'ecartes2',developpe:'developpe2'},cl=x=>x.replace('2','');
const lourd=()=>et.sol===ajd(),xs=s=>s.x.map(x=>lourd()&&ALT[x]||x);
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

/* ---------- le carnet, gardé dans l'appareil. On n'y note que des faits ; la semaine et la difficulté s'en déduisent.
   d : renfo fait, m : mobilité, e : escalade, l : renfo fait au sol, o : pas disponible ('r' repos, 'n' pas fait), n : note, q : question déjà posée
   f : réglages à la main, +1 ou -1 par exercice ; b0 : version et cran de départ
   hab : jours d'escalade habituels, w : semaines qui ont leurs propres jours ; c : cycles de huit semaines déjà fêtés */
const CLE='prepa-escalade',et={v:2,sol:'',hab:[],w:{},s0:'2026-12-28',dep:'2026-12-30',d:{},m:{},e:{},l:{},o:{},n:{},q:{},f:{},b0:{},c:0,son:1,vue:'s'};
const jour=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),lu=d=>plus(d,-(d.getDay()+6)%7);
const date=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const ajd=()=>jour(new Date()),auj=()=>(new Date().getDay()+6)%7,cle=n=>jour(plus(lu(new Date()),7*n)); /* cle : lundi de cette semaine (0), de la suivante (1) */
const lundi=j=>jour(lu(date(j))),jours=k=>[0,1,2,3,4,5,6].map(i=>jour(plus(date(k),i))),rang=k=>Math.round((date(k)-date(et.s0))/6048e5);
/* carnet d'avant le calendrier : on garde les séances, les jours cochés et les réglages */
const reprend=o=>{
  if(!o||typeof o!=='object'||!Object.keys(o).length)return{};
  if(o.v>1){const{a,...r}=o;return r} /* a : tractions à la salle, retirées */
  const g=o.av5&&!o.av5.non?o.av5:o,p=g.p||{},b=g.b||{},W=Object.keys(o.w||{}).sort(),r={v:2,dep:o.dep||'2026-12-30',sol:o.sol||'',son:o.son??1,d:{},m:{},w:{...o.w},b0:{}};
  r.s0=jour(lu(date(r.dep)));
  for(const[j,x]of Object.entries(o.d||{}))if(/^mob|^retour/.test(x))r.m[j]=1;else r.d[j]=x;
  if(!o.dep&&o.s0==='2027-01-04'&&r.w[o.s0])r.w[r.s0]??=r.w[o.s0]; /* départ avancé du 4 janvier au 30 décembre */
  if(W.length)r.hab=o.w[W[W.length-1]].g;
  for(const k of new Set([...Object.keys(p),...Object.keys(b)]))if(MV[k])r.b0[k]=[p[k]||MV[k].d,Math.round((b[k]||0)/(/ten|lsi|cot/.test(MV[k].u)?3:1))];
  return r};
try{Object.assign(et,reprend(JSON.parse(localStorage.getItem(CLE)||'{}')))}catch{}
let film=[];
const garde=()=>{film=[];clearTimeout(garde.t);garde.t=setTimeout(()=>{garde.t=0;dispatchEvent(new Event('suivi'))},400);try{localStorage.setItem(CLE,JSON.stringify(et))}catch{}};

/* ---------- la surcharge progressive, déduite du carnet
   s : les trois premiers crans, un par semaine faite ; pas, lo, hi : au-delà ; l : série légère */
const U={rep:{s:[5,6,7],pas:1,lo:3,hi:8,l:5,m:'répétitions',b:'rép.'},moy:{s:[6,7,8],pas:1,lo:4,hi:10,l:4,m:'répétitions',b:'rép.'},lg:{s:[10,11,12],pas:1,lo:8,hi:12,l:8,m:'répétitions',b:'rép.'},jam:{s:[4,5,6],pas:1,lo:3,hi:6,l:4,m:'répétitions par jambe',b:'rép. par jambe'},len:{s:[10,10,10],pas:2,lo:6,hi:10,l:8,m:'répétitions lentes',b:'rép. lentes'},
 ten:{s:[15,18,20],pas:3,lo:9,hi:30,l:12,h:1,m:'secondes'},lsi:{s:[10,12,15],pas:3,lo:5,hi:24,l:8,h:1,m:'secondes'},cot:{s:[12,15,18],pas:3,lo:8,hi:18,l:10,h:1,m:'secondes par côté'}};
const SEANCE=Object.fromEntries(SE.map(s=>[s.id,s])),TOUS=[...new Set([...SE.flatMap(s=>s.x),...Object.values(ALT).map(cl)])];
const exos=j=>{const s=SEANCE[et.d[j]];return s?s.x.map(x=>cl(et.l[j]&&ALT[x]||x)).filter(x=>!(j<MV[x].de)):[]}; /* de : date où un exercice a été remanié ; il repart de là */
const unite=(x,v)=>MV[x].v[v-1].u||MV[x].u||'rep',val=(u,r)=>r<0?Math.max(u.lo,u.s[0]+r*u.pas):r<3?u.s[r]:Math.min(u.hi,u.s[2]+(r-2)*u.pas);
const bout=(x,v)=>{const u=U[unite(x,v)];return 2+Math.max(0,Math.ceil((u.hi-u.s[2])/u.pas))}; /* dernier cran de la dernière version */
/* à la main : on change de version, et en bout de liste on joue sur le nombre */
const pousse=(x,{v,r},a)=>{for(;a>0;a--)if(v<MV[x].v.length){v++;r=0}else r=Math.min(bout(x,v),r+1);for(;a<0;a++)if(v>1){v--;r=0}else r=Math.max(-2,r-1);return{v,r}};
/* rejoue le carnet semaine par semaine, jusqu'à celle du lundi k.
   Un exercice fait dans la semaine gagne un cran la semaine suivante ; après trois crans, il passe à la version du dessus.
   Une semaine à moins de deux renfos ne compte pas, le programme attend. Trois semaines sans un exercice : il repart du premier cran.
   Pour la semaine en cours, on compte ce qui est fait et ce qui est encore prévu ; pour les suivantes, on suppose que tout sera fait : c'est ce qui permet de voir venir. */
const encours=()=>{const w=sem(cle(0)),a=auj(),r=w.J.map((j,i)=>{const s=SEANCE[w.p[i]];return et.d[j]?exos(j):i>=a&&s?(i===a?xs(s):s.x).map(cl):[]});
  return{n:r.filter(l=>l.length).length,x:new Set(r.flat())}};
const mieux=(a,b)=>!a||b&&(b.v>a.v||b.v===a.v&&b.n>a.n)?b:a;
const filme=k=>{
  const i=Math.max(0,rang(k)),K=rang(cle(0));
  while(film.length<=i){
    const n=film.length,p=film[n-1],J=jours(jour(plus(date(et.s0),7*n))),pos=p?p.pos+p.compte:0,leger=FACILES[pos%8]>1,E=n===K&&encours(),faits=E?E.x:new Set(n<K?J.flatMap(exos):TOUS),x={},fin={};
    for(const e of TOUS){
      const{de,d}=MV[e],b=de?0:et.b0[e],top=MV[e].v.length;let s=p?p.fin[e]:{v:b?.[0]||d,r:b?.[1]||0,der:0};
      if(n-s.der>3)s={...s,r:Math.min(0,s.r)};
      if(!leger&&s.r>2&&s.v<top)s={...s,v:s.v+1,r:0};
      for(const j of J){const a=j<de?0:et.f[j]?.[e];if(a)s={...s,...pousse(e,s,a)}}
      x[e]=s;
      fin[e]=faits.has(e)?{v:s.v,r:leger?s.r:Math.min(s.r+1,s.v<top?3:bout(e,s.v)),der:n,av:{v:s.v,n:val(U[unite(e,s.v)],leger?Math.min(0,s.r):s.r)}}:s;if(fin[e].av)fin[e].haut=mieux(s.haut,fin[e].av)}
    film.push({k:J[0],pos,leger,x,fin,compte:+(n>K||(E?E.n:J.filter(j=>et.d[j]).length)>1)})}
  return film[i]};
const semaine=(k=cle(0))=>filme(k).pos%8+1,series=k=>4-FACILES[semaine(k)-1],niv=(x,k=cle(0))=>filme(k).x[cl(x)].v;
const cible=(x,dur=1,v,k=cle(0))=>{const S=filme(k),s=S.x[cl(x)],w=MV[x].v[(v??=s.v)-1],c=w.u||MV[x].u||'rep',u=U[c],n=dur?val(u,S.leger?Math.min(0,s.r):s.r):u.l;return{w,k:c,u,n,h:u.h,t:`${n}\u00a0${u.m}`}};
const peut=(x,a)=>{const s=filme(cle(0)).x[cl(x)],t=pousse(cl(x),s,a);return t.v!==s.v||t.r!==s.r};
const regle=(x,a)=>{if(!peut(x,a))return;const j=ajd(),k=cl(x),f=et.f[j]??={};f[k]=(f[k]||0)+a;if(!f[k])delete f[k];if(!Object.keys(f).length)delete et.f[j];garde();refait()};
const leger=x=>MV[x].v[niv(x)-1].l||Math.max(1,niv(x)-1); /* version de la série légère */
const min=t=>/^[A-Z]-/.test(t)?t:t[0].toLowerCase()+t.slice(1); /* « L-sit » garde sa majuscule */
/* le prochain changement, si les semaines d'ici là sont faites */
const ensuite=x=>{const c=cible(x);
  for(let i=1;i<6;i++){const k=cle(i),z=cible(x,1,undefined,k),d=i>1?`Dans ${i}&nbsp;semaines`:'La semaine prochaine';if(filme(k).leger)continue;
    if(z.w!==c.w)return`${d}&nbsp;: ${z.w.n===c.w.n?'':min(z.w.n)+', '}${min(z.w.ch)}.`;
    if(z.n>c.n)return`${d}&nbsp;: ${z.t}.`}
  return'Dernier cran. Pour durcir encore, descends en 5&nbsp;s.'};
/* démonstrations filmées, par version ; rien quand le film montrerait autre chose */
const FILM='https://musclewiki.com/fr-fr/exercise/',VID={rdl:['dumbbell-romanian-deadlift','dumbbell-single-leg-stiff-leg-deadlift','dumbbell-single-leg-stiff-leg-deadlift'],squat:['','dumbbell-bulgarian-split-squat','dumbbell-bulgarian-split-squat'],hollow:['','hollow-hold'],ecartes:['band-pull-apart','band-pull-apart'],lsit:Array(3).fill('https://fitwill.app/fr/exercise/1402/parallel-bar-l-sit/video/')};
const video=x=>{const v=niv(x),f=VID[x]?.[v-1];return f?`<a class="vid" href="${/^http/.test(f)?f:FILM+f}" target="_blank" rel="noopener noreferrer">${x==='lsit'&&v<3?'Voir la version finale en vidéo':'Voir en vidéo'}</a>`:''};
const main=new Set(); /* fiches où le réglage à la main est déplié */
const pm=x=>`<div class="pm"><button data-d="-1" ${peut(x,-1)?'':'disabled'}>Plus facile</button><button data-d="1" ${peut(x,1)?'':'disabled'}>Plus dur</button></div>`;
const carte=x=>{const c=cible(x),l=4-series(),v=leger(x),z=cible(x,0,v);return`<figure>${figure(c.w.f||x)}</figure><h3>${c.w.n}</h3><p class="ch">${c.w.ch}</p><p class="ser" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i>l?'':'f'}"></i>`).join('')}</p><p class="but"><b>${series()}&nbsp;séries de&nbsp;${c.n}</b> ${c.u.m}</p><p class="lg">D'abord ${l}&nbsp;série${l>1?'s':''} légère${l>1?'s':''}&nbsp;: ${v===niv(x)?z.t+', sans forcer':(z.w.n===c.w.n?'':min(z.w.n)+', ')+min(z.w.ch)+', '+z.t}.</p><p class="c">${MV[x].c}${/sac à dos/i.test(c.w.ch)?" Dans le sac&nbsp;: les deux haltères de 2&nbsp;kg et les deux de 1,5&nbsp;kg, calés dans une serviette.":''}${video(x)}</p><div class="suite"><p>${ensuite(x)}</p><details ${main.has(x)?'open':''}><summary>Régler à la main</summary>${pm(x)}</details></div>`};
const refait=()=>document.querySelectorAll('[data-x]').forEach(a=>{const h=carte(a.dataset.x);if(a.h!==h){a.h=h;a.innerHTML=h;anime(a)}});

/* ---------- l'agenda : les séances maison se placent autour des jours d'escalade */
const JR=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
const NOM={grimpe:'Escalade',mobilite:'Mobilité',repos:'Repos',off:'Repos',passe:'Rien de noté',...Object.fromEntries(SE.map(s=>[s.id,s.n]))};
const VAL={traction:16,dips:15,pompes:14.5,gainage:14,gainage2:2.4,traction2:2,pompes2:1.8,dips2:1.6,repos:0},base=x=>x.replace('2','');
const avec=(g,i,on)=>on?[...new Set([...g,i])].sort():g.filter(x=>x!==i),brut=k=>et.w[k]?.g??et.hab;
/* jours d'escalade d'une semaine : pas ceux où elle est en repos, ni ceux passés où elle a fait un renfo à la place. sauf : jour dont on ignore le repos */
const grimpes=(k,sauf)=>{const J=jours(k),a=ajd();return brut(k).filter(i=>(!et.o[J[i]]||i===sauf)&&(et.e[J[i]]||J[i]>=a||!et.d[J[i]]||i===sauf))};
/* une semaine (lundi k) vue depuis son jour a : -1 avant qu'elle commence, 7 quand elle est finie. avant : on ignore ce qui est noté ce jour-là. sauf : le jour dont on ignore le repos.
   Ce qui n'a pas été fait, ou tombe un jour de repos, se replace dans les jours qui restent. */
const memo=new Map();
const agence=(k,a,avant,sauf=avant?a:-1)=>{
  const J=jours(k),g=grimpes(k,sauf),faits=J.map((j,i)=>(avant?i<a:i<=a)&&et.d[j]||''),off=J.map((j,i)=>+(!!et.o[j]&&i!==sauf)),av=grimpes(jour(plus(date(k),-7))),ap=grimpes(jour(plus(date(k),7))),hier=[-1,-2].map(n=>et.d[jour(plus(date(k),n))]||'');
  const id=JSON.stringify([av,g,ap,hier,faits,off,a]);if(memo.has(id))return memo.get(id);
  const tous=[...av.map(x=>x-7),...g,...ap.map(x=>x+7)];
  const p=JR.map((_,i)=>g.includes(i)?'grimpe':faits[i]||(off[i]?'off':i<a?'passe':'')),libres=p.flatMap((x,i)=>x?[]:[i]);
  const sac=['traction','dips','pompes','gainage'].filter(x=>!faits.includes(x));
  /* un soir sans escalade est un soir de renfo : après les quatre séances, on en refait une, le gainage d'abord.
     Seule une semaine sans aucune escalade garde un soir de repos. */
  const reste=libres.length-sac.length;
  if(reste>0)sac.push(...['gainage2','traction2','pompes2','dips2'].slice(0,!g.length?2:libres.length>5?reste+1:4));
  while(sac.length<libres.length)sac.push('repos');
  const pts=sac.map(x=>libres.map(i=>{ /* A : jours depuis la dernière escalade, B : jours avant la prochaine */
    const A=Math.min(9,...tous.filter(c=>c<i).map(c=>i-c)),B=Math.min(9,...tous.filter(c=>c>i).map(c=>c-i)),tire=B===1?-7-(A===1?4:0):A===1?-4:2;
    return VAL[x]+{traction:tire,dips:(A===1?2:0)-(B===1?1:0)+(B>2?.1:0),pompes:B===1?.5:0,gainage:(B===1?2:0)-(A===1?.5:0)+(A<3?.1:0),repos:0}[base(x)]}));
  let top=-1e9,sol=p;const cur=[];
  const essai=(j,pris,s)=>{
    if(j===libres.length){const q=[...p];cur.forEach((x,i)=>q[libres[i]]=base(x));
      q.forEach((x,i)=>{const y=q[(i+1)%7];if(x==='dips'&&y==='pompes'||x==='pompes'&&y==='dips')s-=3});
      SE.forEach(({id})=>{const t=q.flatMap((x,i)=>x===id?[i]:[]);t.forEach((b,k)=>{if(!k)return;const d=Math.min(b-t[k-1],7-b+t[k-1]);if(d<3)s-=d<2?9:id==='traction'?5:2});hier.forEach((x,z)=>{const d=t[0]+z+1;if(x===id&&d<3)s-=d<2?9:id==='traction'?5:2})}); /* la même séance : trois jours d'écart si possible, fin de la semaine d'avant comprise */
      if(s>top){top=s;sol=q}return}
    sac.forEach((x,i)=>{if(pris>>i&1)return;cur[j]=x;essai(j+1,pris|1<<i,s+pts[i][j])})};
  essai(0,0,0);memo.set(id,sol);return sol};
const vuDe=k=>k===cle(0)?auj():k<cle(0)?7:-1;
const sem=k=>{const g=grimpes(k),J=jours(k);return{k,J,g,p:agence(k,vuDe(k))}};
const prevu=j=>{const k=lundi(j),i=jours(k).indexOf(j);return agence(k,i,1)[i]}; /* ce qui était prévu ce jour-là, vu depuis ce jour-là */
/* ---------- noter : un appui coche, un autre décoche */
const nom=(x,j)=>x==='off'&&et.o[j]==='n'?'Pas fait':NOM[x];
const place=(j,on)=>{const k=lundi(j);et.w[k]={g:avec(brut(k),jours(k).indexOf(j),on)};if(on)delete et.o[j]};
const fait=(j,q)=>!!(q==='off'?et.o[j]:q==='e'?et.e[j]:q==='mobilite'?et.m[j]:et.d[j]===q);
const note1=(o,j,on)=>{if(on)o[j]=1;else delete o[j]};
const inscrit=(j,q,on)=>{
  const i=jours(lundi(j)).indexOf(j),g=brut(lundi(j)).includes(i);et.q[j]=1;
  if(q==='off'){if(on){et.o[j]=j<ajd()?'n':'r';for(const o of[et.d,et.e,et.l])delete o[j]}else delete et.o[j]}
  else if(q==='mobilite')note1(et.m,j,on);
  else{if(on)delete et.o[j];
    if(q==='e'){note1(et.e,j,on);if(on&&!g||!on&&g&&j<ajd()&&!et.hab.includes(i))place(j,on)}
    else{if(on)et.d[j]=q;else delete et.d[j];note1(et.l,j,on&&SEANCE[q]&&j===ajd()&&lourd())}}
  garde()};
/* une habitude change à partir d'aujourd'hui : les jours passés gardent ce qui était prévu */
const habitude=(i,on)=>{const K=cle(0);
  for(let L=date(et.s0);jour(L)<=K;L=plus(L,7))et.w[jour(L)]??={g:[...et.hab]};
  if(i>auj()||i===auj()&&!et.d[ajd()])et.w[K]={g:avec(et.w[K].g,i,on)};
  for(const k in et.w)if(k>K)et.w[k]={g:avec(et.w[k].g,i,on)};
  et.hab=avec(et.hab,i,on);garde()};
const coche=(q,t,j=ajd())=>`<button type="button" class="coche" data-q="${q}" data-le="${j}" aria-pressed="${fait(j,q)}">${t}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const{q,le}=b.dataset,ou=b.closest('dialog,.soir');
  inscrit(le,q,!fait(le,q));toutRevoir();ou?.querySelector(`[data-q="${q}"]`)?.focus({preventScroll:true})});

/* ---------- ce soir */
const jm=d=>d.toLocaleDateString('fr-FR',{day:'numeric',month:'long'}).replace(/^1 /,'1er ').replace(' ','\u00a0');
const long=j=>`${JR[(date(j).getDay()+6)%7]} ${jm(date(j))}`,num=j=>+j.slice(8)===1?'1er':+j.slice(8);
/* « Soulevé de terre roumain, une jambe » devient « Soulevé de terre » sous un petit dessin */
const court=n=>n.replace(/ \(.*| roumain|, une jambe| aux barres| sous les barres| haltères| marteau avec rotation| à l'élastique| bras longs/g,'');
const liste=l=>l.map((x,k)=>(k?k<l.length-1?', ':' et ':'')+x).join('');
/* le matériel du soir, lu dans les versions du moment. k : dessin, n : nom, s : précision donnée juste avant de commencer, c : en court, dans une phrase */
const TAPIS={k:'tapis',n:'Tapis',s:'déroulé au sol',c:'tapis'},ruban=e=>({k:'ruban',e,n:'Élastique '+e,s:'en bon état',c:'élastique '+e});
const affaires=id=>{
  if(!SEANCE[id])return id==='mobilite'?[TAPIS,ruban('jaune')]:[TAPIS];
  const t=xs(SEANCE[id]).flatMap(x=>[niv(x),leger(x)].map(v=>MV[x].v[v-1].n+' '+MV[x].v[v-1].ch)).join(' ').replace(/&nbsp;/g,' '),
    q=k=>{const m=[...t.matchAll(new RegExp(`(un|deux) haltères? de ${k} kg`,'gi'))].map(m=>m[1].toLowerCase());return m.includes('deux')?'deux':m[0]||''},h=[6,8,10].filter(q);
  return[TAPIS,/barre|Dips/.test(t)&&{k:'barres',n:'Barres',s:'stables, vis serrées',c:'barres'},/chaise/.test(t)&&{k:'chaise',n:'Chaise',s:'contre un mur',c:'chaise'},/canapé|Fente bulgare/.test(t)&&{k:'canape',n:'Canapé',s:'place libre devant',c:'canapé'},
    h.length&&{k:'haltere',n:h.length<2&&q(h[0])==='un'?'Haltère':'Haltères',s:h.map(k=>`${q(k)} de ${k}&nbsp;kg${k===6&&ATTEND?'<br>(sinon un de 10&nbsp;kg)':''}`).join(',<br>'),c:`haltères de ${h.join(' et ')}&nbsp;kg`},
    ...new Set([...t.matchAll(/élastique (turquoise|bleu|jaune|textile)/gi)].map(m=>m[1])),/sac à dos/i.test(t)&&{k:'sac',n:'Sac à dos',s:'7&nbsp;kg, bien serré',c:'sac à dos de 7&nbsp;kg'}].filter(Boolean).map(a=>a.k?a:ruban(a))};
const sortir=id=>`<p class="note">À préparer&nbsp;: ${affaires(id).map(a=>a.c).join(', ')}.</p>`;
/* ce qui a changé depuis la dernière fois */
const neuf=id=>{const S=filme(cle(0)),l=xs(SEANCE[id]).map(x=>({x,s:S.x[cl(x)],c:cible(x)}));
  if(S.leger)return'Semaine légère&nbsp;: deux séries dures au lieu de trois.';
  if(jours(cle(0)).some(j=>j<ajd()&&et.d[j]===id))return'';
  const v=l.filter(o=>o.s.av?o.s.v>o.s.av.v:Object.keys(et.d).some(j=>j<MV[o.x].de&&et.d[j]===id)),p=l.filter(o=>o.s.av&&o.s.v===o.s.av.v&&o.c.n>o.s.av.n);
  if(v.length===1)return`Nouveau&nbsp;: ${min(court(v[0].c.w.n))}, ${min(v[0].c.w.ch)}.`;
  if(v.length)return`Un cran plus dur&nbsp;: ${liste(v.map(o=>min(court(o.c.w.n))))}.`;
  return p.length?p.every(o=>o.c.h)?'Quelques secondes de plus que la dernière fois.':'Une répétition de plus que la dernière fois.':''};
const troupe=x=>{
  const s=SEANCE[x],l=s?xs(s).map(k=>{const w=MV[k].v[niv(k)-1];return[w.f||k,court(w.n),x]}):x==='grimpe'?[['grimpe','Escalade','mobilite'],['ouverture','Dos','mobilite'],['grenouille','Hanches','mobilite']]:[];
  return l.length?`<div class="troupe" style="grid-template-columns:${l.map(([f])=>`minmax(0,${cadre(f)[2]}fr)`).join(' ')}">${l.map(([f,n,id])=>`<a href="#${id}">${figure(f)}<b>${n}</b></a>`).join('')}</div>`:''};
/* hier ou avant-hier, rien de noté : on demande, une fois */
const oubli=()=>{for(const n of[2,1]){const j=jour(plus(new Date(),-n));if(j<et.dep||et.q[j]||et.d[j]||et.e[j]||et.o[j])continue;const x=prevu(j);if(x!=='repos')return{j,x,n}}};
/* huit semaines de plus depuis la dernière fois qu'on l'a dit */
const boucle=()=>{const c=Math.floor(filme(cle(0)).pos/8);return c>et.c?c:0};
const encart=()=>{const o=oubli(),K=rang(cle(0)),av=K>0&&auj()<3&&!et.q['s'+cle(0)]&&film[K-1];
  if(boucle())return`<p><b>Huit semaines faites.</b> On enchaîne&nbsp;: la suite repart de ton niveau, rien à régler.</p><button data-p="fin">Compris</button>`;
  if(o)return`<p><b>${o.n>1?'Avant-hier':'Hier'}.</b> ${o.x==='grimpe'?'Tu as grimpé':`${NOM[o.x]}, c'est fait`}&nbsp;?</p><button data-p="oui">Oui</button><button data-p="non">Non</button>`;
  if(av&&!av.compte)return`<p><b>On refait la semaine ${semaine()}.</b> ${jours(av.k).some(j=>et.d[j])?'Un seul renfo noté':'Aucun renfo noté'} la semaine dernière. Tu en as fait plus&nbsp;? Touche les jours dans le calendrier.</p><button data-p="refaire">Compris</button>`;
  return rappel()};
/* une fois par mois : penser à la sauvegarde. sv : dernière sauvegarde, sp : pas de rappel avant ce jour */
const rappel=()=>Object.keys(et.d).length+Object.keys(et.e).length<6||et.sp>ajd()?'':`<p><b>Garde une copie.</b> Ton suivi est seulement dans ce téléphone. Envoie-toi le lien de sauvegarde, une fois par mois suffit.</p><button data-p="copie">Sauvegarder</button><button data-p="plus">Plus tard</button>`;
/* un jour de repos : où passe la séance qui était prévue. On compare la semaine sans ce repos et avec */
const report=j=>{const k=lundi(j),J=jours(k),i=J.indexOf(j),a=ajd();if(k<cle(0))return'';
  const av=j>a?agence(k,vuDe(k),0,i):agence(k,i,1),ap=sem(k).p,x=av[i],n=ap.findIndex((y,q)=>y===x&&av[q]!==x&&J[q]>=a);
  return!SEANCE[x]?'':n>=0?`${NOM[x]} passe à ${JR[n].toLowerCase()}.`:ap.includes(x)?'':`Pas de place pour «&nbsp;${NOM[x]}&nbsp;» cette semaine, ce sera la suivante.`};
/* ce soir, plutôt : trois façons de changer le programme du jour, toutes réversibles */
const plutot=(l=['sol','grimpe','off'])=>`<div class="plutot"><p>Ce soir, plutôt&nbsp;:</p>${l.map(q=>`<button type="button" data-soir="${q}" aria-pressed="${!!{sol:lourd(),grimpe:grimpes(cle(0)).includes(auj()),off:et.o[ajd()]}[q]}">${{sol:'Jambes lourdes',grimpe:'Escalade',off:'Repos'}[q]}</button>`).join('')}</div>`;
const soir=()=>{
  const j=ajd(),i=auj(),w=sem(cle(0)),x=w.p[i],r=et.d[j],e=encart(),d=(i<6?w:sem(cle(1))).p[i<6?i+1:0],suite=`Demain&nbsp;: ${d==='grimpe'?'escalade, puis mobilité':min(NOM[d])}.`,nf=!r&&SEANCE[x]&&neuf(x);
  $('soir').innerHTML=(e&&`<div class="info">${e}</div>`)+`<p class="quand">Ce soir, ${min(long(j))}</p><p class="quoi">${NOM[x]}</p>${troupe(x)}`+(
    x==='grimpe'?`<div class="duo">${coche('e',"J'ai grimpé")}</div><p class="note">En rentrant, mobilité&nbsp;: choisis ta durée.</p><div class="duo"><button class="go" data-go="mobilite" aria-label="Lancer la mobilité, 15 minutes">15&nbsp;min</button><button class="go alt" data-go="mobilite8" aria-label="Lancer la mobilité, 8 minutes">8&nbsp;min</button>${coche('mobilite','Fait')}</div>${et.e[j]?'':plutot(['grimpe','off'])}`
    :x==='off'?`<p class="note">${report(j)} Envie de bouger quand même&nbsp;? La mobilité se fait sans matériel.</p><div class="duo"><button class="go alt" data-go="mobilite8">Mobilité, 8&nbsp;min</button>${et.m[j]?coche('mobilite','Fait'):''}</div>${plutot(['grimpe','off'])}`
    :x==='repos'?`<p class="note">Rien de prévu ce soir.</p>${plutot(['grimpe'])}`
    :r?`<p class="note">C'est fait. ${suite} ${bientot(x)}</p><div class="duo">${coche(x,'Fait')}${SEANCE[x]?`<button class="go alt" data-go="${x}">Refaire</button>`:''}</div>`
    :`${lourd()?'<p class="note">Version au sol, pour ménager les jambes.</p>':''}${sortir(x)}${nf?`<p class="note">${nf}</p>`:''}<div class="duo"><button class="go" data-go="${x}">Lancer, 15&nbsp;min</button>${coche(x,'Fait')}</div>${plutot()}`);
  anime($('soir'))};
$('soir').addEventListener('click',e=>{const q=e.target.closest('[data-soir]')?.dataset.soir;if(!q)return;
  if(q==='sol'){et.sol=lourd()?'':ajd();garde();cartes()}
  else if(q==='grimpe'){place(ajd(),!grimpes(cle(0)).includes(auj()));garde()}
  else inscrit(ajd(),'off',!et.o[ajd()]);
  toutRevoir();$('soir').querySelector(`[data-soir="${q}"]`)?.focus({preventScroll:true})});
$('soir').addEventListener('click',e=>{const p=e.target.closest('[data-p]')?.dataset.p;if(!p)return;const o=oubli();
  if(p==='fin')et.c=boucle()||et.c;
  else if(p==='oui'&&o)inscrit(o.j,o.x==='grimpe'?'e':o.x,true);
  else if(p==='non'&&o)inscrit(o.j,'off',true);
  else if(p==='refaire')et.q['s'+cle(0)]=1;
  garde();toutRevoir()});

/* ---------- le calendrier : la semaine en voie, ou le mois entier */
const PL=[[8,84],[21,77],[35,64],[49,57],[63,41],[77,32],[91,14]],PP=[[15,91],[33,78],[17,64.5],[35,51.5],[18,38],[34,25],[16,11.5]];
const courbe=a=>a.length<2?'':a.reduce((s,p,i)=>{if(!i)return`M${p}`;const o=a[i-2]||a[i-1],q=a[i-1],z=a[i+1]||p,k=.17;return`${s}C${q[0]+(p[0]-o[0])*k},${q[1]+(p[1]-o[1])*k} ${p[0]-(z[0]-q[0])*k},${p[1]-(z[1]-q[1])*k} ${p}`},'');
let dS=0,dM=0; /* semaines et mois d'écart avec aujourd'hui */
const mur=()=>{
  const k=cle(dS),w=sem(k),a=dS?dS<0?7:-1:auj(),S=filme(k);
  $('ct').innerHTML=`${dS?`Semaine du ${jm(date(k))}`:'Cette semaine'}<small>Semaine ${S.pos%8+1} sur 8${S.leger?', légère':''}</small>`;
  $('voie').innerHTML=JR.map((n,i)=>{const j=w.J[i],x=w.p[i],g=x==='grimpe',f=g?et.e[j]:et.d[j],tot=j<et.dep,ok=f?'<span class="vh">, fait</span>':'',c=tot?' rep':{grimpe:' vol',repos:' rep',passe:' rep',off:' rep'}[x]||'';
    const quoi=tot?'Avant le début':g?'Escalade'+ok+(a>i&&!et.m[j]?'':'<br>puis mobilité'+(et.m[j]?', faite':''))+(et.d[j]?`<br>${min(NOM[et.d[j]])}, fait`:''):(x==='passe'||x==='off')&&et.m[j]?`${x==='off'?nom(x,j)+'<br>':''}Mobilité, faite`:nom(x,j)+ok;
    return`<li class="${i===a?'now ':''}${f?'fait':''}" style="--x:${PL[i][0]}%;--y:${PL[i][1]}%;--mx:${PP[i][0]}%;--my:${PP[i][1]}%">${i===a?`<div class="grimpeuse">${figure('grimpe','',[14,4,172,126])}</div>`:''}<button type="button" data-fiche="${j}" ${tot?'disabled':''}${i===a?' aria-current="date"':''}><span class="prise-c"><i class="prise${c}"></i></span><span><b>${n} ${num(j)}</b>${quoi}</span></button></li>`}).join('');
  for(const[t,c,P]of[['topoL','cordeL',PL],['topoP','cordeP',PP]]){const bas=P===PL?[[-4,150],[-3.5,98]]:[[P[0][0]-9,170],[P[0][0]-6,112]];$(t).setAttribute('d',courbe([...bas,...P]));$(c).setAttribute('d',a<0?'':courbe([...bas,...P.slice(0,a+1)]))}
  anime($('voie'))};
const LET={pompes:['P','Pompes'],gainage:['G','Gainage'],dips:['D','Dips'],traction:['T','Tirage'],e:['E','Escalade']};
const point=(q,ok,s=1)=>`<i class="pt ${q==='e'?'vol':''} ${ok?'ok':''}">${LET[q][0]}</i>${s?`<small>${LET[q][1]}</small>`:''}`;
/* premier jour du mois affiché : 0 est le mois où finit la semaine en cours, pour toujours voir les semaines qui viennent */
const mois1=n=>{const d=plus(lu(new Date()),6);return new Date(d.getFullYear(),d.getMonth()+n,1)};
const mois=()=>{
  const d0=mois1(dM),df=plus(mois1(dM+1),-1),a=ajd(),K=cle(0),nb=[0,0,0];let h='';
  for(let L=lu(d0);L<=df;L=plus(L,7)){const k=jour(L);if(k<et.s0)continue;const w=sem(k),S=filme(k);
    h+=`<tr class="${k===K?'ici':''}"><th scope="row">S${S.pos%8+1}</th>`+w.J.map((j,i)=>{
      const x=w.p[i],hors=k!==K&&date(j).getMonth()!==d0.getMonth(),av=j<et.dep,g=x==='grimpe'||et.e[j],r=et.d[j]||(SEANCE[x]?x:''),mo=et.m[j]||g&&j>=a;
      if(date(j).getMonth()===d0.getMonth()){nb[0]+=!!et.d[j];nb[1]+=!!et.e[j];nb[2]+=!!et.m[j]}
      const t=[g&&`escalade${et.e[j]?' faite':j<a?'':' prévue'}`,r&&`${min(NOM[r])}${et.d[j]?', fait':', prévu'}`,mo&&`mobilité${et.m[j]?' faite':' prévue'}`].filter(Boolean).join(', ')||(av?'avant le début':x==='off'||x==='repos'?min(nom(x,j)):'rien de noté');
      return`<td class="${hors?'hors':''}"><button type="button" data-fiche="${j}" ${av?'disabled':''}${j===a?' aria-current="date"':''} aria-label="${long(j)}&nbsp;: ${t}"><span class="nu">${+j.slice(8)}</span><span class="pts">${av?'':g?point('e',et.e[j]):''}${av||!r?'':point(r,et.d[j],!g)}${av||g||r?'':`<i class="pt vide">${x==='off'?et.o[j]==='n'?'×':'–':x==='repos'?'–':''}</i>`}</span>${mo&&!av?`<i class="mo ${et.m[j]?'ok':''}"></i>`:''}</button></td>`}).join('')+'</tr>'}
  const titre=d0.toLocaleDateString('fr-FR',{month:'long',year:'numeric'}),dits=nb.map((v,i)=>v?`${v} ${[['renfo','renfos'],["séance d'escalade","séances d'escalade"],['mobilité','mobilités']][i][+(v>1)]}`:'').filter(Boolean);
  $('ct').innerHTML=`${titre[0].toUpperCase()+titre.slice(1)}<small>${dits.length?`Fait&nbsp;: ${liste(dits)}`:dM>0?'Prévu, à changer quand tu veux':'Rien de coché pour le moment'}</small>`;
  $('vm').innerHTML=`<table class="mois"><thead><tr><th><span class="vh">Semaine du programme</span></th>${JR.map(j=>`<th scope="col" aria-label="${j}">${j.slice(0,3)}</th>`).join('')}</tr></thead><tbody>${h}</tbody></table>
  <p class="lgd"><span>${point('e',1,0)}Escalade</span>${SE.map(s=>`<span>${point(s.id,1,0)}${LET[s.id][1]}</span>`).join('')}<span><i class="mo ok"></i>Mobilité</span></p><p class="lgd">Plein&nbsp;: fait. Contour&nbsp;: prévu. Tiret&nbsp;: repos. Croix&nbsp;: pas fait. S1 à S8&nbsp;: semaines du programme, S4 et S8 sont légères.</p>`};
const calendrier=()=>{const m=et.vue==='m',e=m?dM:dS;$('o0').setAttribute('aria-pressed',!m);$('o1').setAttribute('aria-pressed',m);$('vs').hidden=m;$('vm').hidden=!m;m?mois():mur();
  $('cg').disabled=m?jour(mois1(dM))<=et.dep:cle(dS)<=et.s0;$('cd').disabled=m?dM>11:dS>51;$('cr').hidden=!e};
$('o0').onclick=()=>{et.vue='s';garde();calendrier()};$('o1').onclick=()=>{et.vue='m';garde();calendrier()};
const tourne1=s=>{if(et.vue==='m')dM+=s;else dS+=s;calendrier()};
$('cg').onclick=()=>tourne1(-1);$('cd').onclick=()=>tourne1(1);$('cr').onclick=()=>{dS=dM=0;calendrier();$('cd').focus()};
$('choix').insertAdjacentHTML('beforeend',JR.map((j,i)=>`<label><input type="checkbox" id="g${i}" value="${i}" aria-label="${j}"><span aria-hidden="true">${j.slice(0,3)}</span></label>`).join(''));
$('choix').addEventListener('change',e=>{habitude(+e.target.value,e.target.checked);toutRevoir()});

/* ---------- la fiche d'un jour : ce qui est prévu, ce qui est fait, une note */
let fj='';
const ligne=(q,t,s,j)=>`<button type="button" class="coche ligne" data-q="${q}" data-le="${j}" aria-pressed="${fait(j,q)}"><span><b>${t}</b>${s?`<small>${s}</small>`:''}</span></button>`;
const fiche=()=>{if(!fj)return;
  const j=fj,a=ajd(),k=lundi(j),i=jours(k).indexOf(j),w=sem(k),S=filme(k),g=grimpes(k).includes(i),grimpe=g||et.e[j],off=et.o[j],x=off?'off':j<a?prevu(j):w.p[i],r=et.d[j]||(SEANCE[x]?x:''),s8=S.pos%8,s=SEANCE[r];
  const ex=s?`<ul class="ex">${s.x.map(x=>(et.d[j]?et.l[j]:j===a&&lourd())&&ALT[x]||x).map(x=>{const c=cible(x,1,undefined,k),m=MV[x];return`<li><b>${court(c.w.n)}</b>${j<m.de?`<small>${m.avant}</small>`:` ${series(k)}&nbsp;séries de ${c.t}<small>${c.w.ch}</small>`}</li>`}).join('')}</ul>`:'';
  const autres=[...(grimpe?[]:['e']),...SE.map(s=>s.id),...(grimpe||et.m[j]?[]:['mobilite']),...(j<a?['off']:[])].filter(q=>q!==r);
  $('fc').innerHTML=`<header><h2 id="ft">${long(j)}</h2><button type="button" id="fx">Fermer</button></header><p class="sous">${j===a?'Ce soir, semaine':'Semaine'} ${s8+1} sur 8${S.leger?', légère':''}</p>`
   +(j>=a?`<div class="inters"><button type="button" class="inter" id="fe" role="switch" aria-checked="${g}">Jour d'escalade</button><button type="button" class="inter" data-q="off" data-le="${j}" role="switch" aria-checked="${!!off}">Repos, pas disponible</button></div>`:'')
   +(off?`<p class="pr"><b>${nom('off',j)}</b>${report(j)}</p>`:'')
   +(j<=a?`<div class="lignes">${grimpe?ligne('e','Escalade','',j):''}${grimpe||et.m[j]?ligne('mobilite','Mobilité','8 ou 15&nbsp;minutes, en rentrant',j):''}${r?ligne(r,NOM[r],'15&nbsp;minutes',j):''}</div>`
     :off?'':`<p class="pr"><b>${grimpe?'Escalade, puis mobilité':NOM[x]}</b></p>`)
   +ex+(ex&&k>cle(0)?'<p class="sous">Niveau prévu si tu fais tes séances d\'ici là.</p>':'')
   +(j<=a?`<div><p class="sous">Autre chose ce jour-là&nbsp;?</p><div class="puces">${autres.map(q=>coche(q,q==='e'?'Escalade':q==='mobilite'?'Mobilité':q==='off'?'Pas fait':LET[q][1],j)).join('')}</div></div>`:'')
   +`<label class="no">Note<textarea id="fn" rows="2" maxlength="280" placeholder="${off?'Pas disponible, pas le matériel…':'Voie, cotation, sensations…'}"></textarea></label>`
   +(j===a&&s&&!et.d[j]?`<button class="go" data-go="${r}">Lancer, 15&nbsp;min</button>`:'')+(s?`<a class="vers" href="#${r}">Voir les exercices</a>`:'');
  $('fn').value=et.n[j]||''};
document.addEventListener('click',e=>{const b=e.target.closest('[data-fiche]');if(!b)return;fj=b.dataset.fiche;fiche();$('fiche').showModal();$('fiche').scrollTop=0});
$('fc').addEventListener('click',e=>{const t=e.target;if(t.closest('#fx,.vers'))$('fiche').close();else if(t.closest('#fe')){const k=lundi(fj),i=jours(k).indexOf(fj);place(fj,!grimpes(k).includes(i));garde();toutRevoir();$('fe').focus()}});
$('fc').addEventListener('input',e=>{if(e.target.id!=='fn')return;const t=e.target.value.trim();if(t)et.n[fj]=t;else delete et.n[fj];garde()});
$('fiche').addEventListener('click',e=>{if(e.target===$('fiche'))$('fiche').close()});
$('fiche').addEventListener('close',()=>{const j=fj;fj='';document.querySelector(`#cal [data-fiche="${j}"]`)?.focus({preventScroll:true})});

/* ---------- le reste de la page suit la semaine en cours */
const ordre=()=>{
  const w=sem(cle(0)),a=auj(),x=w.p[a],L=plus(lu(new Date()),7),apres=sem(cle(1)).p;
  JR.forEach((_,i)=>$('g'+i).checked=et.hab.includes(i));$('hs').innerHTML=et.hab.length?`Escalade&nbsp;: <b>${liste(et.hab.map(i=>JR[i].toLowerCase()))}</b>`:"<b>Coche tes jours d'escalade</b>";
  const js=id=>w.p.flatMap((y,i)=>y===id?[i]:[]),dit=l=>liste(l.map((i,n)=>n?JR[i].toLowerCase():JR[i]));
  const ou=id=>{const l=js(id);return l.find(i=>i>=a)??(l.length?l[0]+7:99)};
  [...SE].sort((p,q)=>ou(p.id)-ou(q.id)).forEach(s=>$('seances').append($(s.id)));
  const avant=x==='grimpe',mb=$('mobilite');if(avant!==!!(mb.compareDocumentPosition($('seances'))&4))avant?$('seances').before(mb):$('seances').after(mb);
  /* pas de place cette semaine : on donne la date suivante */
  document.querySelectorAll('[data-j]').forEach(p=>{const i=apres.indexOf(p.dataset.j);p.textContent=dit(js(p.dataset.j))||(i<0?'Pas cette semaine':`Prochaine fois\u00a0: ${JR[i].toLowerCase()} ${jm(plus(L,i))}`)});
  let pro="Coche tes jours d'escalade en haut de la page";for(let n=1;n<5&&!w.g.length;n++){const g=grimpes(cle(n));if(g.length){pro=`Prochaine fois\u00a0: ${JR[g[0]].toLowerCase()} ${jm(plus(date(cle(n)),g[0]))}`;break}}
  document.querySelectorAll('.je').forEach(e=>e.textContent=dit(w.g)||pro)};
const toutRevoir=()=>{film=[];soir();calendrier();ordre();semaines();bilan();refait();plis();fiche()};

/* ---------- sur téléphone : la partie du soir s'ouvre toute seule, un appui ouvre ou replie les autres */
const ouverts=new Set();let duSoir='';
const plis=()=>{
  const x=sem(cle(0)).p[auj()],id=x==='grimpe'?'mobilite':x;
  if(id!==duSoir){ouverts.delete(duSoir);ouverts.add(duSoir=id)}
  document.querySelectorAll('.pli').forEach(s=>{const o=ouverts.has(s.id);s.classList.toggle('plie',!o);s.querySelector('.plih button').setAttribute('aria-expanded',o)})};
document.addEventListener('click',e=>{
  const b=e.target.closest('.plih button'),a=e.target.closest('a[href^="#"]');
  if(b){const id=b.closest('section').id;if(!ouverts.delete(id))ouverts.add(id);plis()}
  else if(a){ouverts.add(a.hash.slice(1));plis()}});

/* ---------- séances */
const cartes=()=>{$('seances').innerHTML=SE.map(s=>`<section class="seance pli" id="${s.id}"><h2 class="plih"><button type="button" aria-expanded="false"><span><small data-j="${s.id}"></small>${s.n}</span></button></h2><div class="w"><div class="tete"><div><p class="j" data-j="${s.id}"></p><h2>${s.n}</h2><p class="r">${s.r}</p></div><button class="go" data-go="${s.id}">Lancer, 15&nbsp;min</button></div><div class="mvts">${xs(s).map(x=>`<article data-x="${x}"></article>`).join('')}</div></div></section>`).join('');
$('post').innerHTML=MO.map(([f,n,c,m])=>`<div>${figure(f)}<h3>${n}</h3><p><b>${m.length<2?'1&nbsp;min':m[0]?'2&nbsp;min, 1&nbsp;par côté':'2&nbsp;min'}.</b> ${c}</p></div>`).join('');refait()};
$('seances').addEventListener('toggle',e=>{const a=e.target.closest('[data-x]');if(!a)return;e.target.open?main.add(a.dataset.x):main.delete(a.dataset.x);a.h=carte(a.dataset.x)},true);
$('seances').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const a=b.closest('[data-x]'),d=b.dataset.d;regle(a.dataset.x,+d);const c=a.querySelector(`[data-d="${d}"]`);(c.disabled?a.querySelector(`[data-d="${-d}"]`):c).focus()});

/* ---------- huit semaines : rien à choisir, on y lit où on en est */
const NB=[5,6,7,5,5,6,7,5];
const semaines=()=>{const P=filme(cle(0)).pos,w=P%8+1,d=film.find(f=>f.pos===P-w+1).k;
  $('ws').textContent=`Semaine ${w} sur 8`;$('dates').textContent=`Huit semaines, du ${jm(date(d<et.dep?et.dep:d))} au ${jm(plus(date(cle(0)),7*(8-w)+6))}`;
  $('sem').innerHTML=FACILES.map((f,i)=>`<li class="${i+1<w?'fini':i+1===w?'ici':''}"${i+1===w?' aria-current="step"':''}>${[0,1,2].map(k=>`<i class="${k<4-f?'':'f'}"></i>`).join('')}S${i+1}<small>${4-f} séries<br>de ${NB[i]}</small></li>`).join('')};

/* ---------- progrès : ce qui est fait, et ce qui a monté depuis le premier soir */
const bilan=()=>{
  const nb=(o,a,b)=>{const n=Object.keys(o).filter(j=>j>=et.dep).length;return n?[`${n} ${n>1?b:a}`]:[]},t=[...nb(et.d,'renfo','renfos'),...nb(et.e,"séance d'escalade","séances d'escalade"),...nb(et.m,'mobilité','mobilités')],S=filme(cle(0)),S0=filme(et.s0),fs=new Set(jours(cle(0)).flatMap(exos));
  $('ps').textContent=t[0]||'';
  $('faits').textContent=t.length?`Depuis le ${jm(date(et.dep))} : ${liste(t)}.`:"Coche ce que tu fais, le total s'affichera ici.";
  const l=TOUS.flatMap(x=>{const s=S.x[x],a={v:S0.x[x].v,n:val(U[unite(x,S0.x[x].v)],S0.x[x].r)},b=mieux(s.haut,fs.has(x)&&{v:s.v,n:cible(x).n});if(!b||mieux(a,b)===a)return[];
    const w=MV[x].v[b.v-1],o=MV[x].v[a.v-1],m=U[unite(x,b.v)].m;
    return[`<li><b>${court(w.n)}</b>${b.v===a.v?`De ${a.n} à ${b.n}&nbsp;${m}<small>${w.ch}</small>`:`${w.ch}, ${b.n}&nbsp;${m}<small>Au départ&nbsp;: ${o.n===w.n?'':min(court(o.n))+', '}${min(o.ch)}</small>`}</li>`]});
  $('avance').innerHTML=l.join('');$('avance').hidden=!l.length;$('rien').hidden=!!l.length};

/* ---------- minuteur : une liste d'étapes {k,d,l,n,q,p,f} */
const etapes=id=>{
  if(id.startsWith('mobilite'))return MO.slice(0,id==='mobilite'?99:6).flatMap(([f,n,c,m])=>m.map((s,i)=>({k:'m',d:60,l:'Mobilité',n:n+s,q:c,p:!s&&i?'Deuxième minute, un peu plus loin.':'',f,mir:s===', droite'})));
  const s=SE.find(s=>s.id===id),fac=FACILES[semaine()-1],E=(lourd()?EC2:EC).map(([f,n])=>({k:'w',d:30,l:'Échauffement',n,f}));
  for(let r=1;r<5;r++)xs(s).forEach((x,j)=>{
    const dur=r>fac,c=cible(x,dur,dur?niv(x):leger(x)),base={n:c.w.n.replace(/ \(.*?\)/,''),ch:c.w.ch,c,fac:!dur,f:c.w.f||x,x,r};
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
const syn=window.speechSynthesis,MODES=syn?[1,2,0]:[2,0],SONS={1:'Son&nbsp;: voix',2:'Son&nbsp;: bips',0:'Muet'}; /* 1 voix et bips, 2 bips, 0 rien */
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
  else{bip(1175,.42);vibre(90);const pareil=e.k==='m'&&M.E[M.i-1]?.n===e.n;
    parle(pareil?'Deuxième minute, un peu plus loin.':`${M.i?e.k==='c'?'Retour au calme. ':'':e.k==='w'?"C'est parti. Échauffement : ":"C'est parti. "}${e.n}. ${e.q||''}`,dans)}};
/* ce que la semaine prochaine apportera pour cette séance */
const bientot=id=>{const s=SEANCE[id];if(!s)return'';if(filme(cle(1)).leger)return'La semaine prochaine sera légère.';
  const l=xs(s).map(x=>({a:cible(x),b:cible(x,1,undefined,cle(1))})),v=l.filter(o=>o.b.w!==o.a.w);
  return v.length?`La semaine prochaine, un cran plus dur : ${liste(v.map(o=>min(court(o.b.w.n))))}.`:l.some(o=>o.b.n>o.a.n)?`La semaine prochaine : ${l.every(o=>o.a.h)?'quelques secondes':'une répétition'} de plus.`:''};
/* fin : les sept soirs de la semaine en voie, la corde jusqu'à ce soir, et la suite */
const arrivee=()=>{
  const k=lundi(M.j),a=jours(k).indexOf(M.j),w=sem(k),pt=i=>[23+i*11.4,90-i*12.6],f=w.J.map(j=>!!(et.d[j]||et.m[j]||et.e[j])),n=f.filter(Boolean).length,p=(a<6?w:sem(jour(plus(date(k),7)))).p[a<6?a+1:0],l=JR.map((_,i)=>pt(i));
  $('t').dataset.k='fin';$('tn').textContent='';$('tl').textContent='';$('tc').textContent='';$('ti').innerHTML='';
  $('te').textContent='Séance faite';$('tq').textContent=`${n} soir${n>1?'s':''} fait${n>1?'s':''} cette semaine`;$('tp').innerHTML=`Demain&nbsp;: ${p==='grimpe'?'escalade, puis mobilité':min(NOM[p])}.<br>${bientot(M.id)}`;
  $('tv').dataset.f='';$('tv').innerHTML=`<div class="arr"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="topo" d="${courbe([[-12,97],[5,95],...l])}"/><path class="corde" d="${courbe([[-12,97],[5,95],...l.slice(0,a+1)])}"/></svg>${l.map(([x,y],i)=>`<span class="${f[i]?'fait':''}${i===a?' ici':''}${i>a?' av':''}" style="left:${x}%;top:${y}%">${i===a?`<span class="grimpeuse">${figure('grimpe','',[14,4,172,126])}</span>`:''}<span class="prise-c"><i class="prise${w.p[i]==='grimpe'?' vol':!f[i]&&i<a?' rep':''}"></i></span><b>${JR[i][0]}</b></span>`).join('')}</div>`;anime($('tv'))};
const va=(i,son=1)=>{
  if(i>=M.E.length){M.fin=1;M.run=0;M.i=M.E.length-1;M.t=M.E[M.i].d;inscrit(M.j,M.id.startsWith('mob')?'mobilite':M.id,true);montre();arrivee();[660,880,1175].forEach((f,k)=>bip(f,.3,k*.18));parle('Séance faite. Bravo.',700);veille(0);toutRevoir();return}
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
const joue=on=>{if(on){reveil();M.der=performance.now();if(et.son===1&&M.i===0&&syn.getVoices().length&&!voix().length)$('tp').textContent='Pas de voix française sur ce téléphone, seuls les bips sonnent.';veille(1).then(ok=>{if(!ok&&M&&M.i===0&&M.E[0].k==='w')$('tp').textContent="Si l'écran s'éteint, allonge le verrouillage automatique du téléphone."})}else{veille(0);chut()}M.run=on;chiffre()};
const ouvre=(id,d)=>{const E=etapes(id);M={id,E,j:ajd(),i:0,t:0,run:0,dit:{},...d};if($('fiche').open)$('fiche').close();$('tv').dataset.f='';$('tg').innerHTML='<i></i>'.repeat(total(E)/60);$('ts').innerHTML=SONS[et.son];$('to').hidden=true;if(!$('t').open)$('t').showModal();montre()};
/* avant de commencer : le matériel, le son, et ce que veut dire chaque bip. La séance part avec le bouton */
const SON={1:['Voix et bips',"La voix dit l'exercice, les répétitions et la suite. Les bips donnent le départ et la fin."],2:['Bips',"Pas de voix&nbsp;: l'écran dit quoi faire."],0:['Muet',"Aucun son&nbsp;: l'écran dit quoi faire."]};
const SIGNE={c:[[880,.13,0],[880,.13,.5],[880,.13,1]],l:[[1175,.42,0]],g:[[523,.12,0],[523,.2,.17]]};
/* le matériel en dessins, aux couleurs des schémas : jaune ce qu'on prend en main, bleu clair les meubles, chaque élastique dans sa couleur */
const TEINTE={jaune:'#ffd23e',turquoise:'#45d3cf',bleu:'#7db4ff',textile:'#7db4ff'},PI={
  tapis:['#ff8a6d','<rect x="3" y="24" width="29" height="5" rx="2.5"/><circle cx="32" cy="20" r="7.2" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="32" cy="20" r="1.8"/>'],
  barres:['#ffd23e','<g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path opacity=".5" d="M21 27V9q0-4 4-4h10q4 0 4 4v18"/><path d="M5 31V13q0-4 4-4h10q4 0 4 4v18"/></g>'],
  chaise:['#8fc9d8','<path fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="M13 4v27M13 18h18v13"/>'],
  canape:['#8fc9d8','<path opacity=".55" d="M8 18v-7q0-5 5-5h18q5 0 5 5v7z"/><path d="M3 17q0-3 3.5-3t3.5 3v3h24v-3q0-3 3.5-3t3.5 3v10q0 2-2 2H5q-2 0-2-2z"/>'],
  haltere:['#ffd23e','<rect x="2" y="12" width="5" height="10" rx="2"/><rect x="8.5" y="7" width="6.5" height="20" rx="2.5"/><rect x="15" y="15" width="14" height="4"/><rect x="29" y="7" width="6.5" height="20" rx="2.5"/><rect x="37" y="12" width="5" height="10" rx="2"/>'],
  ruban:['','<rect x="5" y="9" width="34" height="16" rx="8" fill="none" stroke="currentColor" stroke-width="4.5"/>'],
  sac:['#ffd23e','<path fill="none" stroke="currentColor" stroke-width="3" d="M17 9q0-5 5-5t5 5"/><rect x="11" y="8" width="22" height="23" rx="7"/><rect x="15.5" y="19" width="13" height="7.5" rx="2.5" fill="#10546b"/>']};
const picto=a=>`<svg viewBox="0 0 44 34" fill="currentColor" style="color:${TEINTE[a.e]||PI[a.k][0]}" aria-hidden="true">${PI[a.k][1]}</svg>`;
const reveil=()=>{ctx??=new(window.AudioContext||window.webkitAudioContext)();ctx.resume?.()},etire=()=>M.id.startsWith('mob');
const signes=()=>etire()?et.son?[['c','3&nbsp;bips courts','Fin dans 3&nbsp;s'],['m','1&nbsp;bip long','Étirement suivant']]:[]
  :et.son?[['c','3&nbsp;bips courts','Fin dans 3&nbsp;s'],['l','1&nbsp;bip long','À toi<br>écran corail'],['g','2&nbsp;bips graves','Récup<br>écran bleu']]:[['l','Écran corail','À toi'],['g','Écran bleu','Récup']];
const pret=()=>{const m=et.son,s=SEANCE[M.id],l=signes(),sourd=m===1&&syn.getVoices().length&&!voix().length;
  $('t').dataset.k='pret';$('te').textContent='Avant de commencer';$('tn').innerHTML=`${s?s.n:'Mobilité'}<br>${M.id==='mobilite8'?8:15}&nbsp;minutes`;
  $('tr').innerHTML=`<div><h2>À préparer</h2><ul class="prep">${affaires(M.id).map(a=>`<li>${picto(a)}<span><b>${a.n}</b>${a.s}</span></li>`).join('')}</ul></div>
  <div><div class="son" role="radiogroup" aria-label="Son">${MODES.map(k=>`<button type="button" role="radio" data-son="${k}" aria-checked="${k===m}">${SON[k][0]}</button>`).join('')}</div><p>${sourd?'Pas de voix française sur ce téléphone, seuls les bips sonneront.':m===1&&!s?"La voix dit l'étirement et la suite. Les bips donnent le départ et la fin.":SON[m][1]}</p></div>
  <div class="signes">${l.map(([k,a,b])=>`<button type="button" data-signe="${k}" ${m?'':'disabled'}><span class="sg ${k}">${'<i></i>'.repeat(m?k==='c'?3:k==='g'?2:1:0)}</span><span><b>${a}</b>${b}</span></button>`).join('')}${m?'<p>Touche pour écouter. Rien&nbsp;? Monte le volume.</p>':''}</div>
  <button type="button" class="go" id="tgo">Commencer</button>`};
const prepare=id=>{M={id,E:etapes(id),j:ajd(),i:0,t:0,run:0,dit:{},pret:1};if($('fiche').open)$('fiche').close();$('to').hidden=true;pret();if(!$('t').open)$('t').showModal();$('tr').scrollTop=0;$('tgo').focus({preventScroll:true})};
const joueSigne=k=>{reveil();chut();SIGNE[k==='m'?'l':k].forEach(([f,d,t])=>bip(f,d,t));vibre(60);parle(k==='l'?'À toi, 5 répétitions':k==='g'?'Récup. Ensuite : dips':k==='m'?'Posture de l\'enfant':'',500)};
$('tr').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!M?.pret)return;const{son,signe}=b.dataset;
  if(signe)joueSigne(signe);
  else if(son!=null){et.son=+son;garde();pret();$('tr').querySelector(`[data-son="${son}"]`).focus();if(et.son)joueSigne(etire()?'m':et.son===1?'l':'c');else chut()}
  else{const id=M.id;chut();ouvre(id);joue(true);sonne(M.E[0],0)}});
let finBulle=0;const bulle=t=>{$('to').innerHTML=t;$('to').hidden=false;clearTimeout(finBulle);finBulle=setTimeout(()=>$('to').hidden=true,5000)};
const ferme=()=>{chut();if(M?.id==='mobilite'&&M.i>7)inscrit(M.j,'mobilite',true);if(M)M.run=0;veille(0);M=null;if($('t').open)$('t').close();toutRevoir()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)prepare(b.dataset.go)});
$('ti').addEventListener('click',ev=>{
  const a=+ev.target.dataset.a;if(!a)return;const x=M.E[M.i-1].x,ok=peut(x,a);regle(x,a);
  M.E=etapes(M.id);montre();const c=cible(x),q=M.E.slice(M.i).some(z=>z.k==='e'&&z.x===x)?'Prochaine série':'La prochaine fois';
  $('ti').innerHTML=ok?`<span>${q}&nbsp;: ${c.w.n}, ${min(c.w.ch)}, ${c.t}</span>`:`<span>C'est déjà le maximum prévu. Ralentis la descente à 5&nbsp;s.</span>`});
$('tb').onclick=()=>M.fin?ferme():joue(!M.run);
$('ta').onclick=()=>va(M.t>2&&!M.fin?M.i:M.i-1);/* fini en avance : les secondes restantes passent dans la récup, la minute garde sa durée */
$('tz').onclick=()=>{if(M.fin)return ferme();const e=M.E[M.i],reste=e.d-M.t;va(M.i+1);if(e.k==='e'&&!M.fin){M.t=-reste;chiffre()}};
$('tx').onclick=ferme;$('t').addEventListener('close',()=>{if(M)ferme()});
$('ts').onclick=()=>{et.son=MODES[(MODES.indexOf(et.son)+1)%MODES.length];garde();$('ts').innerHTML=SONS[et.son];chut();bip(1175,.42);if(et.son===1)parle('Voix activée',500);
  bulle(`<b>${SON[et.son][0]}.</b> ${et.son===1?'La voix annonce la suite.':et.son?`3&nbsp;courts&nbsp;: ça finit dans 3&nbsp;secondes. 1&nbsp;long&nbsp;: ${etire()?"l'étirement suivant.":'à toi. 2&nbsp;graves&nbsp;: récup.'}`:etire()?"L'écran dit quoi faire.":'Écran corail&nbsp;: à toi. Écran bleu&nbsp;: récup.'}`)};
$('t').addEventListener('keydown',e=>{if(M?.pret)return;if(e.key==='ArrowRight')$('tz').click();else if(e.key==='ArrowLeft')$('ta').click()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&M?.run){verrou=null;veille(1);tic()}});

/* rouverte un autre jour sans avoir été fermée : on se remet au bon soir */
let ne=jour(new Date());
const nouveauJour=()=>{if(jour(new Date())===ne||M||document.hidden)return;scrollTo(0,0);location.reload()};
document.addEventListener('visibilitychange',nouveauJour);setInterval(nouveauJour,6e4);

/* ---------- départ */
const demarre=()=>{cartes();toutRevoir();$('hb').open=!et.hab.length;anime(document);
  if(!fixe){let der=0;const boucle=ts=>{if(ts-der>32){der=ts;const o=$('t').open;vus.forEach(s=>{if(!o||$('t').contains(s))dessine(s,phase(F[s.dataset.f],ts))})}requestAnimationFrame(boucle)};requestAnimationFrame(boucle)}};
demarre();
/* ---------- l'appli : copie hors connexion, et suivi que le téléphone n'efface pas */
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
/* demande au téléphone de ne jamais effacer le suivi pour faire de la place (Chrome répond tout seul, sans question) */
if(navigator.userAgentData||matchMedia('(display-mode:standalone)').matches)navigator.storage?.persist?.().catch(()=>{});
/* ---------- sauvegarde : un lien qui contient le suivi. Il est après le #, le navigateur ne l'envoie donc pas au site */
const tube=async(d,s)=>new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(s)).arrayBuffer());
const emballe=async o=>btoa(String.fromCharCode(...await tube(JSON.stringify(o),new CompressionStream('deflate-raw')))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const deballe=async t=>JSON.parse(new TextDecoder().decode(await tube(Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw'))));
/* d'un lien reçu, on ne garde que ce que l'appli connaît : des dates, des jours, des nombres, et les notes, jamais affichées comme du code */
const propre=o=>{
  const D=k=>/^\d{4}-\d\d-\d\d$/.test(k)&&jour(date(k))===k,a=Object.hasOwn,nb=(v,x,y)=>Number.isInteger(v)&&v>=x&&v<=y,trie=(x,f)=>Object.fromEntries(Object.entries(x&&typeof x==='object'?x:{}).filter(([k,v])=>f(k,v))),un=x=>trie(x,(k,v)=>D(k)&&v===1),
    p=x=>trie(x,(k,v)=>a(MV,k)&&nb(v,1,9)),b=x=>trie(x,(k,v)=>a(MV,k)&&nb(v,-60,60)),js=l=>[...new Set((Array.isArray(l)?l:[]).filter(i=>nb(i,0,6)))].sort(),w=Object.fromEntries(Object.entries(o?.w||{}).filter(([k,v])=>D(k)&&Array.isArray(v?.g)).map(([k,v])=>[k,{g:js(v.g)}])),son=nb(o?.son,0,2)?o.son:1;
  if(!D(o?.dep||o?.s0))throw new Error('lien illisible');
  let dep=o.dep||'2026-12-30';if(dep<'2026-12-30'||dep>ajd())dep='2026-12-30'; /* le programme a commencé ce jour-là */
  if(o.v!==2)return{s0:o.s0==='2027-01-04'?o.s0:lundi(dep),...(o.dep?{dep}:{}),w,d:trie(o.d,(k,v)=>D(k)&&typeof v==='string'&&(a(SEANCE,v)||/^mob|^retour/.test(v))),p:p(o.p),b:b(o.b),son,...(o.av5&&!o.av5.non?{av5:{p:p(o.av5.p),b:b(o.av5.b)}}:{})};
  return{v:2,dep,s0:lundi(dep),hab:js(o.hab),w,d:trie(o.d,(k,v)=>D(k)&&a(SEANCE,v)),m:un(o.m),e:un(o.e),l:un(o.l),o:trie(o.o,(k,v)=>D(k)&&(v==='r'||v==='n')),n:trie(o.n,(k,v)=>D(k)&&typeof v==='string'&&v.length<=280),q:trie(o.q,(k,v)=>D(k.replace(/^s/,''))&&v===1),
    f:Object.fromEntries(Object.entries(o.f||{}).filter(([k])=>D(k)).map(([k,v])=>[k,trie(v,(k,v)=>a(MV,k)&&nb(v,-20,20))])),b0:trie(o.b0,(k,v)=>a(MV,k)&&Array.isArray(v)&&v.length===2&&nb(v[0],1,MV[k].v.length)&&nb(v[1],-9,20)),c:nb(o.c,0,99)?o.c:0,son,vue:o.vue==='m'?'m':'s'}};
const dansN=n=>jour(plus(new Date(),n)),dit=(t='')=>$('cs').innerHTML=t||(et.sv?`Dernière sauvegarde le ${jm(date(et.sv))}. Le lien remet tout en place sur un autre téléphone.`:"Ton suivi reste dans ce téléphone. Envoie-toi un lien, pour tout retrouver sur un autre.");
const sauve=async()=>{
  const u=`${location.origin}${location.pathname}#r=${await emballe(et)}`,copie=async()=>{await navigator.clipboard.writeText(u);return'Lien copié&nbsp;: colle-le dans un message à toi-même. '};
  let t='';try{if(navigator.share)await navigator.share({title:'Renfo, ma sauvegarde',url:u});else t=await copie()}catch(e){if(e.name==='AbortError')return;try{t=await copie()}catch{dit('Ce navigateur ne sait pas partager de lien. Ouvre la page dans Chrome.');return}}
  et.sv=ajd();et.sp=dansN(28);garde();toutRevoir();dit(t+"C'est sauvegardé. Garde ce lien pour toi, il contient ton suivi.")};
dit();$('cop').onclick=sauve;
$('soir').addEventListener('click',e=>{const p=e.target.closest('[data-p]')?.dataset.p;if(p==='copie')sauve();else if(p==='plus'){et.sp=dansN(7);garde();toutRevoir()}});
const recoit=()=>{const m=/^#r=([\w-]+)$/.exec(location.hash);if(!m)return;history.replaceState(null,'',location.pathname);
  deballe(m[1]).then(propre).then(o=>{const n=new Set([o.d,o.e,o.m].flatMap(x=>Object.keys(x||{}))).size;if(confirm(`Reprendre le suivi de ce lien (${n} jour${n>1?'s':''} noté${n>1?'s':''}) ? Il remplace celui de ce téléphone.`)){localStorage.setItem(CLE,JSON.stringify({...o,sp:dansN(28)}));location.reload()}},()=>alert("Ce lien est incomplet. Renvoie-le depuis l'autre téléphone."))};
recoit();addEventListener('hashchange',recoit);
/* ---------- rappel du soir : une notification à l'heure choisie, même appli fermée. Elle part d'un petit service (rappel/worker.js)
   qui ne connaît que l'heure, le fuseau horaire et les dates à sauter. Le nom de la séance est ajouté dans le téléphone, par sw.js */
const SV='https://renfo-escalade-notifs.justdorith.workers.dev',RS='rappel-soir',cloche={h:'20:00',on:0};
try{Object.assign(cloche,JSON.parse(localStorage.getItem(RS)||'{}'))}catch{}
const noteC=()=>{try{localStorage.setItem(RS,JSON.stringify(cloche))}catch{}},hm=()=>cloche.h.split(':').map(Number),aH=()=>{const[h,m]=hm();return`${h}\u00a0h${m?'\u00a0'+String(m).padStart(2,'0'):''}`};
const appel=async(ou,c)=>{const r=await fetch(SV+ou,{signal:AbortSignal.timeout(12000),...(c&&{method:'POST',keepalive:true,headers:{'content-type':'application/json'},body:JSON.stringify(c)})});if(!r.ok)throw Object.assign(new Error('service'),{code:r.status});return r.json()};
/* les quatre semaines qui viennent : ce que dira la notification, ou 0 quand il n'y a rien à rappeler (séance cochée, repos) */
const soirs=()=>{const o={},b=document.createElement('b');
  for(let n=0;n<28;n++){const j=dansN(n),k=lundi(j),x=sem(k).p[jours(k).indexOf(j)];
    if(SEANCE[x])b.innerHTML=sortir(x);
    o[j]=x==='grimpe'?et.m[j]?0:["Jour d'escalade",'En rentrant : mobilité, 8 ou 15 min.']:SEANCE[x]&&!et.d[j]?['Ce soir : '+min(NOM[x]),'15 min. '+b.textContent]:0}
  return o};
/* l'adresse d'envoi de ce navigateur ; neuve : la précédente est morte */
const inscription=async neuve=>{const P=(await navigator.serviceWorker.ready).pushManager;let s=await P.getSubscription();if(s&&neuve){await s.unsubscribe();s=null}
  return s||P.subscribe({userVisibleOnly:true,applicationServerKey:(await appel('/cle')).cle})};
/* une demande à la fois, et seulement si quelque chose a changé ou une fois par jour */
let tour=Promise.resolve();
const accorde=essai=>tour=tour.catch(()=>{}).then(async()=>{
  const p=soirs();await(await caches.open('rappel')).put('soirs.json',new Response(JSON.stringify(p),{headers:{'content-type':'application/json'}}));
  if(!essai&&!cloche.on||Notification.permission!=='granted')return;
  const envoi=async neuve=>{const{endpoint,keys:{p256dh,auth}}=(await inscription(neuve)).toJSON(),[h,m]=hm(),c={endpoint,p256dh,auth,heure:h*60+m,fuseau:Intl.DateTimeFormat().resolvedOptions().timeZone,sans:Object.keys(p).filter(j=>!p[j])},v=ajd()+JSON.stringify(c);
    if(!essai&&v===cloche.v)return;
    await appel('/rappel',essai?{...c,essai}:c);cloche.v=v;noteC()};
  try{await envoi()}catch(e){if(e.code!==410)throw e;await envoi(true)}});
/* l'appli déjà ouverte peut tourner avec une copie hors connexion d'avant le rappel : on attend la nouvelle */
const frais=async()=>{const R=await navigator.serviceWorker.ready;await R.update().catch(()=>{});const w=R.installing||R.waiting;if(w)await new Promise(ok=>{const f=()=>/activated|redundant/.test(w.state)&&ok();w.addEventListener('statechange',f);f();setTimeout(ok,8000)})};
const SAUF='Rien si ta séance est déjà cochée.',bloque=()=>matchMedia('(display-mode:standalone)').matches?"Les notifications sont bloquées. Appuie longtemps sur l'icône de l'appli, touche «&nbsp;Infos&nbsp;» puis «&nbsp;Notifications&nbsp;», et autorise-les.":"Les notifications sont bloquées. Touche l'icône à gauche de l'adresse du site, puis «&nbsp;Autorisations&nbsp;», et autorise les notifications.";
const cadran=(t='')=>{const ok=cloche.on&&window.Notification?.permission==='granted';
  $('rh').value=cloche.h;$('rap').textContent=ok?`Rappel à ${aH()}`:cloche.on?'Rappel bloqué':'Rappel du soir';$('ra').hidden=!!ok;$('rk').hidden=!ok;
  $('rx').innerHTML=t||(ok?`Activé, chaque soir à ${aH()}, même appli fermée. ${SAUF}`:cloche.on?bloque():`Une notification chaque soir, même appli fermée. ${SAUF}`)};
/* l'essai est envoyé : on dit s'il est arrivé, sinon où regarder */
let guet=0;
const attends=t=>{cadran(t);clearTimeout(guet);guet=setTimeout(()=>cadran("L'essai met parfois quelques minutes. S'il n'arrive pas, ouvre les réglages du téléphone&nbsp;: autorise les notifications de l'appli et de Chrome, et le démarrage automatique de Chrome."),40000)};
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.recu!=='essai')return;clearTimeout(guet);cadran(`Essai reçu, le rappel marche&nbsp;: chaque soir à ${aH()}. ${SAUF}`)});
$('rap').onclick=()=>{const o=$('rb').hidden;$('rb').hidden=!o;$('cs').hidden=o;$('rap').setAttribute('aria-expanded',o);if(o)cadran()};
$('ra').onclick=async()=>{const N=window.Notification;
  if(!N||!window.PushManager||!navigator.serviceWorker)return cadran(/iPhone|iPad/.test(navigator.userAgent)?"Sur iPhone, installe d'abord l'appli, puis active le rappel dedans.":'Ce navigateur ne reçoit pas les notifications. Ouvre le site dans Chrome.');
  try{if(N.permission==='default')cadran('Touche «&nbsp;Autoriser&nbsp;» dans la fenêtre qui s\'ouvre.');
    const p=await N.requestPermission();
    if(p!=='granted')cadran(p==='denied'?bloque():'Pas encore activé&nbsp;: touche de nouveau le bouton, puis autorise les notifications.');
    else{$('ra').disabled=true;cadran('Un instant…');await frais();await accorde(true);cloche.on=1;noteC();attends(`C'est activé, chaque soir à ${aH()}. Une notification d'essai arrive.`)}}
  catch(e){cadran(e.name==='AbortError'?"Ce téléphone n'arrive pas à s'inscrire aux notifications. Vérifie que les services Google sont activés dans ses réglages, puis réessaie.":"Ça n'a pas marché. Vérifie le réseau, puis réessaie.")}
  $('ra').disabled=false};
$('re').onclick=async()=>{$('re').disabled=true;try{await accorde(true);attends("L'essai est parti, il arrive.")}catch{cadran("L'essai n'est pas parti. Vérifie le réseau, puis réessaie.")}$('re').disabled=false};
$('rz').onclick=async()=>{clearTimeout(guet);cloche.on=0;delete cloche.v;noteC();cadran('Rappel arrêté.');
  try{const s=await(await navigator.serviceWorker.ready).pushManager.getSubscription();if(s){await appel('/arret',{endpoint:s.endpoint}).catch(()=>{});await s.unsubscribe()}}catch{}};
$('rh').addEventListener('change',()=>{if(!/^\d\d:\d\d$/.test($('rh').value))return cadran();clearTimeout(guet);cloche.h=$('rh').value;noteC();cadran(cloche.on?`C'est noté&nbsp;: chaque soir à ${aH()}.`:'');
  accorde().catch(()=>cadran("Pas de réseau&nbsp;: la nouvelle heure sera prise en compte à la prochaine ouverture."))});
/* raté : la prochaine ouverture ou le prochain changement recommencera */
const signale=()=>{if(navigator.serviceWorker&&window.Notification)accorde().catch(()=>{})};
addEventListener('suivi',signale);addEventListener('online',signale);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&garde.t){clearTimeout(garde.t);garde.t=0;signale()}});
cadran();signale();
}
