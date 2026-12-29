/* Islampur street plan, traced by eye from Google Maps screenshots.
   Each view had its own pixel grid, so every point is converted to one grid, then to metres.
   +x is east, +z is south, 1 unit = 1 metre. */
const V={ // converters from each map view to the base view's pixels
  a:(x,y)=>[x,y],                       // Patel Nagar and main bazar, close
  b:(x,y)=>[x+513,y],                   // pond and Jatipur Road, close
  c:(x,y)=>[(x-512)*2+1630,(y-384)*2+878], // station side
  m:(x,y)=>[2*x-419,2*y-309],           // whole town
  d:(x,y)=>[4*x-1167,4*y-1025]};        // surrounding villages
const W=(v,x,y)=>{const p=V[v](x,y);return[(p[0]-480)*1.07,(p[1]-400)*1.07]};
const P=s=>{let v='a';return s.trim().split(/\s+/).flatMap(t=>{if(t.length==1){v=t;return[]}const[x,y]=t.split(',').map(Number);return[W(v,x,y)]})};
const ROADS=[
 {n:'Main Road',hi:'मुख्य सड़क · NH 119D',w:10.5,k:'hw',p:P('d 530,-90 505,0 495,50 470,110 440,160 428,188 m 453,75 450,92 a 485,0 492,100 499,200 503,280 504,340 495,420 483,500 470,600 463,650 470,668 480,673')},
 {n:'Rajgir–Islampur Road',hi:'राजगीर रोड · NH 71',w:10,k:'hw',p:P('a 463,655 480,673 560,660 640,660 760,666 840,673 935,680 b 508,690 588,703 670,706 713,728 743,750 c 330,325 350,360 395,378 420,388 440,408 455,455 475,490 530,520 590,548 650,590 700,630 745,680 795,730 818,768 d 848,750 840,830')},
 {n:'Gaya Road',hi:'गया रोड · SH 4',w:10,k:'hw',p:P('a 495,420 440,440 340,475 200,520 72,565 m 72,492 d 0,495 -120,535')},
 {n:'Patna Road',hi:'पटना रोड · NH 71',w:10,k:'hw',p:P('m 450,92 420,93 284,95 205,92 130,65 72,57 d 60,172 0,158 -120,140')},
 {n:'Snatak Road',hi:'स्नातक मार्ग',w:9,k:'rd',p:P('a 499,200 530,175 570,160 620,157 700,152 745,150 800,125 880,123 b 450,140 600,170 700,188 800,212 900,228 1024,232 c 522,66 520,100')},
 {n:'Snatak Road West',hi:'स्नातक मार्ग',w:8,k:'ln',p:P('a 499,200 420,208 395,235 320,272 265,295 180,305 140,285 72,293 -120,275')},
 {n:'Islampur–Jatipur Road',hi:'जतिपुर रोड',w:9,k:'rd',p:P('b 670,706 640,672 600,630 545,590 530,540 528,470 515,390 508,350 525,290 545,272 600,262 640,262 700,280 760,300 850,315 940,316 1024,310 c 525,100 600,98 670,92 760,85 860,68 1024,30 1150,10')},
 {n:'TCI Road',hi:'टीसीआई रोड · तालाब',w:8,k:'rd',p:P('b 427,676 430,600 422,530 432,470 465,425 462,390 470,372 508,378')},
 {n:'Snatak Link',hi:'स्नातक लिंक',w:8,k:'rd',p:P('b 572,166 572,262')},
 {n:'Jatipur Cut',hi:'जतिपुर कट',w:8,k:'rd',p:P('b 545,590 536,620 533,692')},
 {n:'Station Road',hi:'स्टेशन रोड',w:8,k:'rd',p:P('c 420,388 500,395 583,402 588,396')},
 {n:'Men Bazar Road',hi:'मेन बाज़ार',w:6,k:'ln',p:P('a 501,370 545,371 580,386 640,368 700,362 780,372 860,378 b 455,386')},
 {n:'Gaurav Nagar Main Gali',hi:'गौरव नगर मेन गली',w:7,k:'ln',p:P('a 493,108 540,92 640,68 745,62')},
 {n:'Navneet Nagar Road',hi:'नवनीत नगर मार्ग',w:7,k:'ln',p:P('b 780,-60 768,160 890,185 1024,190')},
 {n:'Mohanchak Road',hi:'मोहनचक रोड',w:7,k:'ln',p:P('c 680,92 735,120 690,160 665,230 655,330 643,395')},
 {n:'Mohanchak East',hi:'मोहनचक',w:7,k:'ln',p:P('c 735,120 840,122 1024,125')},
 {n:'Bypass Flyover',hi:'इस्लामपुर बाईपास फ्लाईओवर',w:9.5,k:'rd',p:P('a 72,565 150,690 270,790 421,812 640,805 820,775 b 470,722 508,690')},
 {n:'College Underpass',hi:'कॉलेज अंडरपास रोड',w:8,k:'rd',p:P('b 650,262 650,60 774,50')},
 {n:'Purani Line Road',hi:'पुरानी लाइन रोड',w:7,k:'ln',p:P('m 72,260 150,250 250,205 330,180 455,145 500,125 540,90 600,30')},
 ...`a 700,152 690,250 690,340 700,362|a 745,150 750,215 755,310 820,330 820,440|a 880,123 925,180 935,215 755,222|a 487,520 540,535 570,550 640,550 660,455|a 492,448 640,450 740,465 820,440 900,440 945,465|a 705,470 705,580 700,662|a 770,470 770,560 780,666|a 466,640 325,640 300,520 290,492|a 383,460 383,580 310,585|a 225,300 235,380 240,505|a 160,535 190,620 210,690 330,672 466,640|a 445,438 447,335 355,330 365,385 445,390|a 503,244 537,242 588,245 589,278|a 556,243 556,283 507,283|b 528,488 595,498 610,470 650,420 690,380 780,335 795,290 840,222|b 540,552 610,570 690,570 700,530|b 850,316 822,400 800,490 795,540 790,630 895,660 1024,700|b 470,425 526,448|a 467,668 430,700 421,900 410,1150|m 490,484 490,520 560,520 560,484|m 560,520 560,570 470,590|c 390,376 378,325 385,255 420,265|c 385,320 440,330 495,350|c 420,470 380,460 360,480 340,370|c 660,325 700,340 740,280 790,290 770,350 710,370 720,400 650,395|m 320,300 330,380|m 750,20 880,75 1000,60|m 700,20 640,60 600,120`.split('|').map(s=>({n:'Gali',hi:'गली',w:5.5,k:'ln',p:P(s)})),
 {n:'Devi Sthan Road',hi:'देवी स्थान रोड',w:6,k:'ln',p:P('a 505,330 557,333 578,329 610,334 645,352 647,300')},
 {n:'Hanumanganj Gali',hi:'हनुमानगंज गली',w:5.5,k:'ln',p:P('a 641,282 589,278 565,275 559,306 557,333 556,350 552,375 556,449')}];
