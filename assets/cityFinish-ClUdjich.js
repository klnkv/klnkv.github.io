import{$ as e}from"./index-D7vqbV9g.js";import{Bt as t,Ct as n,E as r,Ft as i,Gt as a,H as o,It as s,L as c,N as l,Nt as u,P as d,Pt as f,S as p,Xt as m,Yt as h,Zt as g,_,bt as v,ct as y,dt as b,en as x,h as S,k as C,lt as w,pt as T,ut as E,wt as D,yt as O}from"./episodeSets-DHHUXXm_.js";import{r as k}from"./setScenes-CiYXrgyY.js";var A=[`R05`,`C04`,`C05`,`C07`,`C09`,`R02`,`R03`,`L01`,`C01`,`R06`];async function j(t=e){let n=new a,r={},i=A.flatMap(e=>(r[e]=[],[`Color`,`NormalGL`,e===`R06`?`Roughness`:`ARM`].map(async(i,a)=>{let o=await n.loadAsync(t(`materials/r10/`+e+`-`+i+`.webp`));o.wrapS=o.wrapT=u,o.anisotropy=4,a||(o.colorSpace=f),r[e][a]=o}))),o=()=>A.forEach(e=>r[e].forEach(e=>e.dispose()));if((await Promise.allSettled(i)).some(e=>e.status===`rejected`))throw o(),Error(`City material maps unavailable`);return{maps:r,release:o}}var M=`
float h07(vec2 p) {
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float n07(vec2 p){
 vec2 a=floor(p),b=fract(p); b=b*b*(3.-2.*b);
 return mix(mix(h07(a),h07(a+vec2(1,0)),b.x),mix(h07(a+vec2(0,1)),h07(a+1.),b.x),b.y);
}
float f07(vec2 p){
 mat2 r=mat2(1.71,1.08,-1.08,1.71);
 return n07(p)*.53+n07(r*p)*.27+n07(r*r*p)*.14+n07(r*r*r*p)*.06;
}
float puddle07(vec2 p){
 float b=f07(p*vec2(.43,.82)+8.)*.75+.25*n07(p*4.);
 return smoothstep(.515,.63,b);
}`;function N(e,t,n,r=0,i=7){let[a,o,s]=e[t],c=new T({map:a,normalMap:o,roughnessMap:s,metalness:r,roughness:.94});return c.normalScale.setScalar(t===`C05`?.66:t===`C09`?1.12:.72),c.customProgramCacheKey=()=>`T07-`+t+`-`+n+`-`+i+`-`+r,c.onBeforeCompile=e=>{e.vertexShader=`varying vec3 yPos; varying vec2 yEdge; varying float yID;
`+e.vertexShader.replace(`#include <uv_vertex>`,`
 #include <uv_vertex>
 vec3 size07=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vec2 side07=abs(normal.x)>.5?size07.zy:(abs(normal.y)>.5?size07.xz:size07.xy);
 yPos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
 yEdge=min(uv,1.-uv)*side07;
 yID=fract(dot(instanceMatrix[3].xyz,vec3(.381,.439,.157)));
 vMapUv=uv*side07/${n.toFixed(3)}+vec2(yID,.27*yID);
 vNormalMapUv=vRoughnessMapUv=vMapUv;
 `),e.fragmentShader=M+`
varying vec3 yPos; varying vec2 yEdge; varying float yID;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
 #include <color_fragment>
 vec2 face07=vec2(yPos.x+yPos.z,yPos.y);
 float dust07=f07(yPos.xz*.68+yPos.yy*.21);
 float speck07=n07(face07*145.);
 float edge07=min(yEdge.x,yEdge.y);
 float salt07=f07(face07*3.7);
 float rain07=f07(face07*vec2(6.,.27)+.4*salt07);
 float base07=1.-smoothstep(.02,1.1+salt07*.83,yPos.y);
 float damp07=clamp(.38*base07+.54*smoothstep(.48,.79,rain07),0.,1.);
 diffuseColor.rgb*=.72+yID*.32+dust07*.43;
 ${t===`C05`?`
 vec2 p=yPos.xz;
 float wet07=puddle07(p);
 ${i===7?`
 float tyre07=1.-smoothstep(.07,.21,abs(abs(p.x+.65*sin(.16*p.y))-1.14));
 float wall07=length(max(abs(vec2(abs(p.x)-13.,p.y+6.))-vec2(8.5,11.5),0.));
 float line07=1.-smoothstep(.032,.055,abs(abs(p.x)-3.83));
 line07*=step(-9.,p.y)*step(p.y,17.)*smoothstep(.37,.61,n07(p*13.)*.4+.6*dust07);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.36,.105),.65*line07);
 diffuseColor.rgb*=mix(.17,1.,smoothstep(.0,.89,wall07))*(1.-.40*tyre07)*(.42+.55*dust07)*mix(1.,.37,wet07);
`:`
 float tyre07=1.-smoothstep(.03,.31,abs(abs(p.x)-.965));
 diffuseColor.rgb*= (.36+.52*dust07)*(1.-.36*tyre07)*mix(1.,.32,wet07);
 `}
 damp07=wet07;
 `:`
 diffuseColor.rgb*=1.-.44*damp07-.25*base07;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.19,.125),.13*smoothstep(.46,.8,dust07)*speck07);
 `}
 ${t===`R03`||t===`C07`||t===`C04`||t===`R05`?`
 float wetLine07=fract((yPos.z+17.38)/3.79);
   float run07=1.-smoothstep(.01,.075,min(wetLine07,1.-wetLine07));
   diffuseColor.rgb*=1.-run07*(.27+.31*rain07);
   float leak07=smoothstep(.5,.8,rain07)*(.35+.65*smoothstep(3.,8.,yPos.y));
 diffuseColor.rgb*=1.-.72*leak07;
 float panel07=smoothstep(.0,.07,abs(fract(yPos.y/1.53+.14)-.5));
   float age07=smoothstep(.0,.36,salt07-.20);
   diffuseColor.rgb*=mix(vec3(.29,.51,.55),vec3(.64,.85,.90),smoothstep(2.45,2.51,yPos.y+.085*age07));
   diffuseColor.rgb*=.92+.08*panel07;
   float peel07=smoothstep(.54,.68,salt07*.44+rain07*.23+speck07*.13+base07*.29);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.147,.132,.108)*(.5+salt07),peel07*.86);
 diffuseColor.rgb*=.67+.33*smoothstep(.0,.26,edge07);
 `:``}
 ${r>0?`
 float rust07=smoothstep(.625,.797,salt07*.37+rain07*.32+.17*speck07+.19*base07+.18*(1.-smoothstep(.0,.04,edge07))+.14*yID);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.059,.016)*(.36+speck07),rust07);
 float scratch07=step(.88,n07(face07*vec2(6.,410.)+salt07*4.))*(1.-smoothstep(.0,.12,edge07));
 diffuseColor.rgb+=vec3(.17)*scratch07;
 `:``}
 `).replace(`#include <roughnessmap_fragment>`,`
 #include <roughnessmap_fragment>
 roughnessFactor=mix(clamp(roughnessFactor,.37,.98),.15,damp07*.82);
 `).replace(`#include <metalnessmap_fragment>`,`
 #include <metalnessmap_fragment>
 ${r>0?`metalnessFactor*=1.-rust07; roughnessFactor=mix(roughnessFactor,.9,rust07);`:``}
 `)},c}function P(e,t){let r=t===17,[i,a,o]=t===8?[4,48,.451]:t===10?[10,40,.031]:r?[360,360,-.53]:[48,48,.006],s=new k(new n(i,a),{textureWidth:e?512:1024,textureHeight:e?320:640,multisample:0,clipBias:2e-4});s.name=`City / shallow water`,s.rotation.x=-Math.PI/2,s.position.set(t===8?3:0,o,0);let c=s.material;return c.transparent=!0,c.depthWrite=!1,c.vertexShader=`varying vec3 ground07;
`+c.vertexShader.replace(`void main() {`,`void main() { ground07=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=M+`
 varying vec3 ground07;
 varying vec4 vUv;
 uniform sampler2D tDiffuse;
 void main(){
 vec2 p=ground07.xz;
 float wet=${r?`1.0`:t===8?`puddle07(p)*.64`:`puddle07(p)`};
 if(wet<.015)discard;
 vec2 uv=vUv.xy/vUv.w;
 vec2 ripple=vec2(n07(p*48.),n07(p*vec2(18.,123.)))-.5;
 uv+=ripple*(.017-.012*wet);
 ${r?`uv.y+=(f07(p*vec2(.7,5.))-.5)*.079;uv.x+=(f07(p*vec2(.57,2.))-.5)*.024;`:``}
 vec2 delta=vec2(.0006,.0035)*(1.3-wet);
 vec3 spec=texture2D(tDiffuse,uv).rgb*.4+.30*(texture2D(tDiffuse,uv+delta).rgb+texture2D(tDiffuse,uv-delta).rgb);
 float grazing=1.-abs(normalize(cameraPosition-ground07).y);
 gl_FragColor=vec4(spec*vec3(.74,.86,.93),wet*(.13+.69*grazing*grazing));
 ${r?`gl_FragColor.rgb=mix(vec3(.015,.054,.059),spec*vec3(.57,.79,.87),.17+.67*grazing);gl_FragColor.a=.91*(1.-smoothstep(34.,145.,length(p)));`:``}
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,s}function F(e,t,n,i){let a=e.userData.townId,s=7619+a-7,c=()=>(s=s*16807%2147483647)/2147483647,u={road:N(t,`C05`,3.9,0,a),ballast:N(t,`C01`,1.91),lime:N(t,`R05`,2.98),blue:N(t,`C04`,3.7),paver:N(t,`C01`,1.1),paint:N(t,`C01`,1.72),white:new E({color:new p(3.3,3.05,2.37)}),river:new T({roughness:.31}),wall:N(t,`R03`,3.62),concrete:N(t,`C07`,3.4),precast:N(t,`C01`,2.5),iron:N(t,`R02`,1.37,.42),gate:N(t,`C09`,2.34,.47),zinc:N(t,`R06`,1.2,.68),wood:N(t,`L01`,2.2),glass:new T({color:4744048,roughness:.27,metalness:.37}),lit:new T({color:12093272,emissive:16755539,emissiveIntensity:1.45}),lamp:new E({color:new p(7,3.2,.83)}),bark:new T({color:4733742,roughness:.98})};for(let e of[`glass`,`lit`]){let n=u[e];n.onBeforeCompile=e=>{e.fragmentShader=M+`
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
   #include <emissivemap_fragment>
   float grime=f07(vMapUv*vec2(34.,2.));
   float edge=min(min(vMapUv.x,1.-vMapUv.x),min(vMapUv.y,1.-vMapUv.y));
   vec3 view07=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float sky07=smoothstep(-.24,.04,view07.y+.11*n07(view07.xz*14.));
   totalEmissiveRadiance+=vec3(.14,.23,.29)*sky07;
   totalEmissiveRadiance*=smoothstep(.0,.08,edge)*(.45+grime*.63);
   diffuseColor.rgb*=.55+grime*.61;
   `)},n.map=t.R06[0]}let d=new Map,f=new O;function m(e,t,n,r=16777215){let i=e+(t?` / tube`:` / box`);d.has(i)||d.set(i,{kind:e,cyl:t,mats:[],colors:[]});let a=d.get(i);a.mats.push(n.clone()),a.colors.push(new p(r))}function v(e,t,n,r,i,a,o,s=16777215){f.position.set(t,n,r),f.scale.set(i,a,o),f.rotation.set(0,0,0),f.updateMatrix(),m(e,!1,f.matrix,s)}let x=new g(0,1,0);function C(e,t,n,r,i=16777215){let a=n.clone().sub(t);f.position.lerpVectors(t,n,.5),f.scale.set(r,a.length(),r),f.quaternion.setFromUnitVectors(x,a.normalize()),f.updateMatrix(),m(e,!0,f.matrix,i)}let k=e.children.slice();for(let e of k)if(e instanceof o){for(let t=0;t<e.count;t++){let n=new y;e.getMatrixAt(t,n);let[r,i,o]=n.elements.slice(12,15),s=n.elements[0],l=e.name.startsWith(`c:`),u=n.elements[10],d=n.elements[5],f=e.name===`b:iron`||l,p=e.name===`b:shine`,h=e.name===`b:lamp`,g=e.name===`b:oak`,_=e.name===`b:stucco`;if(a!==7){let t=`precast`,y=16777215;if(h?t=`lamp`:f?(t=`iron`,y=10200738):g&&(t=`wood`,y=10459018),a===8){if(s>45&&(t=`ballast`,y=9604485),_&&(t=`lime`,y=16440751),f&&u>50&&(t=`zinc`,y=9734266),f&&s>3.9&&(t=`gate`,y=9873831),p){t=c()<.54?`lit`:`glass`,v(`precast`,r,i-.77,o+.06,1.79,.11,.26),v(`iron`,r,i+.25,o+.04,1.44,.045,.063);for(let e of[-.345,.345])v(`iron`,r+e,i,o+.05,.023,1.3,.06)}if(g){y=c()<.43?8681575:12890262;for(let e of[-.76,.76]){v(`iron`,r+e,.108,o,.34,.025,.19,6641475);for(let t of[-.119,.119])v(`zinc`,r+e+t,.136,o,.055,.04,.058,9535852)}}}else if(a===10){let e=Math.sign(r);if(_){let n=Math.round((o+16)/10)+(e>0?4:0);t=[`lime`,`blue`,`wall`,`lime`,`blue`,`lime`,`lime`,`wall`][n],y=[16106637,13227217,15185820,16770750,14737106,14527123,14338981,16637361][n]}if(s>30&&(t=`ballast`,y=7365460),s<.7&&u<.7&&d<.03&&(t=`paver`,y=[13022104,9668473,12038048,10196365,12236461][Math.floor(c()*5)],n.elements[13]+=(c()-.5)*.006,n.elements[12]+=(c()-.5)*.012,n.elements[14]+=(c()-.5)*.012),p){if(i<2&&Math.abs((o+16)/10-Math.round((o+16)/10))<.01)n.elements[5]=.28,n.elements[13]=2.3;else{v(`precast`,r-e*.067,i-.82,o,.31,.116,1.48,14996923);for(let t of[-.606,.606])v(`lime`,r-e*.017,i,o+t,.17,1.73,.136,15851983);if(v(`wood`,r-e*.049,i,o,.055,1.4,.044,9996662),v(`wood`,r-e*.049,i+.232,o,.055,.047,.94,11310454),v(`lime`,r-e*.065,i+.85,o,.26,.141,1.5,16773067),v(`precast`,r-e*.101,i+.945,o,.34,.075,1.61,16773067),c()>.54&&i>3){for(let t of[-.74,.74])v(`iron`,r-e*.19,i-.5,o+t,.33,.036,.03);v(`iron`,r-e*.33,i-.49,o,.032,.04,1.52);for(let t=-.69;t<.71;t+=.117)v(`iron`,r-e*.33,i-.655,o+t,.015,.34,.015)}}t=c()<.26?`lit`:`glass`}if(g){for(let e of[-.62,.62])v(`precast`,r,1.18,o+e,.25,2.36,.14,11904649);v(`precast`,r,2.52,o,.33,.167,1.49,16313292),v(`precast`,r-e*.18,.084,o,.49,.149,1.4,11972261);for(let t of[-.245,.245])for(let n of[.63,1.55])v(`wood`,r-e*.075,n,o+t,.047,.655,.365,10192233);for(let t of[-.063,.063])v(`zinc`,r-e*.124,1.04,o+t,.06,.242,.034,11700571)}}else p&&(t=`river`,y=2245452),s===6&&(t=`road`,y=12368046),d>2&&!f&&(t=`concrete`),f&&(t=s>.2?`iron`:`zinc`,y=s>.2?8690840:10327438),e.name===`b:enamel`&&(t=`paint`,y=14603435);m(t,l,n,y);continue}if(Math.abs(i-1.7)<.01&&o>5.5&&o<5.62&&!l)continue;let b=`iron`;if(e.name===`b:stone`&&(b=s>40?`road`:`precast`),e.name===`b:stucco`&&(b=`wall`),e.name===`b:iron`&&Math.abs(s-2.4)<.01&&(b=`gate`),e.name===`b:shine`&&(b=c()>.71?`lit`:`glass`),e.name===`b:lamp`&&(b=`lamp`),e.name===`b:oak`&&(b=`wood`),l&&i>8&&(b=`zinc`),m(b,l,n,b===`wall`?12108743:b===`gate`?r<0?10140090:13153434:b===`iron`?11119779:16777215),b===`glass`||b===`lit`){for(let e of[-.48,.48])v(`iron`,r+e,i,o+.035,.032,1.37,.062);v(`iron`,r,i+.16,o+.046,2.09,.039,.068),v(`precast`,r,i-.76,o+.04,2.27,.095,.29)}if(b===`wood`){for(let e of[-.89,.89])v(`iron`,r+e,.51,o,.065,1.03,2.13);for(let e of[.14,.87])v(`wood`,r,e,o+1.07,2.09,.103,.065)}}e.removeFromParent(),e.dispose(),e.geometry.dispose(),e.material.dispose()}let A=(e,t,n)=>new g(e,t,n);function j(t,n,r,i,a,o){let s=new D(i,a,o,2);s.position.set(t,n,r),e.add(s)}if(a===8){for(let e of[9,17])for(let t of[-.76,.76]){v(`zinc`,e+t,.229,0,.091,.025,53,15195856),v(`iron`,e+t,.105,0,.157,.022,53,6704441);for(let n=-24;n<=24;n+=8){v(`iron`,e+t,.174,n,.108,.072,.72,11639690);for(let r of[-.28,-.12,.12,.28])v(`zinc`,e+t,.173,n+r,.151,.035,.035)}}for(let e=-23.5;e<24;e+=1)for(let t of[1.135,4.865]){v(`precast`,t,.419,e,.287,.061,.986,c()>.5?13221280:13946560),v(`paint`,t+(t>3?-.32:.32),.446,e,.127,.008,.985,c()>.12?16171851:9598775);for(let n=0;n<9;n++)v(`precast`,t,.454,e-.438+n*.108,.2,.013,.028,12102545)}for(let e of[1,5])v(`iron`,e,3.282,0,.118,.286,45.03,7832963),v(`iron`,e,3.044,0,.13,.119,45.03,7901582);for(let e=-4;e<=4;e++){let t=e*5;v(`iron`,3,3.136,t,4,.174,.113);for(let e of[2,4]){v(`concrete`,e,.612,t,.328,.34,.328),v(`iron`,e,.81,t,.248,.07,.248);for(let n of[-1,1])C(`iron`,A(e,2.45,t),A(e+n*.878,3.104,t),.043);for(let n of[-1,1])C(`iron`,A(e,2.46,t),A(e,3.15,t+n*1.24),.039)}v(`iron`,3,3.122,t+.94,.238,.15,1.68),e!==2&&(v(`white`,3,3.029,t+.94,.154,.046,1.48),(e%2==0||e===1)&&j(3,2.94,t+.94,16772804,11+c()*8,6.2))}for(let e of[-16,0,16])j(6.25,3.82,e,16759152,23,9);for(let e of[.66,3.13,5.94])v(`precast`,-11,e,1.09,14.11,.191,.31,16247753);for(let e=0;e<=5;e++)v(`lime`,-17.98+e*2.5,3.1,1.17,.31,5.76,.28,16770239);for(let e of[-18,-4]){C(`iron`,A(e,.19,1.19),A(e,6.2,1.19),.094);for(let t=.6;t<6;t+=1.44)v(`zinc`,e,t,1.19,.23,.09,.218)}for(let e=0;e<1400;e++)v(`precast`,(e%2?9:17)+(c()-.5)*3.38,.012,c()*52-26,.05+c()*.12,.02+c()*.046,.045+c()*.122,c()>.6?5920078:9800568)}else if(a===10){for(let e of[-1,1])for(let t=0;t<4;t++){let n=-16+10*t,r=5.6+t%3*1.4,i=e*6;v(`concrete`,i,.31,n,.149,.59,8,14339253);for(let e of[2.952,r-.094,r+.14])v(`precast`,i,e,n,.33,.128,8.09,13814459);for(let t=-3.88;t<4;t+=.31)v(`lime`,i-e*.114,r-.266,n+t,.21,.177,.145,15259312);for(let t of[-1,1]){let a=n+t*3.81;for(let t=.32;t<r-.34;t+=.45)v(`precast`,i-e*.036,t,a,.175,.423,.375,12826785);if(t===1){let t=i-e*.222;C(`iron`,A(t,.243,a),A(t,r+.23,a),.071),C(`iron`,A(t,.243,a),A(t-e*.236,.13,a),.071);for(let e=.69;e<r;e+=1.42)v(`zinc`,t,e,a,.172,.069,.187)}}let a=i-e*.471;v(`iron`,i-e*.225,2.76,n,.532,.055,.07),v(`iron`,a,2.72,n,.296,.047,.29),v(`lamp`,a,2.596,n,.147,.212,.145),v(`iron`,a,2.466,n,.208,.05,.201),t!==0&&j(a,2.372,n,16756313,8+c()*10,5.1)}for(let e=0;e<42;e++)for(let t of[-1,1])v(`precast`,t*5.291,.073,e-20.5,.219,.143,.979,13220254),v(`precast`,t*5.7,.058,e-20.5,.565,.115,.984,10984847);for(let e of[-13,1,13])j(-3.85,3.023,e,16764813,28+c()*11,8),v(`iron`,-4.5,.281,e,.241,.513,.241),v(`iron`,-3.85,3.23,e,.417,.112,.29)}else if(a===17){for(let e of[-1,1]){let t=e*3.5;v(`iron`,t,2.688,0,.113,.077,52,6585470),v(`concrete`,e*3.03,1.535,0,.087,.204,52),v(`iron`,e*3.96,1.061,0,.125,.347,52,8164247);for(let e=-26;e<26;e+=1.5)v(`iron`,t,1.618,e,.202,.093,.205),v(`iron`,t,2.079,e,.104,.142,.082),e+1.5<26&&C(`iron`,A(t,1.69,e),A(t,2.547,e+1.5),.017,8161162);for(let t of[-18,18]){let n=e*3.25;v(`concrete`,n,1.852,t,.46,.548,.67);for(let e of[2.14,6.91,7.35]){v(`iron`,n,e,t,.307,.362,.303,9609633);for(let r of[-.093,.093])for(let i of[-.117,.117])v(`zinc`,n+r,e+i,t,.043,.043,.358)}C(`iron`,A(n,5.94,t),A(e*1.917,7.32,t),.082);for(let e=0;e<15;e++)v(`zinc`,n,2.51+.29*e,t,.273,.026,.268,9861218)}for(let e of[-18,0,18])v(`iron`,t,1.87,e,.205,.595,.199),j(t+.65,4.73,e,16759925,41+c()*10,11);for(let t=0;t<24;t++)v(`paint`,e*2.794,1.438,-24.9+t*2.124,.073,.011,2.096,c()>.18?13222313:8419686)}for(let e of[-23,-12,0,12,23]){for(let t of[-.057,.057])v(`zinc`,0,1.435,e+t,5.978,.008,.039,6709080);for(let t of[-1,1])v(`concrete`,t*3.205,.376,e,.824,1.43,1.694)}}if(a===7)for(let t of[-13,13]){let n=Math.sign(t);for(let e of[t-n*8.52,t+n*8.52]){v(`concrete`,e,.52,-6,.11,1.05,23.02),v(`precast`,e,3.42,-6,.14,.18,23.05);for(let n=0;n<7;n++){let r=-17.38+3.79*n;if(v(`concrete`,e,4,r,.25,8,.33),n%3==0){let n=e+Math.sign(e-t)*.245;C(`iron`,new g(n,.2,r),new g(n,8,r),.079);for(let e=.6;e<8;e+=1.72)v(`zinc`,n,e,r,.18,.046,.18)}}}v(`concrete`,t,.51,5.52,17,1.02,.05),v(`zinc`,t,8.29,5.65,17.28,.11,.18);for(let e=-2;e<=2;e++){let n=t+e*2.7;v(`iron`,n,3.63,5.67,2.57,.17,.28);for(let e of[-1.18,0,1.18]){v(`iron`,n+e,1.8,5.659,.067,3.6,.081);for(let t of[.29,1.75,3.26])e&&v(`zinc`,n+e*.91,t,5.699,.29,.082,.065,9668215),v(`zinc`,n+e,t,5.746,.045,.09,.03,9734524)}for(let e of[-.092,.092])v(`zinc`,n+e,1.29,5.69,.027,.3,.09);for(let e of[.09,2.94])v(`iron`,n,e,5.65,2.4,.09,.058);v(`concrete`,n,.045,5.84,2.43,.09,.49)}for(let n of[-1,1]){v(`iron`,t+n*5.4,3.96,5.64,.16,.195,.27);for(let e of[-.43,.43])v(`iron`,t+n*5.4+e,3.89,5.92,.064,.1,.185);let r=t+5.4*n;v(`iron`,r,3.92,5.82,1.1,.08,.51),v(`lamp`,r,3.86,5.91,.88,.06,.14);let i=new D(16759929,13+c()*9,6.5,2);i.position.set(r,3.7,6.07),e.add(i)}for(let e of[t-8,t+8]){v(`iron`,e,4,5.65,.14,8,.13);for(let t=.7;t<8;t+=1.35)v(`zinc`,e,t,5.65,.255,.06,.21)}for(let e of[t-5,t,t+5]){for(let t=8.5;t<9.6;t+=.13)v(`iron`,e,t,-7.98,1.77,.068,.11);for(let t of[9.82,11.28])C(`iron`,new g(e,t,-10),new g(e,t+.1,-10),.29)}}let F=[],I=[];function L(e,t,n,r){let i=c()*Math.PI*2,a=Math.cos(i)*n,o=Math.sin(i)*n;F.push(e.x-a,e.y,e.z-o,e.x+a,e.y,e.z+o,t.x,t.y,t.z);let s=new p(r).multiplyScalar(.45+c()*.74);for(let e of[.55,.65,1.5])I.push(s.r*e,s.g*e,s.b*e)}function R(e,t,r,i){let a=e.clone().add(t);if(C(`bark`,e,a,r,c()>.5?14932942:16777215),i<3)for(let e=0;e<(n?6:13);e++){let e=c()*Math.PI*2;L(a,a.clone().add(new g(Math.sin(e)*.28,c()*.31-.13,Math.cos(e)*.28)),.096,c()>.35?6186030:10123319)}if(i)for(let n=0;n<3;n++){let o=c()*1.8+n*2.094,s=t.length()*(n===0?.85:.49+c()*.23),l=n===0?.23:.98,u=t.clone().normalize().add(new g(Math.cos(o)*l,c()*.6-.15,Math.sin(o)*l)).normalize().multiplyScalar(s);R(n===0?a:e.clone().lerp(a,.45+c()*.54),u,r*(n===0?.69:.49),i-1)}}if(a!==7){let e=(e,t,n,r)=>R(A(e,t,n),A(c()*.38-.19,r,c()*.44-.22),.04+r*.031,4),t=(e,t,n)=>{let r=.044+.33*c()**2;for(let i=0;i<12;i++){let i=A(e+c()*.12,t,n+c()*.118);L(i,i.clone().add(A(c()*.23-.115,r*(c()+.27),c()*.179-.09)),.005+.009*c(),c()>.5?6976557:9598019)}};if(a===8){for(let t of[-1,1])for(let n=0;n<26;n++)e(t*(21+c()*2.3),0,-25+n*1.95,1.02+c()*2.64);for(let t=0;t<26;t++)e(c()*23-21,0,-25+c()*2,.83+c()*2.4);for(let e=0;e<520;e++)t([.43,5.27,6.55,11.11,14.27,19.01][e%6]+c()*.57,0,c()*45-22.5)}else if(a===10)for(let n of[-1,1]){for(let t=0;t<12;t++)e(n*(.4+c()*4.9),0,-20.79+c()*.52,1.14+c()*1.83);for(let t=0;t<3;t++)e(n*(7.47+c()),0,-11+10*t,1.44+c());for(let e=0;e<175;e++)t(n*5.807,.116,c()*38-19)}else if(a===17)for(let n of[-1,1])for(let r of[-1,1])for(let i=0;i<17;i++){let a=n*(4.6+i*1.45),o=r*(26.95+c()*.46);v(`concrete`,a,-.47,o,1.62,.24+c()*.42,2.18,6446927),e(a,-.41,o,1.02+c()*2.82);for(let e=0;e<9;e++)t(a+c()*.96,-.17,o+c()*.73)}}else{for(let e=0;e<23;e++){let t=(e%2?1:-1)*(5+c()*17),n=-22.2+c()*2;R(new g(t,0,n),new g(c()*.42-.21,.76+c()*2.37,c()*.35),.064+c()*.07,4)}for(let e=0;e<18;e++){let t=-5.2+.61*e+c()*.45;R(new g(t,0,-22.4-c()*.3),new g(c()*.6-.3,.54+c()*1.92,c()*.24),.048+c()*.064,4)}for(let e=0;e<650;e++){let t=(e%2?1:-1)*(e<390?4.26-c()*.43:5.34+c()*16),n=e<390?-17+c()*22:5.8+c()*.8;if(e>=390&&Math.abs(t)<19.85&&Math.abs(t)>6.15)continue;let r=.04+c()**3*.39;for(let e=0;e<13;e++){let e=new g(t+c()*.18-.09,.009,n+c()*.24-.12);L(e,e.clone().add(new g(c()*.19-.095,r*(.4+c()),c()*.19-.095)),.004+c()*.009,c()>.53?8486971:11510122)}}}let z=new _;z.setAttribute(`position`,new l(F,3)),z.setAttribute(`color`,new l(I,3)),z.computeVertexNormals();let B=new w(z,new b({vertexColors:!0,side:2}));B.castShadow=B.receiveShadow=!0,B.name=`City / grass and foliage`,e.add(B);for(let[t,{kind:n,cyl:i,mats:s,colors:c}]of d){let l=i?new r(n===`bark`?.65:1,1,1,n===`bark`?5:16):new S,d=new o(l,u[n],s.length);d.name=`T`+a+` / `+t,s.forEach((e,t)=>{d.setMatrixAt(t,e),d.setColorAt(t,c[t])}),d.castShadow=n!==`lamp`&&n!==`white`,d.receiveShadow=!0,e.add(d)}if(a===7)for(let t of[-5,5])for(let n of[-17,1,18]){let r=new D(16759151,(n===1?42:31)*(.72+c()*.45),13,2);r.position.set(t+.65,4.77,n),e.add(r)}let V=P(n,a);i||(V.getRenderTarget().texture.type=h),e.add(V)}function I(e,r,a,o,l,u=7){a.color.set(12705270),a.groundColor.set(6707018),a.intensity=1.09,r.color.set(16766888),r.intensity=1.92,r.position.set(-22,21,-15),u===8&&(r.position.set(25,12,8),r.color.set(16764056),a.intensity=1.29,r.intensity=2.74),u===10&&(r.position.set(-9,16,-23),r.color.set(16759936),r.intensity=2.57,a.intensity=1.46),u===17&&(r.position.set(-24,8,-19),r.color.set(16763289),a.intensity=1.32,r.intensity=2.13),Object.assign(r.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:.2,far:92}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.setScalar(Math.min(l?2048:4096,o.capabilities.maxTextureSize)),r.shadow.normalBias=.026,r.shadow.bias=-12e-5,r.shadow.radius=2,o.shadowMap.needsUpdate=!0,e.fog=new d(9018790,.014);let f=new w(new t(1,32,16),new s({side:1,depthWrite:!1,vertexShader:`varying vec3 ray;
   void main(){ray=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}`,fragmentShader:M+`
   varying vec3 ray;
   void main(){
   vec3 d=normalize(ray);
   vec2 uv=d.xz/(max(.02,d.y)+.17);
   float cloud=f07(uv*2.15+f07(uv*.64)*1.4)*.76+.24*f07(uv*12.0);
   float a=max(dot(d,normalize(vec3(${r.position.toArray().map(e=>e.toFixed(1)).join(`,`)}))),0.);
   vec3 c=mix(vec3(.31,.435,.53),vec3(.032,.081,.185),smoothstep(0.,.69,d.y));
   c=mix(c,vec3(.46,.52,.59)*(.33+cloud),smoothstep(.29,.84,cloud));
   c+=vec3(1.,.69,.39)*(.42*pow(a,9.)+3.4*pow(a,450.));
   gl_FragColor=vec4(mix(vec3(.15,.195,.25),c,smoothstep(-.08,.08,d.y)),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`}));f.frustumCulled=!1,f.renderOrder=-10,e.add(f);let p=new x(1,1,{type:o.extensions.has(`EXT_color_buffer_float`)?c:h,depthTexture:new C(1,1)}),g=new m,_=new i,y=new v(-1,1,1,-1,0,1),b={frame07:{value:p.texture},depth07:{value:p.depthTexture},px07:{value:new m},range07:{value:new m},focus07:{value:8},blur07:{value:1}},S=new w(new n(2,2),new s({uniforms:b,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D frame07,depth07;
   uniform vec2 px07,range07;
   uniform float focus07,blur07;
   varying vec2 tc;
   float depthAt(vec2 p){
    float z=texture2D(depth07,p).x;
    return range07.x*range07.y/(range07.y-(range07.y-range07.x)*z);
   }
   void main(){
    float z=depthAt(tc);
    float coc=clamp(abs(1.-focus07/max(z,.1))*.0014/px07.y,0.,4.)*blur07;
    vec3 total=texture2D(frame07,tc).rgb;
    float weight=1.;
    for(int i=0;i<12;i++){
     float a=float(i)*2.39996;
     vec2 off=vec2(cos(a),sin(a))*sqrt((float(i)+.5)/12.);
     vec2 p=tc+off*px07*max(.64,coc);
     float w=1.-.93*smoothstep(.045,.28,abs(depthAt(p)-z)/max(1.,z));
     total+=texture2D(frame07,p).rgb*w;
     weight+=w;
    }
    vec3 c=total/weight;
    c*=1.-.33*dot(tc-.5,tc-.5);
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}));return _.add(S),{draw(t,n,r=!0){o.getDrawingBufferSize(g);let i=Math.min(1,Math.sqrt((l?13e5:42e5)/(g.x*g.y)));p.setSize(Math.max(1,Math.round(g.x*i)),Math.max(1,Math.round(g.y*i))),b.px07.value.set(1/p.width,1/p.height),b.range07.value.set(t.near,t.far),b.focus07.value=n,b.blur07.value=+!!r,e.fog.color.set(9018790),e.fog instanceof d&&(e.fog.density=.016*Math.min(1,16/Math.max(1,t.position.length()))),o.setRenderTarget(p),o.render(e,t),o.setRenderTarget(null),o.render(_,y)},dispose(){p.dispose(),S.geometry.dispose(),S.material.dispose(),f.removeFromParent(),f.material.dispose(),f.geometry.dispose()}}}export{I as cityCamera,j as cityMaps,F as dressCity};