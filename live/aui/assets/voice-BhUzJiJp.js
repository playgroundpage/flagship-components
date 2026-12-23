import{r as i,j as D}from"./index-DMeyS2e5.js";import{c as I}from"./index-BmlrgKUz.js";import{c as N}from"./range.shared-D_l1y3nE.js";const O={default:[[.55,.55,.6],[.7,.7,.75],[.4,.4,.45]],blue:[[.2,.5,1],[.4,.7,1],[.1,.3,.8]],violet:[[.6,.3,1],[.8,.5,1],[.4,.15,.8]],emerald:[[.15,.75,.55],[.3,.9,.7],[.1,.55,.4]]},S={idle:{speed:.15,amplitude:.04,glow:.15,brightness:.55,pulse:0,saturation:.7},connecting:{speed:.5,amplitude:.1,glow:.45,brightness:.75,pulse:1,saturation:.9},listening:{speed:.4,amplitude:.14,glow:.5,brightness:.85,pulse:0,saturation:1},speaking:{speed:1.4,amplitude:.35,glow:.9,brightness:1,pulse:0,saturation:1},muted:{speed:.06,amplitude:.015,glow:.08,brightness:.35,pulse:0,saturation:.2}},B=`#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,V=`#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 fragColor;

uniform float u_time;
uniform float u_phase;
uniform float u_amplitude;
uniform float u_glow;
uniform float u_brightness;
uniform float u_pulse;
uniform float u_saturation;
uniform vec3 u_color0;
uniform vec3 u_color1;
uniform vec3 u_color2;
uniform float u_dpr;

// Simplex-like noise (3D)
vec3 mod289(vec3 x) { return x - floor(x / 289.0) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x / 289.0) * 289.0; }
vec4 permute(vec4 x) { return mod289((x * 34.0 + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  vec3 i = floor(v + dot(v, vec3(C.y)));
  vec3 x0 = v - i + dot(i, vec3(C.x));
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g, l.zxy);
  vec3 i2 = max(g, l.zxy);
  vec3 x1 = x0 - i1 + C.x;
  vec3 x2 = x0 - i2 + C.y;
  vec3 x3 = x0 - 0.5;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  vec4 j = p - 49.0 * floor(p / 49.0);
  vec4 x_ = floor(j / 7.0);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = (x_ * 2.0 + 0.5) / 7.0 - 1.0;
  vec4 y = (y_ * 2.0 + 0.5) / 7.0 - 1.0;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 g0 = vec3(a0.xy, h.x);
  vec3 g1 = vec3(a0.zw, h.y);
  vec3 g2 = vec3(a1.xy, h.z);
  vec3 g3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(g0,g0), dot(g1,g1), dot(g2,g2), dot(g3,g3)));
  g0 *= norm.x; g1 *= norm.y; g2 *= norm.z; g3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(g0,x0), dot(g1,x1), dot(g2,x2), dot(g3,x3)));
}