const RAIL=P('d 800,-120 790,0 c 650,0 638,90 620,300 603,480 590,570 583,768 d 733,900');
const POND=P('b 450,472 485,475 500,545 480,578 452,585 434,580 432,528 443,522');
/* water seen on the satellite view: town pond, the big Surya Mandir pond, the nala by Snatak Road, the college jheel */
const PONDS=[{p:POND,ghat:1},{p:P('a 1625,941 1665,931 1725,946 1743,966 1737,1006 1710,1066 1665,1076 1622,1056 1617,996'),ghat:0},{p:P('a 172,250 225,222 295,207 325,212 255,240 192,270'),ghat:0},{p:P('a 1330,178 1395,196 1445,202 1440,165 1350,150'),ghat:0}];
/* where houses stand: x,y (base pixels), radius, density */
const TOWN=[[520,380,430,1],[850,380,380,1],[1130,470,320,.95],[1350,640,300,.8],[-275,-105,260,.6],[300,-560,260,.6],[1000,-150,220,.5],[2070,770,230,.55],[1480,240,170,.6],[620,820,230,.6],[330,60,270,.55],[2060,150,160,.4]].map(t=>[(t[0]-480)*1.07,(t[1]-400)*1.07,t[2]*1.07,t[3]]);
/* c: l landmark, w worship, g public, s shop. b: which model to build. h: the way the front faces (0 south, PI/2 east, PI north, -PI/2 west) */
const wst=-Math.PI/2,est=Math.PI/2,nth=Math.PI;
const PLACES=[
 {id:'dwar',c:'l',b:'dwar',n:'Jagdamba Dwar',hi:'जगदम्बा द्वार',at:W('a',513.5,370.5),r:5,h:wst},
 {id:'police',c:'g',b:'thana',n:'Islampur Police Station',hi:'इस्लामपुर थाना',at:W('a',514,389),r:5,h:wst},
 {id:'chowk',c:'l',b:'chowk',n:'KB Chowk',hi:'के.बी. चौक',at:W('a',502.5,444),r:4,h:nth},
 {id:'bank',c:'s',b:'bank',n:'KB Chowk Bank Building',hi:'नीली बैंक बिल्डिंग',at:W('a',470,458),r:10,h:nth-.75},
 {id:'hanuman',c:'w',b:'hanuman',n:'Hanuman Mandir',hi:'हनुमान मंदिर',at:W('a',487,281),r:6,h:est},
 {id:'durga',c:'w',b:'durga',n:'Maa Badi Durga Asthan',hi:'माँ बड़ी दुर्गा अस्थान',at:W('a',613,358),r:10,nudge:1},
 {id:'bharat',c:'w',b:'durga',n:'Shree Bharat Mata Asthan',hi:'श्री भारत माता स्थान',at:W('b',480,335),r:9,nudge:1,k:1},
 {id:'kali',c:'w',b:'kali',n:'Sri Kali Mandir',hi:'श्री काली मंदिर',at:W('a',504,-131),r:11,h:wst+.12},
 {id:'malah',c:'w',b:'malah',n:'Malah Bigha Masjid',hi:'मलहबिगहा मस्जिद',at:W('a',568,640),r:13,h:0},
 {id:'medina',c:'w',b:'masjid',n:'Medina Masjid',hi:'मदीना मस्जिद',at:W('a',1099,557),r:10,nudge:1,col:0x4f9fc0},
 {id:'jama',c:'w',b:'masjid',n:'Jama Masjid',hi:'जामा मस्जिद',at:W('a',1283,843),r:12,nudge:1,col:0x3f9f72},
 {id:'surya',c:'w',b:'surya',n:'Surya Mandir (Choti Aungari)',hi:'सूर्य मंदिर · छोटी औंगारी',at:W('a',1598,1028),r:12,h:est},
 {id:'station',c:'l',b:'station',n:'Islampur Railway Station',hi:'इसलामपुर रेलवे स्टेशन',at:W('a',1799,872),r:22,h:wst+.08},
 {id:'college',c:'g',b:'college',n:'Snatak College',hi:'स्नातक महाविद्यालय',at:W('a',1470,268),r:20,nudge:1},
 {id:'block',c:'g',b:'hall',n:'Islampur Block Office',hi:'प्रखंड कार्यालय इस्लामपुर',at:W('a',567,-207),r:13,h:wst+.35,col:0xe3d3a8,b2:0x9c5b48},
 {id:'school',c:'g',b:'hall',n:'Subhash High School',hi:'नेताजी श्री सुभाष उच्च विद्यालय',at:W('a',452,-92),r:13,h:est,col:0xe8c98e,b2:0xa8503a},
 {id:'post',c:'g',b:'hall',n:'Post Office',hi:'डाकघर इस्लामपुर',at:W('a',515,-20),r:7,h:wst,col:0xd8b9a0,b2:0xb3302c},
 {id:'joseph',c:'g',b:'hall',n:'St. Joseph’s School',hi:'सेंट जोसेफ स्कूल',at:W('a',563,81),r:9,nudge:1,col:0xc9d8e2,b2:0x35558c},
 {id:'testy',c:'s',b:'shop',n:'Testy Treat Restaurant',hi:'फ़ैमिली रेस्टोरेंट',at:W('a',474,103),r:7,h:est,col:0xd98b4a,s:['#8d1f1a','#ffe28a']},
 {id:'medical',c:'s',b:'shop',n:'Medical Hall',hi:'मेडिकल हॉल',at:W('a',481,398),r:7,h:est,col:0xe6e2dc,s:['#4a3a8c','#fff'],fl:4},
 {id:'cake',c:'s',b:'shop',n:'Monginis Cake Shop',hi:'केक शॉप',at:W('a',469,489),r:6,h:est,col:0xd9b48c,s:['#c22b25','#fff'],nohi:1},
 {id:'optical',c:'s',b:'shop',n:'Optical Palace',hi:'चश्मा घर',at:W('a',499,560),r:7,h:wst,col:0xb9bec4,s:['#16181c','#fff'],nohi:1},
 {id:'laxman',c:'s',b:'shop',n:'Laxman Nibas',hi:'लक्ष्मण निवास',at:W('a',459,578),r:7,h:est,col:0x9c8258,s:['#5d4526','#f4e3b5'],fl:4,nohi:1},
 {id:'trends',c:'s',b:'shop',n:'Trends',hi:'ट्रेंड्स',at:W('a',448,622),r:9,h:est,col:0xd7dade,s:['#1f4f9e','#fff'],fl:3,nohi:1,w:15},
 {id:'bike',c:'s',b:'shop',n:'Bike Xpert',hi:'बाइक दुकान',at:W('a',488,652),r:7,h:nth/-2,col:0xcfc2ae,s:['#cc2a22','#fff'],nohi:1},
 {id:'smart',c:'s',b:'shop',n:'Reliance Smart Point',hi:'स्मार्ट पॉइंट',at:W('a',769,648),r:9,h:0,col:0x8fb4d0,s:['#c8322b','#fff'],nohi:1,w:15},
 {id:'tractor',c:'s',b:'shop',n:'Mahindra Tractors, Kisan Agro',hi:'ट्रैक्टर शोरूम',at:W('a',906,662),r:9,h:0,col:0xc9cdd1,s:['#b92a25','#fff'],fl:1,w:16},
 {id:'aditya',c:'s',b:'shop',n:'Aditya Vision',hi:'आदित्य विज़न',at:W('a',118,532),r:9,h:.33,nudge:1,col:0xd2d6da,s:['#1c56a5','#fff'],fl:3,w:14},
 {id:'sweets',c:'s',b:'shop',n:'Manmohak Sweets',hi:'मनमोहक स्वीट्स',at:W('a',497,-155),r:6,h:wst+.2,col:0x8d3a30,s:['#e9e4dc','#b3201c'],fl:1,w:9},
 {id:'bedi',c:'s',b:'shop',n:'Bedi Lal Sweet',hi:'बेदी लाल स्वीट',at:W('a',588,399),r:7,nudge:1,col:0xe3a76a,s:['#8a1d3a','#ffe28a']},
 {id:'nagar',c:'g',b:'hall',n:'Nagar Panchayat Office',hi:'नगर पंचायत कार्यालय',at:W('a',948,386),r:9,nudge:1,col:0xe6d9b4,b2:0x2f6f5a},
 {id:'urdu',c:'g',b:'hall',n:'Upgrade Urdu Middle School',hi:'अपग्रेड उर्दू मिडिल स्कूल',at:W('a',833,644),r:8.5,nudge:1,col:0xe3c79a,b2:0x3b7a52},
 {id:'cold',c:'g',b:'hall',n:'Cold Storage',hi:'कोल्ड स्टोरेज',at:W('a',800,634),r:8.5,nudge:1,col:0xc9ced1,b2:0x4a6f94},
 {id:'dargah',c:'w',b:'masjid',n:'Dargah Hazrat Daryai Peer',hi:'दरगाह हज़रत दरयाई पीर',at:W('a',522,478),r:7,nudge:1,col:0x3f9f72},
 {id:'mahavir',c:'w',b:'durga',n:'Shri Sarvajanik Mahavir Sthan',hi:'श्री सार्वजनिक महावीर स्थान',at:W('a',644,503),r:8,nudge:1},
 {id:'jethu',c:'w',b:'durga',n:'Hanuman Mandir, Jethu Kuwan',hi:'हनुमान मंदिर · जेठू कुआँ',at:W('a',678,200),r:8,nudge:1},
 {id:'devi',c:'w',b:'durga',n:'Devi Asthan, Murgiachak',hi:'देवी स्थान',at:W('a',1463,379),r:9,nudge:1},
 {id:'shiv',c:'w',b:'durga',n:'Shiv Mandir',hi:'शिव मंदिर',at:W('a',2025,785),r:9,nudge:1},
 {id:'malik',c:'w',b:'durga',n:'Malik Sarai Hanuman Mandir',hi:'मलिक सराय हनुमान मंदिर',at:W('a',572,-390),r:9,nudge:1},
 {id:'pumpn',c:'g',b:'pump',n:'Bharat Petroleum, Patna Road',hi:'भारत पेट्रोलियम',at:W('a',770,-810),r:13,nudge:1},
 {id:'pumpw',c:'g',b:'pump',n:'Bharat Petroleum, Bardih',hi:'भारत पेट्रोलियम · बरडीह',at:W('a',-433,-263),r:13,nudge:1},
 {id:'honda',c:'s',b:'shop',n:'RK Brothers Honda Showroom',hi:'आर.के. ब्रदर्स होंडा',at:W('a',3,556),r:9,nudge:1,col:0xd9dcde,s:['#c4241f','#fff'],fl:2,w:14},
 {id:'vatika',c:'g',b:'hall',n:'Vrindavan Vatika',hi:'वृंदावन वाटिका',at:W('a',40,548),r:9,nudge:1,col:0xeadfc8,b2:0x9a3f5c},
 {id:'a2',c:'s',b:'shop',n:'A2 Mega Mart',hi:'ए2 मेगा मार्ट',at:W('a',512,79),r:9,nudge:1,col:0xdedad2,s:['#d8641c','#fff'],fl:3,w:13},
 {id:'pond',c:'l',n:'TCI Road Pond',hi:'टीसीआई रोड तालाब',at:W('b',462,530),r:45}];
