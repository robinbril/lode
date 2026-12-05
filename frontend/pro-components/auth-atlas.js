// Module 959390
{"use strict";var a=e.i(843476);e.s(["AppleIcon",0,function({className:e}){return(0,a.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:"currentColor",className:e,children:(0,a.jsx)("path",{d:"M17.05 12.54c.03 3.23 2.83 4.3 2.86 4.32-.02.08-.45 1.54-1.48 3.05-.89 1.3-1.81 2.6-3.26 2.63-1.43.03-1.89-.85-3.53-.85-1.63 0-2.14.82-3.5.88-1.4.05-2.47-1.41-3.37-2.71-1.84-2.66-3.25-7.51-1.36-10.79a5.24 5.24 0 0 1 4.45-2.69c1.39-.03 2.7.94 3.54.94.85 0 2.43-1.16 4.1-.99.7.03 2.66.28 3.92 2.12-.1.06-2.34 1.36-2.37 4.09ZM14.36 4.57c.75-.9 1.26-2.15 1.12-3.4-1.08.04-2.39.72-3.16 1.62-.69.8-1.3 2.07-1.14 3.29 1.2.09 2.43-.61 3.18-1.51Z"})})},"GithubIcon",0,function({className:e}){return(0,a.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:"currentColor",className:e,children:(0,a.jsx)("path",{d:"M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-1.87c-3.06.67-3.71-1.47-3.71-1.47-.5-1.28-1.22-1.62-1.22-1.62-1-.68.07-.67.07-.67 1.11.08 1.69 1.14 1.69 1.14.98 1.69 2.58 1.2 3.21.92.1-.71.39-1.2.7-1.48-2.44-.28-5.01-1.22-5.01-5.43 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.9 0 0 .92-.3 3.02 1.12a10.4 10.4 0 0 1 5.5 0c2.1-1.42 3.02-1.12 3.02-1.12.6 1.5.22 2.62.11 2.9.7.77 1.13 1.75 1.13 2.95 0 4.22-2.58 5.15-5.03 5.42.4.35.75 1.03.75 2.08v3.08c0 .3.2.64.76.53A11 11 0 0 0 12 1z"})})},"GoogleIcon",0,function({className:e}){return(0,a.jsxs)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",className:e,children:[(0,a.jsx)("path",{fill:"#4285F4",d:"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"}),(0,a.jsx)("path",{fill:"#34A853",d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"}),(0,a.jsx)("path",{fill:"#FBBC05",d:"M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"}),(0,a.jsx)("path",{fill:"#EA4335",d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38z"})]})}])},96398,e=>{"use strict";var a=e.i(843476),t=e.i(80075),o=e.i(956850),l=e.i(221663),u=e.i(753604),r=e.i(271645),n=e.i(647163);let i=e=>{let a=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);return a?[Number.parseInt(a[1],16)/255,Number.parseInt(a[2],16)/255,Number.parseInt(a[3],16)/255]:[1,1,1]},c=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,s=`#version 300 es
precision highp float;
uniform vec2 iResolution;
uniform float iTime;
uniform float uTimeSpeed;
uniform float uColorBalance;
uniform float uWarpStrength;
uniform float uWarpFrequency;
uniform float uWarpSpeed;
uniform float uWarpAmplitude;
uniform float uBlendAngle;
uniform float uBlendSoftness;
uniform float uRotationAmount;
uniform float uNoiseScale;
uniform float uGrainAmount;
uniform float uGrainScale;
uniform float uGrainAnimated;
uniform float uContrast;
uniform float uGamma;
uniform float uSaturation;
uniform vec2 uCenterOffset;
uniform float uZoom;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
out vec4 fragColor;
#define S(a,b,t) smoothstep(a,b,t)
mat2 Rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
vec2 hash(vec2 p){p=vec2(dot(p,vec2(2127.1,81.17)),dot(p,vec2(1269.5,283.37)));return fract(sin(p)*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);float n=mix(mix(dot(-1.0+2.0*hash(i+vec2(0.0,0.0)),f-vec2(0.0,0.0)),dot(-1.0+2.0*hash(i+vec2(1.0,0.0)),f-vec2(1.0,0.0)),u.x),mix(dot(-1.0+2.0*hash(i+vec2(0.0,1.0)),f-vec2(0.0,1.0)),dot(-1.0+2.0*hash(i+vec2(1.0,1.0)),f-vec2(1.0,1.0)),u.x),u.y);return 0.5+0.5*n;}
void mainImage(out vec4 o, vec2 C){
  float t=iTime*uTimeSpeed;
  vec2 uv=C/iResolution.xy;
  float ratio=iResolution.x/iResolution.y;
  vec2 tuv=uv-0.5+uCenterOffset;
  tuv/=max(uZoom,0.001);

  float degree=noise(vec2(t*0.1,tuv.x*tuv.y)*uNoiseScale);
  tuv.y*=1.0/ratio;
  tuv*=Rot(radians((degree-0.5)*uRotationAmount+180.0));
  tuv.y*=ratio;

  float frequency=uWarpFrequency;
  float ws=max(uWarpStrength,0.001);
  float amplitude=uWarpAmplitude/ws;
  float warpTime=t*uWarpSpeed;
  tuv.x+=sin(tuv.y*frequency+warpTime)/amplitude;
  tuv.y+=sin(tuv.x*(frequency*1.5)+warpTime)/(amplitude*0.5);

  vec3 colLav=uColor1;
  vec3 colOrg=uColor2;
  vec3 colDark=uColor3;
  float b=uColorBalance;
  float s=max(uBlendSoftness,0.0);
  mat2 blendRot=Rot(radians(uBlendAngle));
  float blendX=(tuv*blendRot).x;
  float edge0=-0.3-b-s;
  float edge1=0.2-b+s;
  float v0=0.5-b+s;
  float v1=-0.3-b-s;
  vec3 layer1=mix(colDark,colOrg,S(edge0,edge1,blendX));
  vec3 layer2=mix(colOrg,colLav,S(edge0,edge1,blendX));
  vec3 col=mix(layer1,layer2,S(v0,v1,tuv.y));

  vec2 grainUv=uv*max(uGrainScale,0.001);
  if(uGrainAnimated>0.5){grainUv+=vec2(iTime*0.05);}
  float grain=fract(sin(dot(grainUv,vec2(12.9898,78.233)))*43758.5453);
  col+=(grain-0.5)*uGrainAmount;

  col=(col-0.5)*uContrast+0.5;
  float luma=dot(col,vec3(0.2126,0.7152,0.0722));
  col=mix(vec3(luma),col,uSaturation);
  col=pow(max(col,0.0),vec3(1.0/max(uGamma,0.001)));
  col=clamp(col,0.0,1.0);

  o=vec4(col,1.0);
}
void main(){
  vec4 o=vec4(0.0);
  mainImage(o,gl_FragCoord.xy);
  fragColor=o;
}
`,v=new WeakMap;e.s(["Grainient",0,function({timeSpeed:e=.25,colorBalance:f=0,warpStrength:d=1,warpFrequency:m=5,warpSpeed:h=2,warpAmplitude:p=50,blendAngle:y=0,blendSoftness:g=.05,rotationAmount:x=500,noiseScale:A=2,grainAmount:w=.1,grainScale:C=2,grainAnimated:S=!1,contrast:b=1.5,gamma:B=1,saturation:R=1,centerX:F=0,centerY:G=0,zoom:M=.9,color1:W="#FFB38A",color2:T="#2563EB",color3:k="#7DD3C0",className:z=""}){let j=(0,r.useRef)(null);return(0,r.useEffect)(()=>{let e=j.current;if(!e)return;let a=new l.Renderer({webgl:2,alpha:!0,antialias:!1,dpr:Math.min(window.devicePixelRatio||1,2)}),r=a.gl,n=r.canvas;n.style.width="100%",n.style.height="100%",n.style.display="block",e.appendChild(n);let i=new u.Triangle(r),f=new o.Program(r,{vertex:c,fragment:s,uniforms:{iTime:{value:0},iResolution:{value:new Float32Array([1,1])},uTimeSpeed:{value:.25},uColorBalance:{value:0},uWarpStrength:{value:1},uWarpFrequency:{value:5},uWarpSpeed:{value:2},uWarpAmplitude:{value:50},uBlendAngle:{value:0},uBlendSoftness:{value:.05},uRotationAmount:{value:500},uNoiseScale:{value:2},uGrainAmount:{value:.1},uGrainScale:{value:2},uGrainAnimated:{value:0},uContrast:{value:1.5},uGamma:{value:1},uSaturation:{value:1},uCenterOffset:{value:new Float32Array([0,0])},uZoom:{value:.9},uColor1:{value:new Float32Array([1,1,1])},uColor2:{value:new Float32Array([1,1,1])},uColor3:{value:new Float32Array([1,1,1])}}}),d=new t.Mesh(r,{geometry:i,program:f});v.set(e,{renderer:a,program:f,mesh:d});let m=()=>{let t=e.getBoundingClientRect(),o=Math.max(1,Math.floor(t.width)),l=Math.max(1,Math.floor(t.height));a.setSize(o,l);let u=f.uniforms.iResolution.value;u[0]=r.drawingBufferWidth,u[1]=r.drawingBufferHeight,a.render({scene:d})},h=new ResizeObserver(m);h.observe(e),m();let p=0,y=!0,g=!document.hidden,x=performance.now(),A=e=>{f.uniforms.iTime.value=(e-x)*.001,a.render({scene:d}),p=requestAnimationFrame(A)},w=()=>{y&&g&&0===p&&(p=requestAnimationFrame(A))},C=()=>{0!==p&&(cancelAnimationFrame(p),p=0)},S=new IntersectionObserver(([e])=>{(y=e.isIntersecting)?w():C()},{threshold:0});S.observe(e);let b=()=>{(g=!document.hidden)?w():C()};return document.addEventListener("visibilitychange",b),w(),()=>{C(),h.disconnect(),S.disconnect(),document.removeEventListener("visibilitychange",b),v.delete(e),r.getExtension("WEBGL_lose_context")?.loseContext();try{e.removeChild(n)}catch{}}},[]),(0,r.useEffect)(()=>{let a=j.current;if(!a)return;let t=v.get(a);if(!t)return;let{program:o}=t,l=o.uniforms;l.uTimeSpeed.value=e,l.uColorBalance.value=f,l.uWarpStrength.value=d,l.uWarpFrequency.value=m,l.uWarpSpeed.value=h,l.uWarpAmplitude.value=p,l.uBlendAngle.value=y,l.uBlendSoftness.value=g,l.uRotationAmount.value=x,l.uNoiseScale.value=A,l.uGrainAmount.value=w,l.uGrainScale.value=C,l.uGrainAnimated.value=+!!S,l.uContrast.value=b,l.uGamma.value=B,l.uSaturation.value=R,l.uCenterOffset.value=new Float32Array([F,G]),l.uZoom.value=M,l.uColor1.value=new Float32Array(i(W)),l.uColor2.value=new Float32Array(i(T)),l.uColor3.value=new Float32Array(i(k))},[e,f,d,m,h,p,y,g,x,A,w,C,S,b,B,R,F,G,M,W,T,k]),(0,a.jsx)("div",{ref:j,className:(0,n.cn)("size-full overflow-hidden",z)})}])},73150,e=>{"use strict";var a=e.i(843476);e.i(561763);var t=e.i(219787);e.s(["AuthAtlasPreview",0,function(){return(0,a.jsx)("div",{className:"w-full",children:(0,a.jsx)(t.AuthAtlas,{})})}])}