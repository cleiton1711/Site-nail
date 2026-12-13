<<<<<<< HEAD
const $=s=>document.querySelector(s), clamp=v=>Math.min(1,Math.max(0,v)), faixa=(p,a,b)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)};
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* serviços */
const S=[['fibra-vidro','Fibra de vidro','Construção personalizada, com estrutura delicada e acabamento pensado para valorizar suas mãos.','alongamento em fibra de vidro'],
['molde-f1','Molde F1','Alongamento construído com gel no molde, unindo praticidade, leveza e naturalidade.','alongamento Molde F1'],
['moldef1-fibra','Molde F1 com fibra','Uma combinação de técnicas para buscar resistência, praticidade e um resultado natural.','Molde F1 com fibra'],
['banho-gel','Banho de gel','Proteção sobre as unhas naturais, com brilho e atenção à preservação da estrutura.','banho de gel'],
['esmalt-gel','Esmaltação em gel','Cor, brilho intenso e acabamento uniforme para acompanhar sua rotina.','esmaltação em gel'],
['decorada','Nail art','Detalhes criativos e desenhos personalizados para expressar seu estilo.','Nail Art'],
['remocao','Remoção especializada','Remoção profissional e controlada, buscando preservar ao máximo a estrutura natural.','remoção']];
$('#itens').innerHTML=S.map(s=>`<article class="item"><img src="imagens/site/${s[0]}.jpg" alt="${s[1]}" loading="lazy"><h3>${s[1]}</h3><p>${s[2]}</p><a target="_blank" rel="noopener" href="https://wa.me/5519989167616?text=${encodeURIComponent('Olá, gostaria de informações sobre '+s[3]+'.')}">Consultar pelo WhatsApp</a></article>`).join('');
$('#visor').innerHTML=S.map(s=>`<img src="imagens/site/${s[0]}.jpg" alt="">`).join('');
const itens=[...document.querySelectorAll('.item')],fotos=[...$('#visor').children];
const ativa=i=>{itens.forEach((e,k)=>e.classList.toggle('on',k===i));fotos.forEach((e,k)=>e.classList.toggle('on',k===i))};ativa(0);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&ativa(itens.indexOf(e.target))),{rootMargin:'-45% 0px -45% 0px'});itens.forEach(e=>io.observe(e));

/* alongamento */
const etapas=[...$('#etapas').children];
function forma(L){ /* L: 0 curta, 1 longa amendoada */
 const topo=252-222*L, q=topo+38+52*L, l=152+14*L, r=248-14*L;
 return `M150 392 C146 340 ${l-6} ${q+50} ${l} ${q} C${l+8} ${topo+8} ${186} ${topo} 200 ${topo} C214 ${topo} ${r-8} ${topo+8} ${r} ${q} C${r+6} ${q+50} 254 340 250 392 Q200 420 150 392Z`}
function unhas(p){
 const g=faixa(p,.38,.66), acab=faixa(p,.7,.92);
 $('#unha').setAttribute('d',forma(0));
 $('#molde').setAttribute('d',forma(1));$('#molde').style.opacity=faixa(p,.14,.3)*(1-acab);
 const d=forma(g);$('#gel').setAttribute('d',d);$('#clipn').setAttribute('d',d);
 $('#gel').style.opacity=Math.max(faixa(p,.34,.44)*.55,acab);
 $('#brilho').style.opacity=.15+acab*.6;$('#brilho2').style.opacity=acab*.5;
 const i=p<.14?0:p<.36?1:p<.68?2:3;etapas.forEach((e,k)=>e.classList.toggle('on',k===i))}