const TRACKS=[
 {id:'loop',n:'Patel Nagar Loop',hi:'पटेल नगर',d:'Main Road, Rajgir Road, the pond on TCI Road, then Snatak Road back to the bazar.',closed:1,laps:3,w:10,
  p:P('a 501,245 504,340 495,420 483,500 470,600 463,650 480,673 560,660 640,660 760,666 840,673 b 427,678 430,600 422,530 432,470 465,425 462,390 470,372 508,376 508,350 525,290 545,272 572,262 572,166 450,140 a 880,123 800,125 745,150 700,152 620,157 570,160 530,175 500,200')},
 {id:'big',n:'Grand Islampur Circuit',hi:'पूरा शहर',d:'North on Main Road, flat out past Snatak College, then back through Jatipur Road.',closed:1,laps:2,w:10,
  p:P('a 503,300 499,200 530,175 570,160 620,157 700,152 745,150 800,125 880,123 b 450,140 600,170 700,188 800,212 900,228 1024,232 c 522,66 520,100 b 1024,310 940,316 850,315 760,300 700,280 640,262 600,262 545,272 525,290 508,350 515,390 528,470 530,540 545,590 536,620 533,692 508,690 a 935,680 840,673 760,666 640,660 560,660 480,673 463,650 470,600 483,500 495,420 504,340')},
 {id:'sprint',n:'Station Sprint',hi:'ट्रेन छूट जाएगी!',d:'One run from the Block Office to the railway station. The train will not wait.',closed:0,laps:1,w:10,
  p:P('d 470,110 440,160 428,188 m 453,75 450,92 a 485,0 492,100 499,200 503,280 504,340 495,420 483,500 470,600 463,650 480,673 560,660 640,660 760,666 840,673 935,680 b 508,690 588,703 670,706 713,728 743,750 c 330,325 350,360 395,378 420,388 500,395 583,402')},
 {id:'fly',n:'Flyover Rush',hi:'फ्लाईओवर रफ़्तार',d:'Up the bypass flyover from Gaya Road, along Rajgir Road and down through the railway underpass.',closed:0,laps:1,w:9,
  p:P('a -60,600 72,565 150,690 270,790 421,812 640,805 820,775 b 470,722 508,690 588,703 670,706 713,728 743,750 c 330,325 350,360 395,378 420,388 440,408 455,455 475,490 530,520 590,548 650,590 700,630 745,680')}];

