/* ============ FIELD: THE SHIPYARD AND THE WORKS ============ */
/* Replace the plain steel on the large hulls and fold the extra fittings into their parent's
   rigid mesh. Run before hanging the detachable parts, which have their own origins. */
function fleetSection(g, m, key) {
  g.traverse(o => {
    if (!o.isMesh) return;
    if (o.material === M.girder) o.material = m.joint;
    else if (o.material === M.dark) o.material = m.sec;
    else if (o.material === M.black) o.material = m.blk;
    else if (o.material === M.steel) o.material = m.pri;
  });
  rigWeld(g, m, 'shipyard/' + key);
}
function fleetCrawler(g, team, head, legs) {
  const m = fleetSkin(team,'army');
  for (const [l] of legs) {
    const s = Math.sign(l.position.x);
    mechPlate(l,m.pri,2.4,.52,1.03,s*1.14,.63,0,.89,.57).rotation.z = s*.42;
    mechDisc(l,m,s*2.4,1.03,0,.47);
    mechPlate(l,m.sec,.65,2.04,.8,s*2.47,-.1,0,.84,.64,s*.12);
    mechPlate(l,m.acc,.7,.32,.87,s*2.49,.32,0);
    box(l,m.joint,.51,.2,1.1,s*2.3,-2.19,.12);
  }
  for (const s of [-1,1]) {
    for(let j=0; j<(head?4:3); j++) {
      mechPlate(g,m.pri,1.58,1.37,1.52,s*1.94,3.41,1.64*j-(head?2.25:1.64),.8,.74,-s*.58,-.49);
    }
    mechPipe(g,MECH_BRASS,.105,[s*1.4,3.6,1.5],[s*1.18,4.33,.4],[s*1.31,4.21,-1.1],[s*1.2,3,-2.5]);
    if (head) mechPlate(g,m.acc,.64,1.3,2.96,s*2.0,2.22,4.33,.54,.44,s*.6,-.76);
  }
  if (head) {
    mechPlate(g,m.sec,3.7,.76,4.4,0,4.08,.25);
    fleetGlass(g,m,2.64,.56,3.61,3.12,-.52,3);
    mechGrille(g,m,2.1,.86,0,2.34,5.49,4,.42);
  } else mechPlate(g,m.joint,3.3,.75,2.9,0,3.96,-.13);
  fleetSection(g,m,head?'head':'segment');
}
function fleetCapital(g,team,key) {
  const m=fleetSkin(team,'navy'), carrier=key==='hive';
  const island=grp(g,carrier?21:0,carrier?11.14:9.35,carrier?-12:-18);
  mechPlate(island,m.sec,carrier?10:14,2.2,carrier?13:19,0,-1.22,0,1.13,1.09);
  mechPlate(island,m.pri,carrier?11:16,1.35,carrier?14:21,0,1.1,0,.78,.88);
  fleetGlass(island,m,carrier?8.6:12,1.33,0,carrier?6.42:9.52,.18,7);
  for (const s of [-1,1]) {
    const x=carrier?20:0;
    for (let j=0; j<6; j++) {
      const z=(j-2.5)*(carrier?10:14);
      mechPlate(g,j===4?m.acc:m.pri,carrier?4:6,5.6,carrier?9.7:13.68,s*(carrier?25.7:9.4),.13,z,.56,.86,-s*1.5,-1.48);
      mechPlate(g,m.sec,carrier?4.5:6,3.35,carrier?8.1:12.5,s*(x+2.25),carrier?-6.45:-7.55,z,.85,.82,s*.6,-1.8);
      box(g,m.joint,carrier?5:8,.53,1.6,s*(x+1.64),carrier?-8.24:-9.32,z);
      box(g,m.glass,.16,.56,3.9,s*(carrier?27.48:12),.05,z+.19);
      if (carrier) {
        box(g,m.blk,11.4,.98,7.3,s*x,4.34,z);
        for (let i=-2;i<=2;i++) box(g,m.pri,10,.27,.91,s*x,4.91,z+i*1.26,-.12);
      } else {
        mechPlate(g,m.sec,7.91,1.36,12.15,s*4.65,5.02,z,.91,.88);
        box(g,j%2?m.pri:m.joint,5.3,.48,8,s*4.65,5.78,z-.54);
      }
    }
    if (!carrier) {
      for (const z of [-18,-5,8]) {
        mechPlate(g,m.pri,7.4,4.42,12.46,s*15,.08,z,.63,.78,-s*.95,-2.31);
        box(g,m.acc,5.1,.44,1.15,s*14,2.4,z+.32);
      }
      mechPlate(g,m.pri,4.1,6.2,30,s*6.48,-.46,46,.64,.67,-s*1.52,1);
      mechPipe(g,MECH_BRASS,.32,[s*9,-3,-32],[s*9,-5.4,6],[s*9,-4.38,14],[s*8,-3,35]);
      mechMark(g,'07',6.6,s*18.1,-1,-4,s*Z);
    } else {
      mechPlate(g,m.sec,4.6,5.6,19,s*17.5,-.32,35,.75,.63,1.46*s,1.32);
      mechPlate(g,m.acc,1.4,7.6,12,s*25.1,6.9,-25,.51,.43,s*3,-4);
      box(g,m.joint,1.13,1.1,43,s*10,1.78,-4);
      for (const z of [-24,-4,16]) box(g,m.acc,1.26,1.21,1.56,s*10,1.78,z);
      mechMark(g,'32',5.23,s*20,4.32,32,0,-Z);
    }
    for(const z of [-4.5,0,4.5]) box(island,m.glass,.19,.8,3.4,s*(carrier?5.27:7.43),0,z);
  }
  fleetSection(g,m,key);
}
function fleetModule(g,team,gun) {
  const m=fleetSkin(team,'navy');
  if(gun){
    for(const s of [-1,1]) {
      mechPlate(g,m.pri,1.54,2.3,3.1,s*1.9,.03,-.18,1.2,1.2);
      mechDisc(g,m,s*2.69,-.14,-.18,.74,s*Z);
    }
    box(g,m.lamp,1.41,.31,.32,0,.46,2.46);
  } else {
    for(let i=0;i<10;i++) {
      const a=i*TAU/10;
      box(g,i%3?m.pri:m.acc,1.92,.84,8.6,-Math.sin(a)*3.84,Math.cos(a)*3.84,-1,0,0,a);
    }
    for(const z of [-5,1.32]) cyl(g,m.joint,4.43,4.43,.77,0,0,z,Z,0,0,16);
    cyl(g,m.acc,3.62,3.62,.64,0,0,-7.36,Z,0,0,16);
  }
  fleetSection(g,m,gun?'chin':'engine');
}
function fleetDrop(g, team) {
  const m=fleetSkin(team,'air');
  fleetGlass(g,m,5.4,1.27,3.37,8.66,-.48,4);
  mechPlate(g,m.pri,9.4,3.4,9.4,0,-.05,7.82,.77,.78,0,-.77);
  mechGrille(g,m,5,1.42,0,-.24,12.22,4);
  for(const s of [-1,1]){
    mechPlate(g,m.acc,.66,5.8,6,s*3.12,4.1,-7.2,.33,.42,s*1.86,-3.6);
    for(const z of [-6,0]) {
      cyl(g,m.pri,2.58,2.7,2.1,s*11,.6,z,0,0,0,12);
      cyl(g,m.joint,2.46,2.52,.45,s*11,2.61,z,0,0,0,12);
      cyl(g,m.blk,2.14,2.14,.46,s*11,2.64,z,0,0,0,12);
      for(let i=0;i<5;i++) box(g,m.sec,.14,.22,4.18,s*11,2.9,z,0,i*PI/5);
    }
    for(let i=-2;i<=2;i++) mechPlate(g,m.pri,1.42,4,3.79,s*4,.04,i*4,.81,.77,-s*.33,-.54);
    mechPipe(g,MECH_BRASS,.18,[s*4,-1.54,-10],[s*4.5,-1.84,1],[s*4.42,-1.8,7],[s*3,-1.3,10]);
    mechMark(g,'54',2.93,s*4.75,0,3.9,s*Z);
  }
  /* The cabin doubles as the livery in scripted arrivals. Leave its material intact. */
  rigWeld(g,m,'shipyard/drop');
}

