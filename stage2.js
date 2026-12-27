// Stage 2: swinging balls, sliding pads, a zip line with things to dodge, and a hand-over-hand ladder.
export const C2={end:107,top:0,btn:104.2,a0:8,a1:30,edge:33.5,d3:51,zip0:55.2,zip1:88.5,zy0:3.35,zy1:2.95,d4:84,mount:89.7,bar0:91.2,bn:12,bs:.8,by:2.75,d5:100.9,limit:45};
export const OB2=['ふりこ玉','すべる足場','ジップライン','うでわたり','ゴール'];
const BALLS=[[12.4,2.0,.3],[17.0,2.35,2.1],[21.6,2.7,4.0],[26.2,3.0,1.2]],BL=5.2,BA=.62,BY0=6.1; // x, speed, phase
const MP=[[38.1,2.1,1.25,.4],[42.7,2.4,1.5,2.6],[47.3,2.6,1.75,4.4]]; // x, reach, speed, phase
const BLK=[[61,1],[64.8,-1],[68.4,0],[72,-1],[75,1],[78.2,0]]; // x, side (1 right, -1 left, 0 low)
const ballA=(i,t)=>BA*Math.sin(t*BALLS[i][1]+BALLS[i][2]),ballZ=(i,t)=>BL*Math.sin(ballA(i,t)),padZ=(i,t)=>i>2?0:MP[i][1]*Math.sin(t*MP[i][2]+MP[i][3]);
const barX=i=>C2.bar0+i*C2.bs,zipY=x=>C2.zy0+(C2.zy1-C2.zy0)*(x-C2.zip0)/(C2.zip1-C2.zip0);
export const S2G={BALLS,MP,BLK,ballZ,padZ,barX,zipY};
export function buildStage2(k){const{T,V,mesh,deck,stripe,gate,truss,led,sign,G,L,MT,box,cyl,geo,WY,NAVY,TEAL,YEL,WHT,COR}=k;
 mesh(()=>{deck(-6,C2.a0);stripe(C2.a0-1.2,C2.a0);deck(C2.a1,34);stripe(32.8,34);deck(C2.d3,56);stripe(54.8,56);deck(C2.d4,90.2);stripe(C2.d4,C2.d4+1);stripe(89,90.2);deck(C2.d5,C2.end);stripe(C2.d5,C2.d5+.8);
  // narrow bridge under the balls
  box(C2.a0,C2.a1,-.3,0,-.42,.42,'#4a5c7c',MT.pave);for(const s of[-1,1])led(C2.a0,C2.a1,-.12,-.06,s*.42,s*.45,'#ffb02e');for(let x=10;x<30;x+=4.6)truss(V(x,WY-.4,0),V(x,-.3,0),.34,'#5d6777');
  for(const[x]of BALLS){for(const s of[-1,1])truss(V(x,WY-.4,s*4.4),V(x,BY0+.3,s*4.4),.4);truss(V(x,BY0+.3,-4.4),V(x,BY0+.3,4.4),.4);led(x-.25,x-.2,BY0+.02,BY0+.1,-4.2,4.2,'#ffb02e');box(x-.5,x+.5,.001,.012,-.42,.42,COR,MT.haz,'b')}
  // rails the pads slide on
  for(const[x,r]of MP){for(const o of[-.45,.45])cyl(V(x+o,-1.05,-r-1.5),V(x+o,-1.05,r+1.5),.07,'#8a96a8',10,G);for(const s of[-1,1]){truss(V(x,WY-.4,s*(r+1.4)),V(x,-1.05,s*(r+1.4)),.4,'#5d6777');box(x-.7,x+.7,-1.25,-.85,s*(r+1.35),s*(r+1.6),NAVY,G)}}
  // zip line
  for(const x of[C2.zip0-.4,C2.zip1+.2]){for(const s of[-1,1])truss(V(x,WY-.4,s*2.6),V(x,zipY(x)+1.25,s*2.6),.4);truss(V(x,zipY(x)+1.25,-2.6),V(x,zipY(x)+1.25,2.6),.4)}
  cyl(V(C2.zip0-.4,zipY(C2.zip0-.4)+.95,0),V(C2.zip1+.2,zipY(C2.zip1+.2)+.95,0),.028,'#d5dbe4',8,G);
  for(const[x,s]of BLK){if(s){const z0=s*.1,z1=s*1.75;box(x-.28,x+.28,.1,2.6,z0,z1,COR,G);for(const y of[.5,1.2,1.9])led(x-.3,x-.28,y,y+.1,z0+s*.12,z1-s*.12,'#ffd9c9');truss(V(x,WY-.4,s*1.0),V(x,.1,s*1.0),.4,'#5d6777')}else{box(x-.3,x+.3,.55,1.32,-1.75,1.75,YEL,MT.haz);led(x-.32,x-.3,1.2,1.27,-1.7,1.7,'#fff0b0');for(const z of[-1.4,1.4])truss(V(x,WY-.4,z),V(x,.55,z),.34,'#5d6777')}}
  // ladder in the air
  {const x0=C2.bar0-.8,x1=barX(C2.bn-1)+.8;for(const s of[-1,1]){cyl(V(x0,C2.by,s*.78),V(x1,C2.by,s*.78),.05,WHT,10,G);for(const x of[x0,(x0+x1)/2,x1]){cyl(V(x,C2.by,s*.78),V(x,C2.by+1.3,s*1.6),.03,'#7f8a99',6,G);truss(V(x,WY-.4,s*2.3),V(x,C2.by+1.5,s*2.3),.36)}}for(const x of[x0,(x0+x1)/2,x1]){truss(V(x,C2.by+1.4,-2.3),V(x,C2.by+1.4,2.3),.36);led(x-.21,x-.17,C2.by+1.2,C2.by+1.27,-2,2,'#2be0cc')}for(let i=0;i<C2.bn;i++)cyl(V(barX(i),C2.by,-.78),V(barX(i),C2.by,.78),.024,'#cfd6df',10,G)}
  gate(7.2,5,3.3);gate(C2.end-.6,4.6,2.6,'#ff5a7a')});sign('2nd ステージ',6.8,5.75);
 const balls=BALLS.map(([x],i)=>{const m=mesh(()=>{cyl(V(0,0,0),V(0,-BL+.7,0),.045,'#9aa5b5',10,G);const g=new T.SphereGeometry(.78,32,22);g.translate(0,-BL,0);geo(g,i%2?TEAL:COR,G);for(const y of[-.3,.3]){const r=new T.TorusGeometry(.735,.035,8,36);r.rotateX(Math.PI/2);r.translate(0,-BL+y,0);geo(r,'#ffffff',G)}const e=new T.TorusGeometry(.79,.03,6,36);e.rotateX(Math.PI/2);e.translate(0,-BL,0);geo(e,'#ffe0a0',L)});m.position.set(x,BY0,0);return m});
 const pads=MP.map(([x],i)=>{const m=mesh(()=>{const g=new T.CylinderGeometry(1.15,1.08,.3,36);g.translate(0,-.15,0);geo(g,[YEL,COR,TEAL][i],G);const d=new T.CylinderGeometry(.8,.8,.012,32);d.translate(0,.006,0);geo(d,WHT,G);const r=new T.TorusGeometry(1.15,.05,8,40);r.rotateX(Math.PI/2);geo(r,'#ffffff',G);box(-.6,.6,-.98,-.3,-.35,.35,NAVY,G)});m.position.x=x;return m});
 const lit=mesh(()=>{const r=new T.TorusGeometry(1.0,.045,8,40);r.rotateX(Math.PI/2);geo(r,'#2be0cc',L)},false);
 const tro=mesh(()=>{cyl(V(0,0,-.34),V(0,0,.34),.024,WHT,12,G);for(const s of[-1,1])cyl(V(0,0,s*.32),V(0,.9,0),.016,'#e0a020',8,G);box(-.12,.12,.86,1.02,-.05,.05,COR,G)});
 const mark=mesh(()=>{const g=new T.CylinderGeometry(.05,.05,.30,14);g.rotateX(Math.PI/2);geo(g,'#ffd23c',L)},false);
 const btn=mesh(()=>{cyl(V(0,-1.02,0),V(0,-.08,0),.2,WHT,20,G);cyl(V(0,-.08,0),V(0,0,0),.27,NAVY,24,G)});btn.position.set(C2.btn,1.02,0);const cap=mesh(()=>{const g=new T.SphereGeometry(.19,24,12,0,6.283,0,1.57);g.scale(1,.75,1);geo(g,'#ff2d2d',L)});cap.position.copy(btn.position);
 const S={balls,pads,lit,tro,mark,cap,sway:0,zx:C2.zip0};S.reset=()=>{cap.position.y=1.02;S.zx=C2.zip0;S.sway=0;mark.visible=false;lit.visible=false};S.reset();
 S.update=t=>{balls.forEach((m,i)=>{m.rotation.x=-ballA(i,t)});pads.forEach((m,i)=>{m.position.z=padZ(i,t);m.position.y=0});tro.position.set(S.zx,zipY(S.zx)+.95-.95*Math.cos(S.sway),0);tro.rotation.x=-S.sway;tro.position.y=zipY(S.zx)+.95;tro.position.y-=.95*Math.cos(S.sway);tro.position.z=.95*Math.sin(S.sway)};
 S.handle=()=>V(tro.position.x,tro.position.y,tro.position.z);return S}