/* geometry helpers */
function roundPath(p,cut,closed){const o=[],n=p.length;
 for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n];
  if(!closed&&(i==0||i==n-1)){o.push(b);continue}
  const la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),ka=Math.min(cut,la*.48)/la,kc=Math.min(cut,lc*.48)/lc;
  const A=[b[0]+(a[0]-b[0])*ka,b[1]+(a[1]-b[1])*ka],C=[b[0]+(c[0]-b[0])*kc,b[1]+(c[1]-b[1])*kc];
  for(let t=0;t<=8;t++){const u=t/8,v=1-u;o.push([v*v*A[0]+2*v*u*b[0]+u*u*C[0],v*v*A[1]+2*v*u*b[1]+u*u*C[1]])}}
 return o}
class Path{constructor(pts,closed,step=2){this.closed=closed;const p=closed?[...pts,pts[0]]:pts,q=[];let left=0,L=0;
  for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1e-6)continue;let s=left;for(;s<l;s+=step)q.push([a[0]+(b[0]-a[0])*s/l,a[1]+(b[1]-a[1])*s/l]);left=s-l;L+=l}
  this.n=q.length;this.p=q;this.step=step;this.L=this.n*step;const n=this.n,I=i=>closed?(i+n)%n:Math.max(0,Math.min(n-1,i));this.I=I;
  this.t=q.map((_,i)=>{const a=q[I(i-1)],b=q[I(i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]});
  this.k=q.map((_,i)=>{const a=this.t[I(i-3)],b=this.t[I(i+3)];return Math.asin(Math.max(-1,Math.min(1,a[0]*b[1]-a[1]*b[0])))/(6*step)})}
 at(s,off=0){const f=s/this.step,i=Math.floor(f),u=f-i,a=this.I(i),b=this.I(i+1),p=this.p[a],q=this.p[b],t=this.t[a],r=this.t[b];
  const tx=t[0]+(r[0]-t[0])*u,tz=t[1]+(r[1]-t[1])*u,x=p[0]+(q[0]-p[0])*u,z=p[1]+(q[1]-p[1])*u;
  return{x:x+tz*off,z:z-tx*off,tx,tz,h:Math.atan2(tx,tz),k:this.k[a]}} // +off is to the driver's left
 near(x,z,hint=-1,win=40){let b=1e9,bi=0;const n=this.n;if(hint<0){for(let i=0;i<n;i++){const d=(this.p[i][0]-x)**2+(this.p[i][1]-z)**2;if(d<b)b=d,bi=i}}
  else for(let j=-win;j<=win;j++){const i=this.I(hint+j),d=(this.p[i][0]-x)**2+(this.p[i][1]-z)**2;if(d<b)b=d,bi=i}
  return{i:bi,d:Math.sqrt(b)}}}