/* frasco 3D */
const cv=$('#gl'), cvc=$('#glc'), opc={antialias:false,powerPreference:'high-performance'};
const gl=cv.getContext('webgl',opc), glc=cvc.getContext('webgl',opc);
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform vec2 R,C;uniform float U,lift,spin,yaw,modo,queda;uniform sampler2D T;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float rbox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return min(max(q.x,q.y),0.)+length(max(q,0.))-r;}
float slab(float d,float y,float h,float r){vec2 w=vec2(d,abs(y)-h)+r;return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}
float cyl(vec3 p,float ra,float y0,float y1,float e){return slab(length(p.xz)-ra,p.y-(y0+y1)*.5,(y1-y0)*.5,e);}
float corpo(vec3 p){if(modo>.5)return cyl(p,.66,-.72,.72,.24);return slab(rbox(p.xz,vec2(.74,.47),.34),p.y,.72,.2);}
float vidro(vec3 p){float t=.012*sin(p.y*95.)*step(.8,p.y)*step(p.y,.96);return min(corpo(p),cyl(p,.25+t,.66,1.0,.02));}
float liquido(vec3 p){if(modo>.5)return max(cyl(p,.57,-.55,.55,.18),p.y-.3);return max(slab(rbox(p.xz,vec2(.65,.39),.27),p.y+.02,.57,.17),p.y-.43);}
float tampa(vec3 p){p.y-=lift;if(modo>.5){float anel=cyl(p,.36,.9,1.24,.04);float y=clamp(p.y,1.42,1.82);return min(anel,min(cyl(p,.15,1.22,1.34,.02),length(p-vec3(0.,y,0.))-.21));}float r=.345-.035*clamp((p.y-1.)/1.2,0.,1.);return cyl(p,r,.87,2.22,.045);}
float haste(vec3 p){p.y-=lift;if(modo>.5)return cyl(p,.062,-.3,.92,.05);return cyl(p,.035,.12,.9,.01);}
float cerdas(vec3 p){p.y-=lift;if(modo>.5)return cyl(p,.036,-.27,.3,.03);float t=clamp((p.y+.34)/.5,0.,1.);vec2 b=vec2(mix(.075,.04,t),mix(.035,.028,t));
 return slab(rbox(p.xz,b,.028),p.y+.09,.25,.03);}
float gota(vec3 p){if(modo>.5){if(queda<=0.||queda>=1.)return 9.;float a=smoothstep(0.,.3,queda),f=clamp((queda-.3)/.7,0.,1.);
 vec3 q=p-vec3(0.,mix(lift-.32-.09*a,.86,f*f),0.);q.y*=mix(.75,.55,f);return (length(q)-.085*a)*.8;}float k=clamp((lift-.9)/.7,0.,1.);if(k<=0.)return 9.;vec3 q=p-vec3(0.,lift-.34-.07*k,0.);q.y*=.62;return (length(q)-.055*k)*.9;}