void main() {
  vec2 uv = v_uv * 2.0 - 1.0;
  float dist = length(uv);
  float t = u_phase;

  // Perfect circle — hard boundary, soft anti-aliased edge
  float radius = 0.44;
  float circle = 1.0 - smoothstep(radius - 0.008, radius + 0.008, dist);

  if (circle < 0.001) {
    // Outer glow only
    float glowDist = dist - radius;
    float glow = exp(-glowDist * 12.0) * u_glow * 0.4;
    vec3 glowColor = mix(u_color0, u_color1, 0.5);
    fragColor = vec4(glowColor * glow, glow);
    return;
  }

  float n1 = snoise(vec3(uv * 2.0, t * 0.6)) * 0.5 + 0.5;
  float n2 = snoise(vec3(uv * 3.5 + 7.0, t * 0.9)) * 0.5 + 0.5;
  float n3 = snoise(vec3(uv * 1.5 - 3.0, t * 0.4 + 10.0)) * 0.5 + 0.5;

  vec2 distort = vec2(
    snoise(vec3(uv * 2.0 + 5.0, t * 0.7)),
    snoise(vec3(uv * 2.0 + 15.0, t * 0.7))
  ) * u_amplitude * 2.0;
  float n4 = snoise(vec3((uv + distort) * 3.0, t * 0.5)) * 0.5 + 0.5;

  vec3 col = mix(u_color0, u_color1, n1);
  col = mix(col, u_color2, n2 * 0.5);
  col = mix(col, u_color1 * 1.3, n4 * 0.4);

  float vein = pow(n3, 3.0) * u_amplitude * 6.0;
  col += vein * mix(u_color1, vec3(1.0), 0.3);

  float centerDist = dist / radius;
  float depthShade = 1.0 - centerDist * centerDist * 0.4;
  col *= depthShade;

  float rim = pow(centerDist, 4.0) * 0.6;
  col += rim * mix(u_color0, vec3(1.0), 0.5);

  vec2 lightPos = vec2(-0.15, -0.18);
  float specDist = length(uv - lightPos);
  float spec = exp(-specDist * specDist * 30.0) * 0.7;
  col += spec * vec3(1.0);

  vec2 lightPos2 = vec2(0.2, 0.25);
  float spec2 = exp(-length(uv - lightPos2) * 8.0) * 0.15;
  col += spec2 * u_color1;

  float pulseFactor = 1.0 + u_pulse * sin(u_time * 3.5) * 0.35;

  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, u_saturation);

  col *= u_brightness * pulseFactor;

  fragColor = vec4(col, circle);
}`;function F(n,e,s){const u=n.createShader(e);return u?(n.shaderSource(u,s),n.compileShader(u),n.getShaderParameter(u,n.COMPILE_STATUS)?u:(n.deleteShader(u),null)):null}function j(n){const e=n.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,antialias:!0});if(!e)return null;const s=F(e,e.VERTEX_SHADER,B),u=F(e,e.FRAGMENT_SHADER,V);if(!s||!u)return null;const t=e.createProgram();if(e.attachShader(t,s),e.attachShader(t,u),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t);const p=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,p),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const a=e.getAttribLocation(t,"a_position");e.enableVertexAttribArray(a),e.vertexAttribPointer(a,2,e.FLOAT,!1,0,0),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA);const g={u_time:e.getUniformLocation(t,"u_time"),u_phase:e.getUniformLocation(t,"u_phase"),u_amplitude:e.getUniformLocation(t,"u_amplitude"),u_glow:e.getUniformLocation(t,"u_glow"),u_brightness:e.getUniformLocation(t,"u_brightness"),u_pulse:e.getUniformLocation(t,"u_pulse"),u_saturation:e.getUniformLocation(t,"u_saturation"),u_color0:e.getUniformLocation(t,"u_color0"),u_color1:e.getUniformLocation(t,"u_color1"),u_color2:e.getUniformLocation(t,"u_color2"),u_dpr:e.getUniformLocation(t,"u_dpr")};return{gl:e,uniforms:g}}function d(n,e,s){return n+(e-n)*s}const M=i.memo(({state:n="idle",volume:e=0,variant:s="default",className:u})=>{const t=i.useRef(0);t.current=Number.isFinite(e)?N(e,0,1):0;const p=i.useRef(null),a=i.useRef(null),g=i.useRef(0),C=i.useRef(performance.now()),_=i.useRef({value:0,time:C.current}),T=i.useRef({...S.idle}),L=i.useRef({...S.idle});i.useEffect(()=>{L.current={...S[n]}},[n]);const x=O[s],[E,P]=i.useState(!1);i.useEffect(()=>{const l=requestAnimationFrame(()=>P(!0));return()=>{cancelAnimationFrame(l),P(!1)}},[]);const h=i.useCallback(()=>{const l=a.current;if(!l)return;const{gl:o,uniforms:c}=l,f=p.current;if(!f)return;const r=T.current,m=L.current,v=.045;r.speed=d(r.speed,m.speed,v),r.amplitude=d(r.amplitude,m.amplitude,v),r.glow=d(r.glow,m.glow,v),r.brightness=d(r.brightness,m.brightness,v),r.pulse=d(r.pulse,m.pulse,v),r.saturation=d(r.saturation,m.saturation,v);const w=performance.now(),U=(w-C.current)/1e3,b=window.devicePixelRatio||1,z=f.getBoundingClientRect(),R=Math.round(z.width*b),y=Math.round(z.height*b);(f.width!==R||f.height!==y)&&(f.width=R,f.height=y),o.viewport(0,0,R,y),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT);const A=t.current;_.current.value+=(w-_.current.time)/1e3*(r.speed+A*.4),_.current.time=w,o.uniform1f(c.u_time,U),o.uniform1f(c.u_phase,_.current.value),o.uniform1f(c.u_amplitude,r.amplitude+A*.12),o.uniform1f(c.u_glow,r.glow+A*.2),o.uniform1f(c.u_brightness,r.brightness),o.uniform1f(c.u_pulse,r.pulse),o.uniform1f(c.u_saturation,r.saturation),o.uniform3fv(c.u_color0,x[0]),o.uniform3fv(c.u_color1,x[1]),o.uniform3fv(c.u_color2,x[2]),o.uniform1f(c.u_dpr,b),o.drawArrays(o.TRIANGLE_STRIP,0,4),g.current=requestAnimationFrame(h)},[x]);return i.useEffect(()=>{if(!E)return;const l=p.current;if(l&&(a.current=j(l),!!a.current))return g.current=requestAnimationFrame(h),()=>{cancelAnimationFrame(g.current);const o=a.current;o&&o.gl.getExtension("WEBGL_lose_context")?.loseContext(),a.current=null}},[E,h]),D.jsx("canvas",{ref:p,className:I("aui-voice-orb size-16 shrink-0",u),"data-state":n})});M.displayName="VoiceOrb";export{M as V};