ROADS.forEach(r=>{r.path=new Path(roundPath(r.p,r.k=='ln'?7:16,0),0,3)});
TRACKS.forEach(t=>{t.path=new Path(roundPath(t.p,20,t.closed),t.closed,2)});

/* spatial hash used for street lookup and collisions */
class Hash{constructor(c){this.c=c;this.m=new Map}
 add(o,x,z,r){const c=this.c;for(let i=Math.floor((x-r)/c);i<=Math.floor((x+r)/c);i++)for(let j=Math.floor((z-r)/c);j<=Math.floor((z+r)/c);j++){const k=i*10007+j;let a=this.m.get(k);if(!a)this.m.set(k,a=[]);a.push(o)}}
 get(x,z){return this.m.get(Math.floor(x/this.c)*10007+Math.floor(z/this.c))||[]}}
const roadHash=new Hash(24);
ROADS.forEach(r=>r.path.p.forEach(p=>roadHash.add({x:p[0],z:p[1],w:r.w/2,r},p[0],p[1],30)));
TRACKS.forEach(t=>t.path.p.forEach(p=>roadHash.add({x:p[0],z:p[1],w:t.w/2,r:null},p[0],p[1],30)));
/* metres from the nearest road edge (negative = on the road), and which road */
function roadAt(x,z){let b=99,r=null,br=99;for(const o of roadHash.get(x,z)){const d=Math.hypot(o.x-x,o.z-z)-o.w;if(d<b)b=d;if(o.r&&d<br)br=d,r=o.r}return{d:b,r}}
const townAt=(x,z)=>{let m=0;for(const t of TOWN){const d=Math.hypot(x-t[0],z-t[1])/t[2];if(d<1)m=Math.max(m,t[3]*Math.min(1,(1-d)*3))}return m};