export function playStage2({G,W,hud,V,lerp,clamp,POSE,runPose,sm,log,fall,obs,crowd,chip,GR,VY,film}){const S=W.S2,X={};const st=(p,s)=>{p.st=s;p.q=0};
 X.reset=p=>{Object.assign(p,{s2:{pad:-1,sw:0,swT:0,tk:0,zv:0,i:0,seq:[],L:0,R:0,grip:1,mv:9,hand:0,stun:0}});const q=p.s2.seq;for(let i=0;i<C2.bn;i++){let d=Math.random()<.5?-1:1;if(i>1&&q[i-1]===d&&q[i-2]===d)d=-d;q.push(d)}};
 const goodJump=(p,t)=>{const n=p.s2.pad+1;return n>2?Math.abs(p.z)<1.55:Math.abs(p.z-padZ(n,t+2*VY/GR))<.80};X.goodJump=goodJump;
 // land after letting go of the zip line
 const zipLand=p=>{let y=p.y,v=.4,x=p.x;while(y>0&&x<120){v-=GR/60;y+=v/60;x+=p.s2.zv/60}return x};
 X.sim=(p,dt,t)=>{const s=p.s2;
  if(p.st==='run'){const slow=p.x>C2.end-6?4.2:6.3;p.vx=lerp(p.vx,slow,1-Math.exp(-dt*7));p.x+=p.vx*dt;p.z*=Math.exp(-dt*4);
   if(p.x>=C2.a0&&p.x<C2.a1){st(p,'pend');return}if(p.x>=C2.a1&&p.x<34){obs(1);if(p.x>=C2.edge){p.x=C2.edge;p.vx=0;s.pad=-1;st(p,'ride')}return}if(p.x>=C2.d3&&p.x<56){obs(2);if(p.x>=54.7){p.x=54.7;p.vx=0;st(p,'zw')}return}if(p.x>=C2.d4&&p.x<90.2){obs(3);if(p.x>=C2.mount){p.x0=p.x;p.vx=0;st(p,'mb');log('jump')}return}if(p.x>=C2.btn-.86){p.x=C2.btn-.86;p.vx=0;st(p,'button')}return}
  if(p.st==='pend'){p.vx=lerp(p.vx,G.hold?0:4.7,1-Math.exp(-dt*(G.hold?18:8)));p.x+=p.vx*dt;p.z*=Math.exp(-dt*6);if(G.hold!==s.h){s.h=G.hold;if(G.hold)log('bal')}for(let i=0;i<4;i++){const z=ballZ(i,t);if(Math.abs(p.x-BALLS[i][0])<.82&&Math.abs(z)<.98){const d=Math.sign(z-ballZ(i,t-.03))||1;p.vz=d*4.2;p.vy=1.6;p.vx=.5;log('land');fall(0,'ふりこ玉にはじかれた');return}}if(p.x>=C2.a1)st(p,'run');return}
  if(p.st==='ride'){if(s.pad>=0){p.z=padZ(s.pad,t)+s.oz;p.x=lerp(p.x,MP[s.pad][0],1-Math.exp(-dt*9))}else p.z*=Math.exp(-dt*6);return}
  if(p.st==='hop'){p.x+=4.6/(2*VY/GR)*dt;p.vy-=GR*dt;p.y+=p.vy*dt;if(p.vy<0&&p.y<=0&&p.y>-.35){const n=s.pad+1;if(n>2){if(Math.abs(p.z)<1.8){p.y=0;p.land=0;log('land');crowd(.6);p.vx=4;st(p,'run');return}}else{const z=padZ(n,t);if(Math.abs(p.z-z)<1.02){s.pad=n;s.oz=clamp(p.z-z,-.7,.7);p.y=0;p.land=0;log('land');st(p,'ride');return}s.off=p.z-z}}if(p.y<-.35){p.vx=5;fall(1,s.off>0?'足場が左にずれていた':'足場が右にずれていた')}return}
  if(p.st==='zw')return;
  if(p.st==='zj'){const k=Math.min(1,p.q/.42);p.x=lerp(54.7,C2.zip0-.02,sm(0,1,k));p.y=lerp(0,zipY(C2.zip0)-1.80,k)+.12*Math.sin(Math.PI*k);if(k>=1){st(p,'zip');s.zv=3.4;S.zx=C2.zip0+.4;log('grab');crowd(.7)}return}
  if(p.st==='zip'){s.zv=Math.min(7.9,s.zv+dt*3.2);S.zx+=s.zv*dt;s.swT-=dt;s.tk=Math.max(0,s.tk-dt);const tg=s.swT>0?s.dir:0;s.sw=lerp(s.sw,tg,1-Math.exp(-dt*(tg?13:7)));S.sway=s.sw*1.02;const a=S.sway;p.x=S.zx-.42;p.y=zipY(S.zx)+.95-.95*Math.cos(a)-1.80;p.z=.95*Math.sin(a);
   for(const[bx,sd]of BLK)if(Math.abs(p.x-bx)<.42){const hit=sd?s.sw*sd>-.45:s.tk<=0;if(hit){p.vx=1;p.vy=1;p.vz=sd?-sd*2:0;log('land');fall(2,sd?(sd>0?'左によけられなかった':'右によけられなかった'):'足を上げられなかった');return}}
   if(p.q-(s.wh||-9)>.9){s.wh=p.q;log('swing')}if(S.zx>=C2.zip1-.3)drop(p);return}
  if(p.st==='zf'){p.x+=p.vx*dt;p.z*=Math.exp(-dt*3);p.vy-=GR*dt;p.y+=p.vy*dt;if(p.vy<0&&p.y<=0){if(p.x>=C2.d4-.3&&p.y>-.4){p.y=0;p.x=Math.max(p.x,C2.d4+.05);p.land=0;p.vx=4;log('land');crowd(.8);st(p,'run')}else if(p.y<-.4)fall(2,'離すのが早かった')}return}
  if(p.st==='mb'){const k=Math.min(1,p.q/.45);p.x=lerp(p.x0,barX(0)-.42,sm(0,1,k));p.y=lerp(0,C2.by-1.80,k)+.1*Math.sin(Math.PI*k);if(k>=1){s.i=0;s.L=s.R=0;s.pL=s.pR=0;s.grip=1;s.mv=9;st(p,'bars');log('grab')}return}
  if(p.st==='bars'){s.mv+=dt;s.stun=Math.max(0,s.stun-dt);s.grip-=dt*.27;const k=sm(0,.22,s.mv);s.hL=lerp(s.pL,s.L,k);s.hR=lerp(s.pR,s.R,k);const lead=Math.max(s.hL,s.hR);p.x=lerp(p.x,barX(0)+lead*C2.bs-.42,1-Math.exp(-dt*16));p.y=C2.by-1.80-.05*Math.sin(Math.PI*Math.min(1,s.mv/.3));p.z=lerp(p.z,(s.hand||0)*.07,1-Math.exp(-dt*8));if(s.buf&&s.mv>=.2&&s.stun<=0){const b=s.buf;s.buf=0;grab(p,b)}if(s.grip<=0){p.vy=0;p.vx=.6;log('slip');fall(3,s.miss?'左右をまちがえて、力つきた':'手を出すのが遅くて、力つきた');return}if(s.i>=C2.bn-1&&s.mv>.26){p.x0=p.x;st(p,'mo');log('swing')}return}
  if(p.st==='mo'){const k=Math.min(1,p.q/.55);p.x=lerp(p.x0,C2.d5+.6,k);p.y=(C2.by-1.80)*(1-k*k)+.12*Math.sin(Math.PI*k);p.z*=Math.exp(-dt*6);if(k>=1){p.y=0;p.land=0;p.vx=4;log('land');st(p,'run');obs(4);crowd(1)}}};
 const drop=p=>{const s=p.s2;p.vx=s.zv;p.vy=.4;st(p,'zf');log('jump')};
 const grab=(p,d)=>{const s=p.s2;if(s.i>=C2.bn-1)return;if(s.seq[s.i]===d){s.i++;s.pL=s.hL??s.L;s.pR=s.hR??s.R;if(d<0){s.L=s.i;s.R=Math.max(s.R,s.i-1)}else{s.R=s.i;s.L=Math.max(s.L,s.i-1)}s.mv=0;s.hand=d;s.grip=Math.min(1,s.grip+.07);p.kick=.5;log('grab')}else{s.grip-=.22;s.stun=.28;s.miss=1;p.shake=.35;log('slip')}};
 X.press=(p,side)=>{const s=p.s2;if(p.st==='ride'){s.off=0;p.vy=VY;st(p,'hop');log('jump')}else if(p.st==='zw'){st(p,'zj');log('jump')}else if(p.st==='zip'&&p.x>79.4)drop(p);else if(p.st==='bars'&&side){if(s.mv<.2||s.stun>0)s.buf=s.stun>0?0:side;else grab(p,side)}};
 X.swipe=(p,d)=>{const s=p.s2;if(p.st!=='zip')return;if(d==='up'){if(s.tk<=0){s.tk=.62;log('bal')}}else{s.dir=d;s.swT=.56;log('bal')}};
 const pin=(l,k,w,x,y,z)=>({limb:l,k,w,p:V(x,y,z)});
 X.look=(p,m,run,t)=>{const s=p.s2;
  if(p.st==='run'){run(Math.max(2.5,p.vx),.24);m.tag='run';m.cp=p.x>C2.d4&&p.x<90.2?2:-10}
  else if(p.st==='pend'){if(p.vx>.6){run(p.vx*.85,.16);m.tag='run'}else{m.pose=runPose(.12+.015*Math.sin(t*4),{l:.12});m.tag='brake'}m.cp=-6}
  else if(p.st==='ride'){m.pose=runPose(.1+.02*Math.sin(t*3),{l:.12});m.cp=-17;m.cy=0}
  else if(p.st==='hop'){m.pose=p.vy>1?POSE.leap:p.vy>-2.5?POSE.leap2:POSE.land;m.cp=-24;m.tag='j'+(p.vy>1?1:p.vy>-2.5?2:3)}
  else if(p.st==='zw'){m.pose=runPose(.1+.02*Math.sin(t*3),{l:.1});m.cp=3}
  else if(p.st==='zj'||p.st==='mb'){const z=p.st==='zj',x=z?C2.zip0+.4:barX(0),y=z?zipY(x):C2.by;m.pose=POSE.fly;m.cp=8;const w=sm(.15,.4,p.q);m.pins=[pin('wL','bar',w,x,y,-.24),pin('wR','bar',w,x,y,.24)]}
  else if(p.st==='zip'){const h=S.handle(),a=S.sway,c=Math.cos(a)*.25,d=Math.sin(a)*.25;m.pose=(s.tk>0?POSE.tuck:POSE.hang).slice();m.pose[0]=-.18;m.pins=[pin('wL','bar',1,h.x,h.y+d,h.z-c),pin('wR','bar',1,h.x,h.y-d,h.z+c)];m.cp=p.x>79?-14:-3;m.ro=-s.sw*20;m.tag=s.tk>0?'tuck':'zip';m.fov=(s.zv-3)*1.4}
  else if(p.st==='zf'){m.pose=p.vy>-1?POSE.leap2:POSE.land;m.cp=-20;m.tag='zf'+(p.vy>-1?1:0)}
  else if(p.st==='bars'){const y=C2.by,lf=Math.sin(Math.PI*sm(0,.22,s.mv))*.10,hx=(h,o)=>barX(0)+h*C2.bs;m.pose=POSE.hang.slice();m.pose[0]=-.12;m.pose[1]=(s.hand||0)*.07*Math.sin(Math.PI*Math.min(1,s.mv/.4));m.pins=[pin('wL','bar',1,hx(s.hL??0),y+(s.L!==s.pL?lf:0),-.26),pin('wR','bar',1,hx(s.hR??0),y+(s.R!==s.pR?lf:0),.26)];m.cp=11;m.ro=(s.hand||0)*4*Math.exp(-s.mv*4);m.tag='bars'}
  else if(p.st==='mo'){m.pose=p.q<.3?POSE.leap2:POSE.land;m.cp=-18;m.tag='mo'+(p.q<.3?0:1)}
  else return false;return true};
 X.world=(p,t)=>{if(p.st!=='zip'&&p.st!=='zf')S.zx=C2.zip0+.4,S.sway=0;if(p.st==='ride'&&p.s2.pad<2){S.lit.visible=true;const n=p.s2.pad+1;S.lit.position.set(MP[n][0],.05,padZ(n,t));S.lit.scale.setScalar(goodJump(p,t)?1.05:.45)}else S.lit.visible=false;const b=p.st==='bars'&&p.s2.i<C2.bn-1;S.mark.visible=b;if(b)S.mark.position.set(barX(p.s2.i+1),C2.by,p.s2.seq[p.s2.i]*.27)};
 X.draw=(p,t,c,H,h)=>{const g=h.g,u=h.u,s=p.s2,by=H*.80,pul=1+.10*Math.sin(t*16);
  if(p.st==='pend'){chip(G.hold?'離すと進む':'長押しで止まる',c,by,G.hold?'#ffd23c':'#fff',26)}
  if(p.st==='ride'){const ok=goodJump(p,t);if(ok){g.beginPath();g.arc(c,by,44*u*pul,0,7);g.fillStyle='rgba(43,224,204,.85)';g.fill();g.lineWidth=4*u;g.strokeStyle='#fff';g.stroke();h.txt('タップ',c,by,22,{s:0,c:'#04211e'})}else chip('次の足場と、並ぶのを待つ',c,by,'#fff',22)}
  if(p.st==='zw')chip('タップで、飛び出す',c,by,'#2be0cc',28);
  if(p.st==='zip'){const ok=p.x>79.4&&zipLand(p)>=C2.d4-.2;if(ok)chip('タップではなす！',c,by,'#ffe14a',34*pul);else{const n=BLK.find(b=>b[0]>p.x-.3);if(n&&n[0]-p.x<5.2){const d=n[1]===0?'up':n[1]>0?'left':'right',x=c+(d==='left'?-96:d==='right'?96:0)*u;h.glyph(d,x+(d==='up'?0:(d==='left'?-1:1)*7*Math.sin(t*18)*u),H*.72+(d==='up'?Math.sin(t*18)*6*u:0),38*u,'#ffd23c');chip(d==='up'?'上にスワイプ':d==='left'?'左にスワイプ':'右にスワイプ',c,by+14*u,'#fff',22)}}}
  if(p.st==='bars'){const x0=60*u,w=h.W-120*u,yy=H*.93,f=clamp(s.grip,0,1);g.beginPath();g.roundRect(x0,yy-9*u,w,18*u,9*u);g.fillStyle='rgba(12,14,22,.75)';g.fill();if(f>.04){g.beginPath();g.roundRect(x0,yy-9*u,Math.max(18*u,w*f),18*u,9*u);g.fillStyle=f<.35?'#ff5a4a':'#2be0cc';g.fill()}h.txt('にぎる力',c,yy-22*u,14,{s:4,w:800});
   if(s.i<C2.bn-1){for(const d of[-1,1]){const on=s.seq[s.i]===d,x=c+d*98*u,y=H*.76;g.beginPath();g.arc(x,y,(on?50*pul:38)*u,0,7);g.fillStyle=s.stun>0&&!on?'rgba(255,90,74,.8)':on?'rgba(255,210,60,.92)':'rgba(14,18,30,.45)';g.fill();g.lineWidth=(on?4:2)*u;g.strokeStyle=on?'#fff':'rgba(255,255,255,.4)';g.stroke();h.txt(d<0?'左':'右',x,y,on?30:20,{s:0,c:on?'#20180a':'rgba(255,255,255,.6)'})}const nx=s.seq[s.i+1];if(s.i+1<C2.bn-1&&nx)h.txt(`次は${nx<0?'左':'右'}`,c,H*.67,18,{s:5,w:800})}}};
 X.hint='長押しで止まる。離すと進む';
 X.bot=(p,e,t)=>{const s=p.s2,r=()=>(Math.random()+Math.random()-1)*e;
  if(p.st==='pend'){let stop=false;for(let i=0;i<4;i++){const d=BALLS[i][0]-p.x;if(d>.9&&d<1.75){s.bg??=[];const a=(d-.9)/4.7+.06,b=(d+.9)/4.7+.12+(p.vx<3?.14:0);let ok=true;const er=s.be??=r();for(let q=a;q<b+.02;q+=.03)if(Math.abs(ballZ(i,t+q+er))<1.08)ok=false;if(!ok)stop=true;else if(p.vx<.5)s.be=undefined}}G.hold=stop}
  else if(p.st==='ride'){G.hold=false;if(p.q>.25){const er=s.be2??=r();if(goodJump(p,t+er)&&(s.pad>1||Math.abs(p.z-padZ(s.pad+1,t+er+.733))<.6)){s.be2=undefined;X.press(p,0)}}}
  else if(p.st==='zw'&&p.q>.3)X.press(p,0);
  else if(p.st==='zip'){const n=BLK.find(b=>b[0]>p.x-.4);if(n){if(s.bn!==n[0]){s.bn=n[0];s.bt=n[0]-s.zv*(.27+r()*1.3)}if(p.x>=s.bt&&n[0]-p.x<2.8){s.bt=1e9;X.swipe(p,n[1]===0?'up':-n[1])}}else if(p.x>79.4&&zipLand(p)>=C2.d4+.4+r()*8)X.press(p,0)}
  else if(p.st==='bars'){if((s.bb=(s.bb??.2)-1/60)<0&&!s.stun){s.bb=.33+e*1.5+r();X.press(p,Math.random()<e*.5?-s.seq[s.i]:s.seq[s.i])}}
  else if(p.st==='button'&&p.q>.25)G.key('tap',true)};
 return X}