vec2 un(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 fora(vec3 p){vec2 r=vec2(vidro(p),1.);r=un(r,vec2(tampa(p),2.));
 if(lift>.01){r=un(r,vec2(haste(p),3.));r=un(r,vec2(min(cerdas(p),gota(p)),4.));}return r;}
vec3 nF(vec3 p){vec2 e=vec2(.002,-.002);return normalize(e.xyy*fora(p+e.xyy).x+e.yyx*fora(p+e.yyx).x+e.yxy*fora(p+e.yxy).x+e.xxx*fora(p+e.xxx).x);}
float dentro(vec3 p){float d=liquido(p);if(lift<1.2)d=min(d,min(haste(p),cerdas(p)));return d;}
vec3 nL(vec3 p){vec2 e=vec2(.003,-.003);return normalize(e.xyy*dentro(p+e.xyy)+e.yyx*dentro(p+e.yyx)+e.yxy*dentro(p+e.yxy)+e.xxx*dentro(p+e.xxx));}
float box(float x,float c,float w,float s){return smoothstep(w+s,w-s,abs(x-c));}
/* estúdio: softboxes e rebatedores */
vec3 env(vec3 d){d.xz=rot(-yaw)*d.xz;float az=atan(d.x,d.z),el=d.y;
 vec3 c=mix(vec3(.50,.30,.31),vec3(.97,.90,.89),smoothstep(-.7,.5,el));
 c=mix(c,vec3(.33,.17,.19),box(az,1.75,.42,.25)*.8);
 c=mix(c,vec3(.38,.21,.22),box(az,-1.95,.35,.3)*.7);
 c+=vec3(1.,.97,.95)*box(az,-.78,.2,.04)*box(el,.18,.6,.12)*.85;
 c+=vec3(1.,.92,.86)*box(az,1.05,.055,.025)*box(el,.1,.62,.1)*.9;
 c+=vec3(1.)*smoothstep(.72,.95,el)*.45;
 c+=vec3(.9,.75,.7)*box(abs(az),2.75,.18,.1)*box(el,0.,.5,.2)*.5;
 return c;}
vec3 fundo(vec2 px){if(modo>.5){vec2 s=(px-vec2(C.x+U*.1,C.y-U*.74))/U;vec3 c=vec3(.945,.902,.871);
 c*=1.-.26*exp(-dot(s/vec2(.85,.09),s/vec2(.85,.09)))*vec3(.6,.82,.95);
 vec2 g=(s-vec2(.4,-.05))/vec2(.5,.07);c+=vec3(.09,.06,.0)*exp(-dot(g,g));return c;}vec2 q=(px-vec2(C.x,C.y+U*.5))/R.y;float d=length(q*vec2(1.,1.15));
 vec3 c=mix(vec3(.995,.955,.945),vec3(.965,.914,.910),smoothstep(0.,.55,d));
 c=mix(c,vec3(.925,.84,.845),smoothstep(.45,1.1,d));
 vec2 s=(px-vec2(C.x+U*.1,C.y-U*.74))/U;
 c*=1.-.30*exp(-dot(s/vec2(.95,.09),s/vec2(.95,.09)))*vec3(.62,.82,.92);
 c+=vec3(.06,.03,.01)*exp(-dot((s-vec2(.45,-.06))/vec2(.55,.07),(s-vec2(.45,-.06))/vec2(.55,.07)));
 return c;}
vec3 laca(vec3 p,vec3 n,vec3 rd){vec3 l=normalize(vec3(-.5,.7,.6));l.xz=rot(yaw)*l.xz;
 float df=clamp(dot(n,l)*.6+.4,0.,1.);float fr=pow(1.-clamp(dot(-rd,n),0.,1.),3.);
 vec3 c=mix(vec3(.31,.19,.14),vec3(.71,.52,.42),df);if(modo>.5)c=mix(vec3(.62,.34,.04),vec3(1.,.77,.28),df);c+=vec3(.09,.06,.045)*smoothstep(-.7,.45,p.y)*(1.-fr);
 vec3 e=env(reflect(rd,n));c+=pow(max(e-.8,0.),vec3(1.))*.55+e*fr*.18;return c;}
void main(){
 vec2 px=gl_FragCoord.xy;vec2 uv=(px-C)/U;
 vec3 ro=vec3(0.,1.1,11.),rd=normalize(vec3(uv,0.)-ro);
 vec3 bg=fundo(px),col=bg;
 ro.xz=rot(yaw)*ro.xz;rd.xz=rot(yaw)*rd.xz;
 float b=dot(ro-vec3(0.,1.2,0.),rd);vec3 oc=ro-vec3(0.,1.2,0.);float h=b*b-dot(oc,oc)+9.;
 if(h>0.&&abs(uv.x)<1.25){
  float t=max(0.,-b-sqrt(h)),tm=-b+sqrt(h),near=9.;vec2 m=vec2(0.);bool hit=false;
  for(int i=0;i<110;i++){m=fora(ro+rd*t);near=min(near,m.x/t);if(m.x<.0007){hit=true;break;}t+=m.x*.85;if(t>tm)break;}
  if(hit){
   vec3 p=ro+rd*t,n=nF(p),rf=reflect(rd,n);float cs=clamp(dot(-rd,n),0.,1.);
   if(m.y<1.5){
    float F=.045+.955*pow(1.-cs,4.);
    vec3 r1=refract(rd,n,.667);float s=.01;bool liq=false;vec3 q=p;
    for(int i=0;i<70;i++){q=p+r1*s;float d=dentro(q);if(d<.001){liq=true;break;}if(vidro(q)>.002)break;s+=clamp(d,.006,.09);}
    vec3 tr;
    if(liq){tr=laca(q,nL(q),r1);tr=mix(tr,vec3(.90,.78,.70),.07);if(modo>.5)tr=mix(tr,vec3(.99,.86,.55),.22);}
    else{vec3 nx=-nF(q);vec3 r2=refract(r1,nx,1.5);if(dot(r2,r2)<.1)r2=reflect(r1,nx);
     vec3 wr=r2;wr.xz=rot(-yaw)*wr.xz;
     tr=mix(env(r2),fundo(px+(wr.xy-normalize(vec3(uv,-11.)).xy)*U*.9),.62)*vec3(.99,.93,.93);
     tr*=mix(.66,1.,smoothstep(.0,.55,abs(dot(r1,nx))));}
    vec3 e=env(rf);col=mix(tr,e,F)+max(e-1.02,0.)*.8;
    col*=mix(.78,1.,smoothstep(0.,.32,cs));
    vec3 ng=nF(p);
    if(p.z>0.&&ng.z>mix(.86,.55,step(.5,modo))&&p.y<.5){vec2 tu=vec2(p.x/1.0+.5,(p.y+.62)/1.0);
     if(tu.x>0.&&tu.x<1.&&tu.y>0.&&tu.y<1.){float a=texture2D(T,tu).a;
      vec3 ouro=mix(vec3(.93,.77,.52),vec3(1.,.95,.82),smoothstep(-.35,.45,p.x+p.y*.6+yaw*2.));col*=1.-.45*texture2D(T,tu+vec2(-.006,.008)).a*(1.-a);if(modo>.5)ouro=vec3(.33,.20,.12);col=mix(col,ouro,a);}}
   }else if(m.y<2.5){
    float yy=p.y-lift;float ang=atan(p.z,p.x)+spin;
    if(yy<1.2&&yy>.91&&abs(n.y)<.5){vec3 tg=normalize(vec3(-p.z,0.,p.x));n=normalize(n+tg*sin(ang*44.)*.55);rf=reflect(rd,n);}
    if(modo>.5&&yy>1.27){float df=clamp(dot(n,normalize(vec3(-.5,.6,.6)))*.6+.4,0.,1.);col=mix(vec3(.20,.12,.09),vec3(.50,.35,.27),df)+max(env(rf)-.8,0.)*.35;}else{
    vec3 e=env(rf);e=clamp((e-.62)*1.45+.62,0.,1.35);
    col=e*vec3(.92,.79,.62)+pow(1.-cs,4.)*.25;
    col*=1.-.35*box(yy,1.235,.008,.004);}
   }else if(m.y<3.5){col=env(rf)*vec3(.85,.78,.76);if(modo>.5)col=mix(bg*vec3(.99,.95,.88),env(rf),.18+.7*pow(1.-cs,2.));}
   else col=laca(p,n,rd);
  }else{float a=smoothstep(.0009,.0,near-.00005);if(a>0.)col=mix(col,vec3(.55,.44,.38),a*.35);}
 }
 if(modo<.5||distance(col,bg)>.002)col=col/(1.+max(col-.92,0.)*.9);
 col+=(fract(sin(dot(px,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
 gl_FragColor=vec4(col,1.);
}`;
let U=null,UC=null;
function monta(gl,titulo,sub){
 if(!gl)return null;
 const U={};
 const pr=gl.createProgram();
 for(const [t,src] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s));return null}gl.attachShader(pr,s)}
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(pr));return null}
 gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 for(const n of ['R','C','U','lift','spin','yaw','modo','queda','T'])U[n]=gl.getUniformLocation(pr,n);
 rotulo(gl,titulo,sub);return U}
function rotulo(gl,titulo,sub){
 const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.textAlign='center';x.fillStyle='#fff';
 x.font='400 190px "Italiana", Georgia, serif';x.strokeStyle='#fff';x.lineWidth=3;x.strokeText(titulo,256,255);x.fillText(titulo,256,255);
 x.fillRect(176,295,160,3);x.font='italic 400 50px "Italiana", Georgia, serif';x.fillText(sub,256,362);
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)}

let escala=1,antes=0,lentos=0,ponteiro=0,alvo=null,suave=null,pedido=false,ultimo='';
const pinceis=[...document.querySelectorAll('.pincelada path')];
const progresso=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))};
function desenha(p){
 if(!U)return;
 const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;
 const dpr=Math.min(devicePixelRatio||1,w<760?1.5:1.6)*escala;
 const W=Math.round(w*dpr),H=Math.round(h*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
 const abre=faixa(p,.08,.62), q=$('#pergunta'), base=q.offsetTop+q.offsetHeight;
 /* fechado: entre a pergunta e a dica. aberto: centralizado e inteiro */
 const u0=Math.min((h-base-120)/3.05,w*.56/1.5), u1=Math.min(h*.8/4.75,w*.62/1.5);
 const sobe=faixa(p,.06,.4), u=u0+(u1-u0)*sobe;
 const cy0=(h-base-88-3.0*u0)/2+88+.74*u0, cy1=h*.5-1.55*u1; /* a partir de baixo */
 let cy=cy0+(cy1-cy0)*sobe, uf=u, cx=w/2;
 if(h<500&&w>h){const a=h*.72/3.05,b=h*.82/4.75;uf=a+(b-a)*sobe;cy=h*.14+.74*a+(h*.5-1.55*b-h*.14-.74*a)*sobe;cx=w*(.73-.23*sobe)}
 gl.uniform2f(U.R,W,H);gl.uniform2f(U.C,cx*dpr,cy*dpr);gl.uniform1f(U.U,uf*dpr);
 gl.uniform1f(U.lift,abre*1.62);gl.uniform1f(U.spin,faixa(p,.08,.5)*9.4);
 gl.uniform1f(U.yaw,-.16+faixa(p,0,.66)*.34+ponteiro);
 gl.drawArrays(gl.TRIANGLES,0,3)}
function quadro(){
 pedido=false;
 const agora=performance.now(),dt=agora-antes;antes=agora;
 if(dt>45&&dt<250){if(++lentos>5&&escala>.6){escala*=.82;lentos=0;ultimo=''}}else if(dt<30)lentos=0;
 alvo=progresso($('#abertura'));
 if(suave===null||calmo)suave=alvo;else suave+=(alvo-suave)*.16;
 const p=calmo?0:suave, visivel=$('#abertura').getBoundingClientRect().bottom>0;
 const fade=1-faixa(p,.05,.2);$('#pergunta').style.opacity=fade;$('#dica').style.opacity=1-faixa(p,0,.05);
 const t=faixa(p,.66,.98);pinceis[1].style.opacity=1-faixa(p,.9,.98);pinceis.forEach((e,i)=>e.style.strokeDashoffset=1.02-1.02*clamp(t*1.04-i*.04));
 const chave=[p.toFixed(4),ponteiro.toFixed(3),innerWidth,innerHeight].join();
 if(visivel&&t<1&&chave!==ultimo){ultimo=chave;desenha(p)}
 unhas(calmo?1:progresso($('#agendar')));
 if(Math.abs(alvo-suave)>.0005)pede()}
function pede(){if(!pedido){pedido=true;requestAnimationFrame(quadro)}}
addEventListener('scroll',pede,{passive:true});addEventListener('resize',()=>{ultimo='';pede()});
if(!calmo)$('.palco').addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){ponteiro=(e.clientX/innerWidth-.5)*.3;pede()}});
/* cuidados: conta-gotas de óleo */
const dicas=[...document.querySelectorAll('.dicas button')];
let ultimaCena=0,inicioGota=-1e9,dicaAtual=0,vendo=false,rodando=false,giro=0,arrasto=null;
function escolhe(i){dicaAtual=i;dicas.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));inicioGota=performance.now();anima()}
function cena(t){
 rodando=false;if(!UC)return;
 if(t-ultimaCena<32){anima();return}ultimaCena=t;
 const w=cvc.clientWidth,h=cvc.clientHeight,dpr=Math.min(devicePixelRatio||1,1.5),W=Math.round(w*dpr),H=Math.round(h*dpr);
 if(cvc.width!==W||cvc.height!==H){cvc.width=W;cvc.height=H;glc.viewport(0,0,W,H)}
 const r=cvc.getBoundingClientRect(), abre=calmo?1:faixa((innerHeight-r.top)/(innerHeight*.75),0,1);
 const u=Math.min(h/4.6,w/2.2);
 glc.uniform2f(UC.R,W,H);glc.uniform2f(UC.C,W/2,(h/2-1.5*u)*dpr);glc.uniform1f(UC.U,u*dpr);
 glc.uniform1f(UC.modo,1);glc.uniform1f(UC.lift,abre*1.75);glc.uniform1f(UC.spin,abre*7);
 glc.uniform1f(UC.queda,calmo?0:clamp((t-inicioGota)/1500));
 glc.uniform1f(UC.yaw,giro+(calmo?0:Math.sin(t/1700)*.14));
 glc.drawArrays(glc.TRIANGLES,0,3);
 if(vendo&&!calmo){if(t-inicioGota>4200)escolhe((dicaAtual+1)%dicas.length);anima()}}
function anima(){if(!rodando){rodando=true;requestAnimationFrame(cena)}}
dicas.forEach((b,i)=>b.addEventListener('click',()=>escolhe(i)));
new IntersectionObserver(es=>{vendo=es[0].isIntersecting;if(vendo)anima()}).observe(cvc);
cvc.addEventListener('pointerdown',e=>{arrasto=e.clientX;cvc.setPointerCapture(e.pointerId);inicioGota=performance.now();anima()});
cvc.addEventListener('pointermove',e=>{if(arrasto!==null){giro=Math.max(-.7,Math.min(.7,giro+(e.clientX-arrasto)*.008));arrasto=e.clientX;anima()}});
for(const n of ['pointerup','pointercancel'])cvc.addEventListener(n,()=>arrasto=null);

/* botões: brilho segue o cursor, leve atração e onda no toque */
if(!calmo)document.querySelectorAll('.btn').forEach(b=>{
 b.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=b.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  b.style.setProperty('--x',x+'px');b.style.setProperty('--y',y+'px');b.style.translate=(x-r.width/2)*.12+'px '+(y-r.height/2)*.25+'px'});
 b.addEventListener('pointerleave',()=>b.style.translate='');
 b.addEventListener('pointerdown',e=>{const r=b.getBoundingClientRect(),o=document.createElement('i');o.className='onda';o.style.left=e.clientX-r.left+'px';o.style.top=e.clientY-r.top+'px';b.append(o);setTimeout(()=>o.remove(),700)})});

/* atalhos flutuantes e menu do WhatsApp */
const atalhos=$('#atalhos'),menu=$('#menuzap');
const abreMenu=v=>{menu.hidden=!v;document.querySelectorAll('[data-zap]').forEach(b=>b.setAttribute('aria-expanded',v));if(v)menu.querySelector('a').focus({preventScroll:true})};
document.querySelectorAll('[data-zap]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();abreMenu(menu.hidden)}));
document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))abreMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')abreMenu(false)});
const mostraAtalhos=()=>atalhos.classList.toggle('on',$('#essencia').getBoundingClientRect().top<innerHeight*.4);
addEventListener('scroll',mostraAtalhos,{passive:true});mostraAtalhos();

function inicia(){U=monta(gl,'TH','nail art');UC=monta(glc,'TH','cuidado');if(!UC)cvc.hidden=true;else anima();if(!U){cv.style.display='none';$('#sem3d').style.display='block'}ultimo='';pede()}
(document.fonts?Promise.race([document.fonts.load('190px "Italiana"','TH'),new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(inicia,inicia);
=======
function initMenu(){const b=document.querySelector('.menu-toggle'),n=document.querySelector('.nav');if(!b||!n)return;const close=()=>{b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Abrir menu');n.classList.remove('is-open')};b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!open));b.setAttribute('aria-label',open?'Abrir menu':'Fechar menu');n.classList.toggle('is-open',!open)});n.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});window.addEventListener('resize',()=>{if(innerWidth>700)close()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initMenu);else initMenu();
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
const targets=document.querySelectorAll('.reveal');if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');obs.unobserve(e.target)}}),{threshold:.12});targets.forEach(el=>io.observe(el))}else targets.forEach(el=>el.classList.add('is-visible'));
const lightbox=document.querySelector('.lightbox'),lbImg=lightbox?.querySelector('img');document.querySelectorAll('.gallery-tile').forEach(tile=>tile.addEventListener('click',()=>{if(!lightbox||!lbImg)return;lbImg.src=tile.dataset.full;lbImg.alt=tile.querySelector('img')?.alt||'Imagem ampliada';lightbox.showModal()}));lightbox?.querySelector('.lightbox-close')?.addEventListener('click',()=>lightbox.close());lightbox?.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});
const bottle=document.querySelector('#polishBottle'),cap=document.querySelector('#bottleCap'),brush=document.querySelector('#bottleBrush'),nail=document.querySelector('#nailPlate');
let ticking=false;function animateScroll(){const max=document.documentElement.scrollHeight-innerHeight;const p=max>0?scrollY/max:0;if(bottle){const introEnd=document.querySelector('#essencia')?.offsetTop||innerHeight;const q=Math.min(1,Math.max(0,scrollY/(introEnd*.78)));bottle.style.transform='translateY('+(-q*105)+'px) rotate('+( -8-q*13)+'deg) scale('+(1-q*.13)+')';if(cap)cap.style.transform='translateY('+(-q*95)+'px) rotate('+(q*28)+'deg)';if(brush){brush.style.opacity=String(Math.max(0,Math.min(1,(q-.23)*2.2)));brush.style.transform='translate('+ (15+q*24)+'px,'+(100-q*190)+'px) rotate('+(10+q*15)+'deg)'}}if(nail){const section=document.querySelector('.booking');const r=section.getBoundingClientRect();const q=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height*.35)));nail.style.transform='scaleY('+(0.76+q*.24)+')';nail.style.filter='saturate('+(0.75+q*.25)+')'}ticking=false}
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(animateScroll);ticking=true}},{passive:true});animateScroll();
const sections=document.querySelectorAll('main section[id]');if('IntersectionObserver'in window){const navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('.nav a[href^="#"]').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>navObserver.observe(s))}
>>>>>>> c4cea453a38f723f7b92362dd3886f90862f47ed