/* race start points, shown on the map and on the road */
TRACKS.forEach((t,i)=>{const q=t.path.at(t.closed?4:40);PLACES.push({id:'race-'+t.id,c:'r',n:'Race: '+t.n,hi:t.hi+' रेस',at:[q.x,q.z],r:7,race:i})});

/* what a street is called at a given spot: the highway changes name at KB Chowk, and a gali goes by its mohalla */
const SNC={};function mohalla(x,z,lim=330){let b=lim,m=null;for(const q of MOH){const d=Math.hypot(q.at[0]-x,q.at[1]-z);if(d<b)b=d,m=q}return m}
function streetName(r,x,z){const m=mohalla(x,z),k=r.n+(r.n=='Main Road'?z<24?'N':'S':'')+(m?m.n:'');return SNC[k]||(SNC[k]=(()=>{if(r.n=='Gali')return m?{n:m.n+' Gali',hi:m.hi+' गली'}:{n:'Gali',hi:'गली'};const q=r.n=='Main Road'?z<24?{n:'Patna Road',hi:'पटना रोड · NH 119D'}:{n:'Rajgir Main Road',hi:'राजगीर मेन रोड'}:{n:r.n,hi:r.hi};if(m&&!q.n.includes(m.n))q.a=m.n;return q})())}