/* Machinery is attached to the building so it goes with the wreck. Keep the doors and their
   signals clear for the factory's assembly cycle. */
function fleetSite(g,team,key) {
  const m=fleetSkin(team,'works');
  const shed={fab:[26,12,20,-2],hq:[22,10,15,0],bunker:[16.2,6.4,13.6,0],depot:[17,8,12,0]}[key];
  if(shed){
    const [w,h,d,z]=shed, front=z+d*.5;
    for(const s of [-1,1]){
      for(let j=-2;j<=2;j++){
        const x=s*(w*.5-.12), p=z+d*.23*j;
        mechPlate(g,m.sec,1.33,h,1.12,x,h*.5,p,.69,.9,-.27*s);
        box(g,m.acc,1.46,.92,1.16,x,1.3,p);
      }
      for(const y of [h*.59,h*.8]) box(g,m.joint,.7,.42,d,s*w*.5,y,z);
      mechPlate(g,m.pri,2.12,h,1.36,s*(w*.5-1),h*.5,front,.82,.71,0,-.34);
      box(g,m.joint,2.36,1.08,1.5,s*(w*.5-1),1,front);
      box(g,m.lamp,1.16,.25,.85,s*(w*.5-1),h-.91,front+.24);
      mechGrille(g,m,3.63,2.08,s*w*.51,h*.4,z+1.93,6,0,s*Z);
      mechPipe(g,MECH_BRASS,.18,[s*(w*.5+1),.2,z-d*.29],[s*(w*.5+1),h*.75,z-d*.29],[s*(w*.5+1),h*.89,z],[s*(w*.5+1),h*.89,z+d*.43],[s*w*.45,h*.88,front]);
    }
    if(key==='fab'){
      mechMark(g,'04',4.5,9.56,7.4,8.12);
      for(const s of [-1,1]) {
        box(g,m.sec,1.6,1.6,1.6,s*10,1,12);
        for(let j=0;j<5;j++) box(g,m.acc,.28,.09,.94,s*5.45,.56,10+j*2.38);
        box(g,m.acc,5,.47,.9,s*8.47,12.6,12,-.02,0,s*.79);
      }
      for(const [x,h] of [[-9,24],[-5,20]]){
        for(const y of [h-.5,h-3.46,h-4.33]) cyl(g,m.joint,1.86,1.92,.45,x,y,-9,0,0,0,12);
        box(g,m.lamp,.5,.7,.5,x,h+.22,-7.51);
      }
      for(let i=-4;i<=4;i++) box(g,m.joint,.16,.19,11.65,i*1.1,.56,15);
      mechPipe(g,m.acc,.48,[9,10,-6],[13.71,10,-6],[16.5,9.7,-6],[16.5,7.5,-4]);
    }else{
      const depot=key==='depot', doorX=depot?-3:0;
      mechPlate(g,m.sec,w*.59,.65,2.16,doorX,h*.76,front+.3,.91,.86);
      box(g,M.white,3,.22,.4,doorX,h*.76-.39,front+1.11);
      if(key!=='bunker'){
        for(let j=0;j<8;j++) box(g,m.joint,depot?5.8:4.8,.34,.14,doorX,.65+.56*j,front+.22);
        mechMark(g,depot?'12':'01',3.2,doorX,3.18,front+.32);
      }else fleetGlass(g,m,8.8,.63,4,6.64,-.19,6);
      mechPlate(g,m.pri,5,1.52,4,3.31,h+1.13,-2.18);
      mechGrille(g,m,3.66,.9,3.32,h+1.08,-.18);
    }
  }else if(key==='gen'||key==='fuel'){
    const fuel=key==='fuel', r=fuel?5.52:4.55;
    for(const y of fuel?[.8,8.7]:[3.3,10.46]) cyl(g,m.joint,r+.17,r+.17,.44,0,y,0,0,0,0,18);
    for(let i=0;i<8;i++){
      const a=i*PI/4+.36, x=Math.sin(a)*r, z=Math.cos(a)*r;
      mechPlate(g,i%2?m.pri:m.sec,fuel?.36:1.2,fuel?8.6:10,fuel?.43:1.56,x,fuel?4.5:5.2,z,.75,.68).rotation.y=a;
      if(!fuel) box(g,m.acc,1.31,1.1,1.76,x,2.63,z,0,a);
    }
    mechPipe(g,MECH_BRASS,.28,[0,1,r+.4],[0,8,r+.4],[.2,10.24,r-.28],[.6,11,2.2],[.6,10.5,1]);
    cyl(g,m.blk,fuel?1.56:3,fuel?1.6:3,.32,0,fuel?10.83:12.32,0,0,0,0,18);
    if(fuel) mechMark(g,'08',3,3.5,5,4.24,.66);
  }else if(key==='comm'){
    for(let i=0;i<5;i++) for(const s of [-1,1]){
      box(g,m.pri,.22,6.09,.22,s*1.71,5.5+i*5,0,(i%2?1:-1)*.59);
      box(g,m.pri,.22,6.09,.22,0,5.5+i*5,s*1.71,0,0,(i%2?1:-1)*.59);
    }
    for(const y of [3,18,28]){
      box(g,m.sec,5.41,.54,5.41,0,y,0);
      box(g,m.acc,5.46,.21,5.46,0,y+.13,0);
    }
    mechPlate(g,m.pri,7.6,3.2,7.6,0,1.61,0,.63,.64);
    mechGrille(g,m,3.33,1.72,0,1.7,3.19,5,-.4);
    for(const s of [-1,1]) box(g,m.lamp,.55,.66,.55,1.71*s,30,1.71*s);
  }else if(key==='hab'){
    for(const s of [-1,1]){
      for(let i=-2;i<=2;i++) cyl(g,m.joint,4.32,4.32,.38,s*4.6,0,i*2.88,Z,0,0,14);
      mechPlate(g,m.sec,5.32,3.26,1.22,s*4.6,1.6,6.29,.73,.79);
      fleetGlass(grp(g,s*4.6,0,0),m,3.8,.71,2.42,6.91,0,3);
    }
  }else if(key==='arty'){
    for(let i=0;i<8;i++){
      const a=i*TAU/8;
      mechPlate(g,m.pri,2.86,2.22,2.61,Math.sin(a)*4.2,1.11,Math.cos(a)*4.2,.66,.4,0,-.61).rotation.y=a;
    }
    for(const s of [-1,1]) mechDisc(g,m,s*2.42,3.42,0,1.44,s*Z);
  }else if(key==='wreck'){
    for(let i=-2;i<=2;i++) box(g,m.pri,9.22,.64,.41,-.77,4.08-i*.54,i*4.24,.12,0,.2);
    for(const s of [-1,1]) mechPlate(g,m.acc,.73,4.6,4.7,s*2.86,5.7,-7,.72,.4,s*2,-2);
    mechGrille(g,m,4.7,1.39,0,1.79,10.92,6,.12);
  }else return;
  fleetSection(g,m,'site/'+key);
}

function fleetHangar(hb) {
  const m = fleetSkin(0,'works'), deck = grp(hb,0,0,0,0,PI);
  for (const s of [-1,1]) {
    for(let j=0;j<5;j++){
      const z=27-j*13.5;
      mechPlate(deck,m.joint,4,39,4,s*48,19.5,z,.78,.72,-s*1.23);
      mechPlate(deck,m.acc,4.45,9,4.6,s*48,4.5,z,.83,.91);
    }
    mechPlate(deck,m.sec,6,34,6,s*28,17,31,.78,.84);
    for(const y of [10,22]) mechGrille(deck,m,11,6,s*39,y,31.12,7);
    box(deck,m.joint,36,2,7,s*29,34,31);
    for(const x of [17,28,40]) box(deck,M.white,6,.61,.6,s*x,33,34);
    mechMark(deck,s>0?'03':'02',10,s*38,29.4,31.26);
  }
  rigWeld(deck,m,'shipyard/hangar');
}
