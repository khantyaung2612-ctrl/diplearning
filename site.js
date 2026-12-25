/* Pictures that follow the scroll. The page keeps its normal scrolling; the drawings glide towards the
   place that matches it, so a jumpy mouse wheel still looks smooth. No libraries, so the page stays small. */
(()=>{
const root=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
/* dress Dip */
const wear=$('#wear'),last=$('.last');
$$('.dress button').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')=='true';$$('.dress button').forEach(x=>x.setAttribute('aria-pressed',x==b&&!on));wear.hidden=on;if(!on)wear.src=`img/${b.dataset.wear}.svg`;last.classList.add('glad');clearTimeout(last.t);last.t=setTimeout(()=>last.classList.remove('glad'),1500)});
const calm=matchMedia('(prefers-reduced-motion: reduce)');calm.addEventListener('change',()=>location.reload());
if(calm.matches||!$('[data-scene]'))return;
root.classList.add('move');

const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),part=(p,a,b)=>clamp((p-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),put=(e,x,y,r=0,s=1)=>e.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`;
/* a smooth line through points [time, value, value...] */
const line=pts=>t=>{const n=pts.length;if(t<=pts[0][0])return pts[0].slice(1);if(t>=pts[n-1][0])return pts[n-1].slice(1);let i=0;while(t>pts[i+1][0])i++;const a=pts[i],b=pts[i+1],h=b[0]-a[0],u=(t-a[0])/h,slope=(j,k)=>{if(j==0||j==n-1)return 0;const l=pts[j-1],r=pts[j+1];return(r[k]-l[k])/(r[0]-l[0])};
 return a.slice(1).map((v,q)=>{const k=q+1,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*slope(i,k)+(-2*u3+3*u2)*b[k]+(u3-u2)*h*slope(i+1,k)})};

let W,H,small,scenes=[];
const make={
 dive(sec){const world=$('.world',sec),intro=$('.intro',sec),belief=$('.belief',sec),dip=$('.hero',sec),surf=$('.surf',sec),shoal=$('.shoal',sec),sun=$('.sun',sec),clouds=$$('.cloud',sec),sky=$('.sky',sec),drops=$$('.drops i',sec);let dw,dh,way,wl;
  return{size(){dw=dip.offsetWidth;dh=dip.offsetHeight;wl=H*(small?.79:.68);
    /* where Dip is on the screen: x and y of the middle, and the tilt */
    way=line(small?[[0,.56,.765,-3],[.13,.55,.6,-26],[.25,.6,.5,4],[.37,.62,.66,44],[.56,.44,.42,22],[.78,.56,.235,-8],[1,.6,.255,-3]]:[[0,.755,.66,-3],[.13,.74,.45,-26],[.25,.75,.36,4],[.37,.765,.6,46],[.56,.8,.5,26],[.78,.775,.62,-10],[1,.77,.64,-3]])},
   draw(p){const cam=ease(part(p,.16,.86))*H*1.24;put(world,0,-cam);put(surf,0,-cam);put(sky,0,-cam);put(intro,0,-cam*1.08);intro.style.visibility=cam>H*.9?'hidden':'';put(belief,0,-cam*1.0);put(sun,0,-cam*.45);clouds.forEach((c,i)=>put(c,p*W*(.05+i*.03),-cam*(.5+i*.08)));put(shoal,mix(-.25,small?.5:.34,p)*W,-cam);
    const[x,y,r]=way(p);put(dip,x*W-dw/2,y*H-dh/2,r);dip.classList.toggle('glad',p>.07&&p<.35);
    /* the splash where Dip meets the water */
    const t=part(p,.3,.46),sy=wl-cam;drops.forEach((d,i)=>{const a=(i-3)/3;put(d,(x*W)+a*dw*(.25+.55*t),sy-Math.sin(Math.PI*t)*H*(.2-.045*Math.abs(i-3)),a*40,.6+.7*(1-Math.abs(a)));d.style.opacity=t>0&&t<1?Math.sin(Math.PI*t):0})}}},
 wash(sec){const panels=$$('.panel',sec),phone=$('.phone',sec),shots=$$('.shot',phone);let top,ph;
  const edge=(e,crest,k,rise)=>{e.style.clipPath=k<=-rise?'none':`inset(${Math.max(0,k)}px 0 0)`;crest.style.transform=`translate3d(${(k*.35).toFixed(1)}px,${(k-rise+1).toFixed(1)}px,0)`};
  return{size(){const s=$('.stage',sec).getBoundingClientRect(),r=phone.getBoundingClientRect();top=r.top-s.top+9;ph=r.height-18},
   draw(p){const waves=[-60,...[[.27,.41],[.62,.76]].map(([a,b])=>mix(H+50,-60,ease(part(p,a,b))))];
    panels.forEach((q,i)=>{const k=waves[i];edge(q.lastElementChild,q.firstElementChild,k,30);const n=[.0,.41,.76][i],m=[.27,.62,1][i];$('.big',q).style.marginLeft=mix(5,-5,part(p,n-.14,m+.14))+'vw';q.style.visibility=k>H+48?'hidden':''});
    shots.forEach((q,i)=>{const k=waves[i]-top;q.style.visibility=k>ph+20?'hidden':'';edge(q.lastElementChild,q.firstElementChild,k,15)})}}},
 river(sec){const track=$('.track',sec),dip=$('.swim',sec),surf=$('.surf',sec),night=$('.night',sec),ring=$('.ring',sec),gate=$('.gate',sec),say=$('.say',gate),dusk=$('.dusk',sec),lilac=$('.lilac',sec),sun=$('.sun',sec),clouds=$$('.stage>.cloud',sec),trees=$('.stage>.trees',sec),bank=$('.stage>.bank',sec),wet=$('.stage>.water .crest',sec);let gap,dw,dh,rw,rh,gx,gy,full,wl,sx;
  return{size(){gap=parseFloat(getComputedStyle(gate).left)/5.5;sx=Math.min(W*.92,W/2+gap/2)-sun.offsetLeft-sun.offsetWidth/2;dw=dip.offsetWidth;dh=dip.offsetHeight;rw=ring.offsetWidth;rh=ring.offsetHeight;wl=H*(small?.66:.7);const g=$('img',gate),hs=g.offsetHeight/1.15;gy=wl+hs*.17-rh*.83+rh*.434;gx=gap*5.5;full=Math.hypot(Math.max(W/2,W/2),Math.max(gy,H-gy))/(rh*.294)+.3},
   draw(p){
    /* wait a little at every house */
    const go=part(p,.03,.8)*5,step=Math.min(4.9999,go),n=Math.floor(step),f=step-n,at=go>=5?5:n+ease(part(f,.24,.94)),left=W/2-gap*(at+.5);
    put(track,left,0);trees.style.backgroundPositionX=-at*gap*.32+'px';bank.style.backgroundPositionX=-at*gap+'px';wet.style.webkitMaskPositionX=wet.style.maskPositionX=-at*gap+'px';clouds.forEach((c,i)=>put(c,-at*gap*(.07+i*.03)+i*W*.05,0));
    const d=ease(part(at,1.6,4.6));lilac.style.opacity=ease(part(at,1.2,2.6));dusk.style.opacity=ease(part(at,2.7,4.4));/* the sun sinks a little and fades into the evening before it could pass behind the words */put(sun,sx,d*H*.1);sun.style.opacity=1-ease(part(at,1.7,2.7));
    /* the gate opens onto the night */
    const open=part(p,.84,.985),s=mix(1,full,open*open*(1.6-.6*open)),cx=left+gx,r=rh*.294*s;ring.style.visibility=cx<W+rw&&open<1?'':'hidden';put(ring,cx-rw/2,gy-rh*.434,0,s);night.style.clipPath=open>=1?'none':`circle(${r.toFixed(1)}px at ${cx.toFixed(1)}px ${gy.toFixed(1)}px)`;night.style.visibility=cx<W+rw?'':'hidden';surf.style.opacity=1-part(open,.35,.7);say.style.opacity=1-part(open,0,.22);
    /* Dip hops between houses and jumps through at the end */
    const hop=at<5?Math.sin(Math.PI*part(f,.3,.9)):0,vel=at<5?Math.cos(Math.PI*part(f,.3,.9))*(f>.3&&f<.9?1:0):0,base=H*(small?.845:.86),x0=W*(small?.5:.5),jump=ease(part(p,.8,.9)),down=ease(part(p,.9,1));
    const y=mix(mix(base-hop*H*.075,gy,jump),H*.8,down);put(dip,mix(x0,small?W*.5:W*.52,jump)-dw/2,y-dh/2,-vel*15-Math.sin(Math.PI*jump)*24+Math.sin(Math.PI*down)*18,mix(1,mix(.72,1.25,down),jump));dip.classList.toggle('glad',p>.8&&p<.95)}}},
 dawn(sec){const sun=$('.sun',sec),clouds=$$('.cloud',sec);return{size(){},draw(p){put(sun,0,mix(H*.24,-H*.03,p));clouds.forEach((c,i)=>put(c,mix(-1,1,p)*W*(.05+i*.04),0))}}}
};
const all=$$('[data-scene]').map(sec=>({sec,...make[sec.dataset.scene](sec)}));
function size(){W=root.clientWidth;const s=$('.stage');H=s.offsetHeight;small=innerWidth<=760;all.forEach(a=>{const r=a.sec.getBoundingClientRect();a.top=r.top+scrollY;a.high=r.height;a.pin=!!$('.stage',a.sec);a.size();a.was=null})}
let now=scrollY,before=0,busy=0;
function frame(t){const dt=Math.min(50,t-before||16);before=t;const to=scrollY;now+=(to-now)*(1-Math.exp(-dt/85));if(Math.abs(to-now)<.3||Math.abs(to-now)>H*3)now=to;
 for(const a of all){/* a scene that is not pinned runs from entering the screen to its own end */const p=a.pin?clamp((now-a.top)/(a.high-H)):clamp((now-a.top+H)/a.high);if(p!==a.was){a.was=p;a.draw(p)}}
 if(now!==to)requestAnimationFrame(frame);else busy=0}
const wake=()=>{if(!busy){busy=1;before=performance.now();requestAnimationFrame(frame)}};
let wide=0,tall=0;const again=()=>{/* a phone's address bar changes only the height a little: that needs no new layout */if(innerWidth==wide&&Math.abs(innerHeight-tall)<140&&'ontouchstart'in window)return;wide=innerWidth;tall=innerHeight;size();wake()};
again();addEventListener('scroll',wake,{passive:true});addEventListener('resize',again);addEventListener('load',()=>{size();wake()});document.fonts?.ready.then(()=>{size();wake()});
})();
