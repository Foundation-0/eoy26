// The warp field: a star tunnel drawn in WebGL. Speed 0 is drifting, 1 is full warp.
// Colours follow the relativistic Doppler effect: light ahead shifts blue, light passing behind shifts red.
const Warp = (() => {
  const canvas = document.getElementById('warp');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const w = { speed: 0.05, target: 0.05, x: 0, y: 0, tx: 0, ty: 0, live: true, ok: false, dist: 0, centre: [0, 0.12] };
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) { canvas.classList.add('flat'); return w; }

  const path = `
    uniform float uTime, uSpeed, uDist, uAspect; uniform vec2 uSteer;
    vec2 bend(float z){ float k = z*z*0.018; return vec2(sin(uTime*.21)*k + uSteer.x*z*.35, cos(uTime*.17)*k*.7 + uSteer.y*z*.35); }
    vec2 project(vec2 p, float z){ vec2 q = (p + bend(z)) / z; q.x /= uAspect; return q; }`;

  const starV = `
    attribute vec4 aStar; attribute vec2 aCorner; ${path}
    varying vec3 vCol; varying float vA; varying vec2 vC;
    void main(){
      float D = 9.0;
      float z = mod(aStar.z*D - uDist*(.7+aStar.w*.6), D) + .06;
      float len = .012 + uSpeed*uSpeed*3.4*(.5+aStar.w);
      vec2 p = vec2(cos(aStar.x), sin(aStar.x))*aStar.y;
      vec2 a = project(p, z), b = project(p, z+len);
      vec2 d = (a-b)*vec2(uAspect,1.); float L = length(d);
      vec2 dir = L > .00001 ? d/L : vec2(1.,0.);
      float wid = (.0016 + .0052*aStar.w*aStar.w)/(.35+z*.5);
      vec2 mid = mix(b, a, aCorner.x);
      vec2 o = dir*(aCorner.x*2.-1.)*wid + vec2(-dir.y,dir.x)*aCorner.y*wid;
      gl_Position = vec4(mid + o/vec2(uAspect,1.), 0., 1.);
      float near = smoothstep(3.2, .25, z);
      vec3 white = vec3(.86,.95,1.), blue = vec3(.22,.52,1.), red = vec3(1.,.25,.12);
      vec3 shift = mix(mix(blue, white, smoothstep(6.,1.8,z)), red, near*.9);
      vCol = mix(white, shift, smoothstep(.04,.4,uSpeed));
      vA = smoothstep(D, D*.72, z)*(.35+.65*aStar.w)*smoothstep(.05,.3,z);
      vC = aCorner;
    }`;
  const starF = `precision mediump float; varying vec3 vCol; varying float vA; varying vec2 vC;
    void main(){ float e = 1.-abs(vC.y); gl_FragColor = vec4(vCol*(.6+.9*vC.x), vA*e*(.18+.82*vC.x)); }`;

  const ringV = `
    attribute vec2 aRing; ${path} varying float vZ;
    void main(){
      float D = 10.0; float z = mod(aRing.y*D - uDist*1.1, D) + .25;
      float swell = 1.5 + .22*sin(aRing.x*3. + z*1.7 + uTime*.6) + .18*sin(z*2.3 - uTime);
      float tw = z*.22*uSpeed;
      vec2 p = vec2(cos(aRing.x+tw), sin(aRing.x+tw))*swell;
      gl_Position = vec4(project(p, z), 0., 1.); vZ = z;
    }`;
  const ringF = `precision highp float; varying float vZ; uniform float uSpeed;
    void main(){ vec3 c = mix(vec3(1.,.27,.14), vec3(.2,.5,1.), smoothstep(.5,3.4,vZ));
      gl_FragColor = vec4(c, (.05+.5*uSpeed)*smoothstep(10.,3.,vZ)*smoothstep(.25,1.2,vZ)); }`;

  const glowV = `attribute vec2 aP; varying vec2 vP; void main(){ vP = aP; gl_Position = vec4(aP,0.,1.); }`;
  const glowF = `precision mediump float; varying vec2 vP; uniform float uTime,uSpeed,uDist,uAspect; uniform vec2 uSteer;
    float h(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
    void main(){
      vec2 p = vP - uSteer*.35/vec2(uAspect,1.) - vec2(sin(uTime*.21)*.16/uAspect, cos(uTime*.17)*.11);
      p.x *= uAspect; float r = length(p), a = atan(p.y,p.x);
      vec2 ray = vec2(cos(a),sin(a));
      float sh = n(ray*7. + vec2(log(r+.02)*.8 + mod(uDist,512.)*.45, 3.));
      sh *= n(ray*19. + vec2(3., log(r+.02)*1.4 + mod(uDist,512.)*.8));
      float s = uSpeed;
      vec3 blue = vec3(.13,.36,1.), ice = vec3(.75,.9,1.), red = vec3(1.,.2,.08);
      vec3 c = vec3(.012,.016,.03);
      c += ice*exp(-r*(26.-19.*s))*(.12+1.1*s);
      c += blue*exp(-r*(5.2-2.8*s))*(.05+.55*s);
      c += mix(blue, red, smoothstep(.45,1.5,r))*pow(sh,1.7)*s*1.5*smoothstep(.03,.6,r);
      gl_FragColor = vec4(c,1.);
    }`;

  const prog = (v, f) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, 'precision highp float;' + v], [gl.FRAGMENT_SHADER, f]]) {
      const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o));
      gl.attachShader(p, o);
    }
    gl.linkProgram(p);
    const u = {}; for (const n of ['uTime', 'uSpeed', 'uDist', 'uAspect', 'uSteer']) u[n] = gl.getUniformLocation(p, n);
    return { p, u, ok: gl.getProgramParameter(p, gl.LINK_STATUS) };
  };
  const buf = a => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); return b; };

  const N = innerWidth < 700 ? 900 : 1700, sv = [], rv = [];
  for (let i = 0; i < N; i++) {
    const s = [Math.random() * 6.2832, 0.12 + 2.6 * Math.sqrt(Math.random()), Math.random(), Math.pow(Math.random(), 2)];
    for (const c of [[0, -1], [1, -1], [1, 1], [0, -1], [1, 1], [0, 1]]) sv.push(...s, ...c);
  }
  const RINGS = 26, SEG = 48, step = 6.28319 / SEG;
  for (let i = 0; i < RINGS; i++) for (let j = 0; j < SEG; j++) rv.push(j * step, i / RINGS, (j + 1) * step, i / RINGS);
  const stars = buf(sv), rings = buf(rv), quad = buf([-1, -1, 3, -1, -1, 3]);
  const PS = prog(starV, starF), PR = prog(ringV, ringF), PG = prog(glowV, glowF);
  w.ok = PS.ok && PR.ok && PG.ok;
  if (!w.ok) { canvas.classList.add('flat'); return w; }

  const size = () => {
    const d = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.25 : 1.5);
    canvas.width = Math.round(canvas.clientWidth * d); canvas.height = Math.round(canvas.clientHeight * d);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const attr = (P, name, n, stride, off) => { const l = gl.getAttribLocation(P.p, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, stride, off); };
  const set = (P, t) => {
    gl.useProgram(P.p);
    gl.uniform1f(P.u.uTime, t); gl.uniform1f(P.u.uSpeed, w.speed); gl.uniform1f(P.u.uDist, w.dist);
    gl.uniform1f(P.u.uAspect, canvas.width / canvas.height); gl.uniform2f(P.u.uSteer, w.x, w.y - 0.12);
  };
  const paint = t => {
    gl.disable(gl.BLEND);
    set(PG, t); gl.bindBuffer(gl.ARRAY_BUFFER, quad); attr(PG, 'aP', 2, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    set(PR, t); gl.bindBuffer(gl.ARRAY_BUFFER, rings); attr(PR, 'aRing', 2, 0, 0); gl.drawArrays(gl.LINES, 0, rv.length / 2);
    set(PS, t); gl.bindBuffer(gl.ARRAY_BUFFER, stars); attr(PS, 'aStar', 4, 24, 0); attr(PS, 'aCorner', 2, 24, 16); gl.drawArrays(gl.TRIANGLES, 0, sv.length / 6);
  };
  let last = 0;
  const frame = ms => {
    requestAnimationFrame(frame);
    if (!w.live || document.hidden) { last = ms; return; }
    const dt = Math.min(0.05, (ms - last) / 1000 || 0); last = ms;
    w.speed += (w.target - w.speed) * Math.min(1, dt * 2.2);
    w.x += (w.tx - w.x) * dt * 2; w.y += (w.ty - w.y) * dt * 2;
    w.dist += dt * (0.12 + w.speed * 7.5);
    paint(ms / 1000);
  };
  w.once = () => { size(); w.speed = w.target; w.dist = 3; paint(4); };
  addEventListener('resize', () => { size(); if (still) paint(4); });
  if (!still) addEventListener('pointermove', e => { w.tx = (e.clientX / innerWidth - .5) * -.5; w.ty = (e.clientY / innerHeight - .5) * .4; }, { passive: true });
  w.still = still;
  size();
  if (still) { w.target = .55; w.once(); } else requestAnimationFrame(frame);
  return w;
})();
