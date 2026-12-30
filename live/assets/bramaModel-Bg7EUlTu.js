import{a as e,c as t,d as n,f as r,g as i,h as a,i as o,l as s,m as c,n as l,o as u,p as d,r as f,s as p,t as m,u as h}from"./live-D20c-tuK.js";var g=Math.PI;function _(){let n=40221,r=()=>(n=n*16807%2147483647)/2147483647,i=new Uint8Array(1048576),a=new Float32Array(262144);for(let e=0;e<8;e++){let t=4<<e,n=t-1,i=Float32Array.from({length:t*t},()=>r()-.5),o=(e,r)=>i[(e&n)+t*(r&n)];for(let n=0;n<512;n++)for(let r=0;r<512;r++){let i=r*t/512,s=n*t/512,c=Math.floor(i),l=Math.floor(s),u=i-c,d=s-l,f=o(c,l)*(1-u)+o(c+1,l)*u,p=o(c,l+1)*(1-u)+o(c+1,l+1)*u;a[n*512+r]+=(f*(1-d)+p*d)*(.44*.81**e)}}let o=e=>Math.min(255,Math.max(0,128+e*255));for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=e*512+t;i[4*n]=o(a[n]),i[4*n+1]=o((a[n]-a[e*512+(t+1)%512])*3),i[4*n+2]=o((a[n]-a[(e+1)%512*512+t])*3),i[4*n+3]=r()*255}let c=new e(i,512,512);return c.wrapS=c.wrapT=d,c.generateMipmaps=!0,c.magFilter=t,c.minFilter=s,c.anisotropy=4,c.needsUpdate=!0,c}var v=`
 varying vec3 w,wn,base;
 varying vec2 st;
 void main(){
  mat4 m=modelMatrix*instanceMatrix;
  vec4 p=m*vec4(position,1.);
  w=p.xyz; wn=normalize(mat3(m)*normal); st=uv; base=instanceColor;
  gl_Position=projectionMatrix*viewMatrix*p;
 }`,y=`
uniform sampler2D grain;
varying vec3 w;
float sq(float x){return x*x;}
float planeNoise(vec2 uv){return texture2D(grain,uv).r;}
vec3 evening(vec3 p){
 float cool=.32+.88*exp(-sq((p.z-6.)*.135))+.58*exp(-sq((p.z+12.)*.20));
 vec3 sky=vec3(.15,.182,.32)*cool;
 sky+=vec3(.29,.42,.68)*exp(-sq((p.z+20.)*.236)-sq((p.x+3.)*.32));
 float edge=1.-smoothstep(3.9,5.4,abs(p.x));
 return sky*(.22+.78*edge)*(.48+.75*smoothstep(1.,7.,p.y));
}
vec3 incidence(vec3 n,vec3 V,vec3 d,float power,float wet){
 float r2=dot(d,d);
 vec3 dir=normalize(d);
 float diffuse=max(.03,dot(dir,n));
 float spec=pow(max(0.,dot(n,normalize(dir+V))),mix(22.,95.,wet));
 return vec3(1.,.60,.345)*power/(r2+.085)*(diffuse+spec*(.22+wet*2.));
}
vec3 lit(vec3 p,vec3 n,vec3 V,float wet) {
 float q=clamp(floor(p.z/6.)*6.,-36.,6.);
 vec3 light=evening(p);
 for(int side=-1;side<=1;side+=2) {
   vec3 d=vec3(4.08*float(side),2.12,q)-p;
   light+=incidence(n,V,d,1.55,wet);
   d.z+=6.;
   light+=incidence(n,V,d,1.55,wet);
 }
 float stop=smoothstep(34.65,35.75,-p.z);
 light+=vec3(2.6,.95,.26)*stop*exp(-sq(p.x*.39)-sq((p.y-3.8)*.405));
 return light;
}
vec3 smoke(vec3 col, vec3 p){
 float d=length(cameraPosition-p);
 float k=1.-exp(-.00098*d*d);
 vec3 fogCol=mix(vec3(.083,.094,.16),vec3(.022,.024,.037),smoothstep(6.,47.,d));
 return mix(col,fogCol,k*.78);
}`,b=y+`
 varying vec3 wn,base;
 varying vec2 st;
 void main(){
  vec3 N=normalize(wn);
  vec3 V=normalize(cameraPosition-w);
  vec2 uv=abs(N.z)>.75?w.xy:vec2(w.z,abs(N.y)>.89?w.x:w.y);
  vec4 fine=texture2D(grain,uv*1.64);
  vec4 rock=texture2D(grain,uv*.343);
  float streaks=planeNoise(uv*vec2(1.05,.072)+.19);
  float stain=smoothstep(.48,.85,streaks*.65+rock.x*.35);
  float rusting=planeNoise(uv*.056+rock.g*.018);
  stain+=.55*smoothstep(.54,.78,rusting*.77+streaks*.23);
  float weather=clamp(.4+rock.x*.83+fine.x*.37+(fine.w-.5)*.62-stain*.41,.2,1.8);
  vec3 paint=base*weather;
  paint=mix(paint,vec3(.093,.047,.022),min(.75,stain*.57));
  vec3 bump=vec3(fine.yz-.5,rock.g-.5)*.49+vec3(rock.b-.5,rock.g-.5,fine.g-.5)*.36;
  vec3 n=normalize(N+bump);
  float bay=abs(mod(w.z+3.,6.)-3.);
  float back=smoothstep(4.5,5.5,abs(w.x));
  float ao=.45+.55*smoothstep(.02,.52,w.y);
  ao*=1.-.88*back;
  float rad=length(vec2(w.x,w.y-2.8));
  if(w.y>2.8){
    float groove=min(abs(mod(w.z+.6,1.2)-.6),.65);
    float rib=abs(fract(atan(w.y-2.8,w.x)*3.81972+.5)-.5);
    ao*=mix(.26,1.,smoothstep(.085,.43,groove)*smoothstep(.045,.25,rib)+.12);
    ao=mix(ao,1.,1.-smoothstep(4.14,4.44,rad));
  }
  // Contact shadows on the cast ribs, under the lip and around exposed steel.
  if(w.y<2.61&&abs(w.x)>4.18){
    float wall=smoothstep(4.19,4.34,abs(w.x));
    ao*=1.-wall*(.56*exp(-sq((w.y-1.25+(abs(w.x)-4.125)*1.25)*15.))*(1.-smoothstep(.8,1.18,bay))+.36*exp(-sq((bay-.5)*18.)));
    ao*=.52+.48*smoothstep(0.,.21,2.61-w.y);
    ao*=1.-.6*exp(-sq((w.y-2.32)*12.)-sq((bay-.06)*9.));
  }
  vec3 light=lit(w,n,V,min(1.,stain));
  float endMask=1.-.92*smoothstep(34.,36.,-w.z)*smoothstep(5.,30.,length(cameraPosition-w));
  vec3 col=paint*light*ao*endMask;
  col+=paint*vec3(.17,.22,.41)*.75*max(0.,dot(n,normalize(vec3(-.4,-.28,.82))))*exp(-sq((w.z-7.)*.12))*ao;
  if(base.r>1.6){
    col=base*(.35+.65*pow(abs(dot(N,V)),.52));
  }
  gl_FragColor=vec4(smoke(col,w),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`,x={name:`BramaWetConcrete`,uniforms:{color:{value:null},textureMatrix:{value:null},grain:{value:null},tDiffuse:{value:null},hasMirror:{value:1}},vertexShader:`
 uniform mat4 textureMatrix;
 varying vec3 w; varying vec4 projected;
 void main(){
  vec4 p=vec4(position,1.); w=(modelMatrix*p).xyz;
  projected=textureMatrix*p;gl_Position=projectionMatrix*viewMatrix*modelMatrix*p;
 }`,fragmentShader:y+`
 uniform sampler2D tDiffuse;
 uniform float hasMirror;
 varying vec4 projected;
 void main(){
   vec2 p=w.xz;
   vec4 a=texture2D(grain,p*.174);
   vec4 b=texture2D(grain,p*.74);
   vec4 c=texture2D(grain,p*3.9);
   vec3 V=normalize(cameraPosition-w);
   float seed=.8*a.x+.23*b.x+.075*c.x;
   seed+=.21*exp(-sq((abs(p.x)-2.42)*.94)-sq((p.y-4.)*.71));
   float wet=smoothstep(.54,.63,seed);
   float grit=.48+c.a*.58+c.r*.26;
   vec2 noise=(c.gb-.5)*.35+(b.gb-.5)*.54+(a.gb-.5)*.58;
   vec3 normal=normalize(vec3(noise.x,1.,noise.y)*vec3(1.-wet*.85,1.,1.-wet*.85));
   float lambert=.135*grit*(.4+.76*a.r+.26*b.r)*(1.-.54*wet);
   float rain=smoothstep(.35,.72,seed);
   vec3 colour=lit(w,normal,V,rain)*lambert*vec3(1.,.95,.91);
   vec2 offset=noise*mix(.074,.012,wet);
   vec2 uv=projected.xy/projected.w;
   vec3 reflected=texture2D(tDiffuse,uv+offset).rgb;
   reflected+=texture2D(tDiffuse,uv+offset*.62).rgb;
   reflected+=texture2D(tDiffuse,uv-offset*.82).rgb;
   float fresnel=.19+.78*pow(1.-max(0.,V.y),3.);
   colour+=min(reflected*.333,vec3(3.,2.42,1.74))*fresnel*(.073*rain+wet*.77)*hasMirror;
   colour*=.46+.54*smoothstep(.02,.33,4.5-abs(w.x));
   gl_FragColor=vec4(smoke(colour,w),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`};function S(){let e=new u;e.name=`Львівська брама · центральний зал`;let t=_(),s=new c({uniforms:{grain:{value:t}},vertexShader:v,fragmentShader:b});s.addEventListener(`dispose`,()=>t.dispose());let d=new l(1,1,1),y=new o(1,1,1,10),S=new a(1,16,12),C=new o(.59,1,1,22),w=new Map,T=49285,E=()=>(T=T*16807%2147483647)/2147483647,D=i,O=new D(0,1,0),k=(e,t,n,i,a=new r,o=.18)=>{w.has(e)||w.set(e,[]);let s=new f(t).multiplyScalar(1-o*E());w.get(e).push({mx:new h().compose(new D(...n),a,new D(...i)),color:s})},A=(e,t,n,i,a,o,s,c=0)=>k(d,e,[t,n,i],[a,o,s],new r().setFromAxisAngle(new D(0,0,1),c)),j=(e,t,n,i)=>{let a=new D(...n),o=new D(...i).sub(a),s=o.length();k(y,e,a.addScaledVector(o,.5).toArray(),[t,s,t],new r().setFromUnitVectors(O,o.normalize()))},M=(e,t,n)=>{for(let r=1;r<n.length;r++)j(e,t,n[r-1],n[r])},N=11313813,P=6642003,F=3155497,I=8800813,L=9208440,R=1578777,z=4339766,B=new f(36,20,10),V=[],H=g/12;for(let e=0;e<12;e++){let t=(e+.5)*H,n=Math.cos(t),r=Math.sin(t),i=t-g/2;function a(e,t,a,o,s,c,l=0){A(c,n*e+r*l,2.8+r*e-n*l,t,a,o,s,i)}let o=8.88*Math.tan(H*.5);a(4.57,-12,o+.08,.09,48,R);for(let t=0;t<40;t++){let n=11.4-t*1.2,r=e>=2&&e<10;if(a(4.49,n,o-.012,.1,1.18,r?7958114:N),!r){a(4.438,n+.6,o,.015,.016,F),t%5==0&&a(4.42,n+.6,o,.045,.054,P),t%3==1&&a(4.43,n,.027,.018,1.1,P,-o*.46);continue}a(4.321,n+.588,o,.245,.115,L),a(4.188,n+.588,o,.027,.168,N),a(4.28,n,o*.072,.28,1.19,L,-o*.462),a(4.14,n,o*.105,.032,1.15,N,-o*.46),a(4.337,n-.503,o-.086,.198,.034,P),a(4.295,n+.463,o-.086,.156,.035,P);for(let e of[-1,1])a(4.235,n+.392,.092,.096,.15,F,e*.35),a(4.183,n+.39,.065,.033,.07,I,e*.35);t%4==0&&a(4.245,n,.06,.075,1.1,P,.38)}}for(let e of[-1,1]){A(R,e*6.68,1.64,-12,.2,3.5,48),A(z,e*5.65,2.77,-12,2.23,.3,48),A(P,e*5.6,-.08,-12,2.5,.14,48),A(F,e*4.54,2.62,-12,.38,.08,48);for(let t=0;t<8;t++){let n=9-6*t;A(8748144,e*4.555,2.847,n,.41,.42,5.97);for(let t=-1;t<=1;t++)A(10196106,e*4.32,2.852,n+1.98*t,.094,.37,1.96);if(A(z,e*5.39,1.11,n,.21,.76,3.86),A(P,e*4.98,.18,n,.75,.39,3.69),A(L,e*4.98,.39,n,.77,.055,3.69),A(F,e*4.6,.04,n,.25,.08,3.7),t===2||t===6){for(let t=0;t<4;t++)A(z,e*4.89,1.49,n+(t-1.5)*.89,.27,2.37,.878);A(P,e*4.74,1.55,n,.061,.054,3.6)}for(let t=0;t<4;t++){let r=[];for(let i=0;i<=10;i++){let a=i/10;r.push([e*(4.141+t*.043),2.69-Math.sin(a*g)*(.075+.023*t)+.01*E(),n-3+6*a])}M(t===2?5850684:R,t===2?.018:.026,r)}for(let t=-2;t<=2;t++)A(F,e*4.234,2.492,n+t*1.2,.045,.3,.024),A(P,e*4.266,2.52,n+t*1.2,.35,.048,.038)}for(let t=0;t<=8;t++){let n=12-6*t;A(L,e*5.27,1.29,n,1.54,2.63,2.37),A(P,e*4.52,.085,n,.19,.17,2.38);for(let t of[-1,1]){let r=n+t*.818;A(N,e*4.39,1.28,r,.255,2.55,.62),A(11708824,e*4.253,1.28,r+t*.033,.039,2.55,.41),A(P,e*4.278,.16,r,.06,.32,.68),A(P,e*4.405,1.37,n+t*1.152,.185,2.56,.026),A(F,e*4.483,1.29,n+t*.494,.029,2.58,.021);for(let t of[.52,1.25,1.86])M(I,.015,[[e*4.26,t+.061,r],...Array.from({length:10},(n,i)=>{let a=i*g/9;return[e*(4.133-.063*Math.sin(a)),t+.064*Math.cos(a),r]}),[e*4.26,t-.072,r]]),j(F,.028,[e*4.24,t+.066,r],[e*4.23,t+.066,r]);A(P,e*5.25,1.29,n+t*1.192,1.7,2.56,.025)}for(let t=-1;t<=1;t++)A(10064261,e*4.463,1.29,n+t*.321,.11,2.56,.313);j(7689026,.022,[e*4.127,1.25,n-.86],[e*4.13,1.24,n+.88]);for(let t=0;t<51;t++)j(8675140,.0245,[e*4.13,1.25,n-.84+t*.033],[e*4.13,1.25,n-.832+t*.033]);for(let t=0;t<2;t++)M(t===1?5784118:F,.014,[[e*(4.159+t*.04),2.64,n+.26],[e*(4.2+t*.054),2.48,n+.2],[e*(4.22+t*.05),2.4,n+.08],[e*(4.27+t*.06),2.38,n]]);A(F,e*4.327,2.28,n,.16,.205,.132),A(P,e*4.242,2.28,n,.012,.195,.124);for(let t of[-1,1])j(F,.013,[e*4.228,2.28+t*.071,n-.038],[e*4.248,2.28+t*.071,n-.038]),j(F,.013,[e*4.228,2.28+t*.071,n+.038],[e*4.248,2.28+t*.071,n+.038]);j(R,.028,[e*4.37,2.37,n],[e*4.08,2.37,n]),j(F,.047,[e*4.08,2.24,n],[e*4.08,2.37,n]),j(P,.065,[e*4.25,2.25,n+.12],[e*4.13,2.25,n+.12]),M(R,.012,[[e*4.255,2.23,n+.12],[e*4.19,2.14,n+.186],[e*4.112,2.134,n+.178],[e*4.12,2.24,n+.12]]),k(C,4470842,[e*4.08,2.25,n],[.151,.083,.151]),k(y,5324865,[e*4.08,2.203,n],[.15,.017,.15]);for(let t=0;t<7;t++){let r=t*g*2/7;j(P,.009,[e*4.08+.137*Math.cos(r),2.194,n+.137*Math.sin(r)],[e*4.08+.137*Math.cos(r),2.18,n+.137*Math.sin(r)])}for(let t=0;t<4;t++){let r=2.289+.012*t;j(t%2?7952954:F,.055,[e*4.08,r,n],[e*4.08,r+.007,n])}k(y,B,[e*4.08,2.145,n],[.094,.123,.094]),k(S,B,[e*4.08,2.082,n],[.094,.079,.094]),V.push([e*4.08,2.135,n])}for(let t=0;t<(e===-1?3:1);t++){let n=3.29+.04*t,r=5.49-.06*t;for(let i=0;i<8;i++){let a=[],o=.08+.18*E()+(e===1?.03:.17);for(let t=0;t<=10;t++){let s=12-6*(i+t*.1);a.push([e*(n-.08*Math.sin(t*g/10)),r-o*Math.sin(t*g/10),s])}M(t===0?5583398:R,t===0?.019:.012,a),j(P,.033,[e*n,r,12-i*6],[e*(n+.16),r+.22,12-i*6])}}j(6509905,.068,[e*3.72,4.92,12],[e*3.72,4.92,-36]),j(5522488,.033,[e*3.66,5.02,12],[e*3.66,5.02,-36]);for(let t=0;t<20;t++)A(5523005,e*3.66,4.86,10.8-2.4*t,.266,.127,.076,e*.61)}for(let e of[-36,12]){let t=e<0?1:-1;A(4469805,0,3.66,e-t*.1,9.1,7.34,.2);for(let n=-6;n<=6;n++)A(6574139,n*.71,3.66,e+t*.015,.702,7.32,.025);for(let n=0;n<6;n++){let r=.65+n*1.15;for(let n=-6;n<6;n++){let i=n*.71;A(7686453,i+.356,r-.023*i*i,e+t*.043,.722,.08,.075,-.046*i)}}for(let n of[-1,1])j(I,.028,[n*.255,0,e+t*.14],[n*.255,7.12,e+t*.14]);for(let n=1;n<=19;n++)j(P,.022,[-.255,.35*n,e+t*.14],[.255,.35*n,e+t*.14])}for(let[t,n]of w){let r=new p(t,s,n.length);n.forEach((e,t)=>{r.setMatrixAt(t,e.mx),r.setColorAt(t,e.color)}),r.computeBoundingSphere(),e.add(r)}let U=new m(new n(9.5,48.08),{textureWidth:768,textureHeight:512,multisample:0,shader:x});U.rotation.x=-g*.5,U.position.z=-12;let W=U.material;W.uniforms.grain.value=t;let G=U.onBeforeRender;U.onBeforeRender=function(...e){e[0].extensions.has(`EXT_color_buffer_float`)||e[0].extensions.has(`EXT_color_buffer_half_float`)?G.apply(U,e):(W.uniforms.hasMirror.value=0,W.uniforms.tDiffuse.value=t,W.uniforms.textureMatrix.value=new h)},e.add(U);let K=new c({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 st; varying float d;
   void main(){
      vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
      st=uv;d=-v.z;
      v.z+=.17;
      v.xy+=position.xy*min(3.1,.76+.24*d);
      gl_Position=projectionMatrix*v;
   }`,fragmentShader:`varying vec2 st; varying float d;
   void main(){
      float r=length(st-.5);
      float h=(.20*exp(-r*5.)+.44*exp(-r*16.)+.43*exp(-r*32.))*(1.-smoothstep(.38,.5,r));
      gl_FragColor=vec4(vec3(1.,.682,.425),h*min(1.,10./d));
      #include <colorspace_fragment>
   }`}),q=new p(new n,K,V.length);return V.forEach((e,t)=>q.setMatrixAt(t,new h().makeTranslation(...e))),q.frustumCulled=!1,e.add(q),e}export{S as buildBrama};