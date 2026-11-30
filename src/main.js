import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const qs = new URLSearchParams(location.search);
const coarse = matchMedia('(pointer: coarse)').matches;
const small = innerWidth < 900;
const TIER = qs.get('q') || ((coarse || small || (navigator.hardwareConcurrency || 8) <= 4) ? 'low' : 'high');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- UI ---------------- */
const hdr = document.querySelector('.hdr');
const onScroll = () => hdr.classList.toggle('scrolled', scrollY > 20);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', open); nav.classList.toggle('open', open);
});
nav.addEventListener('click', (e) => { if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); } });

const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// tabs
const tabs = [...document.querySelectorAll('[role=tab]')];
const select = (i, focus) => tabs.forEach((t, j) => {
  t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1;
  document.getElementById(t.getAttribute('aria-controls')).hidden = i !== j;
  if (i === j && focus) t.focus();
});
tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(i));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') select((i + 1) % tabs.length, true);
    if (e.key === 'ArrowLeft') select((i - 1 + tabs.length) % tabs.length, true);
  });
});

// tilt
if (!coarse && !REDUCED) {
  document.querySelectorAll('.tilt').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(0)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

// request form -> mailto
const form = document.getElementById('req');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(form);
  const labels = [...form.querySelectorAll('label span')].map((s) => s.textContent);
  const body = ['name', 'contact', 'grade', 'frac', 'qty', 'msg'].map((k, i) => `${labels[i]}: ${f.get(k) || '-'}`).join('\n');
  location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(body)}`;
});

/* ---------------- shared 3D ---------------- */
function makeRenderer(canvas, aa) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: aa, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, TIER === 'high' ? 1.75 : 1.3));
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  r.outputColorSpace = THREE.SRGBColorSpace;
  return r;
}
function envFor(renderer) {
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();
  return env;
}
function stripeTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#8a8f99'; g.fillRect(0, 0, 512, 64);
  for (let i = 0; i < 512; i++) {
    const v = 120 + Math.random() * 110;
    g.fillStyle = `rgba(${v},${v + 4},${v + 10},${0.25 + Math.random() * 0.4})`;
    g.fillRect(i, 0, 1 + Math.random() * 2, 64);
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.2, 'rgba(255,220,170,.8)'); gr.addColorStop(0.5, 'rgba(255,140,60,.25)'); gr.addColorStop(1, 'rgba(255,100,40,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/* ---------------- HERO: Plasma Rotating Electrode Process ---------------- */
function hero() {
  const canvas = document.getElementById('scene');
  const renderer = makeRenderer(canvas, TIER === 'high');
  const scene = new THREE.Scene();
  scene.environment = envFor(renderer);
  scene.fog = new THREE.FogExp2(0x05070d, 0.06);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const rig = new THREE.Group(); scene.add(rig);

  // lights
  scene.add(new THREE.HemisphereLight(0x5577ff, 0x080a10, 0.35));
  const key = new THREE.DirectionalLight(0x9fd8ff, 1.4); key.position.set(-3, 5, 4); scene.add(key);
  const hot = new THREE.PointLight(0xff8a3d, 30, 8, 1.6); hot.position.set(0.35, 0, 0.2); rig.add(hot);
  const plasmaL = new THREE.PointLight(0x9b7bff, 14, 6, 1.6); plasmaL.position.set(1.0, 0.2, 0.3); rig.add(plasmaL);

  // rotating bar (electrode)
  const R = 0.55, LEN = 7;
  const tex = stripeTexture(); tex.repeat.set(3, 1);
  const barMat = new THREE.MeshStandardMaterial({ color: 0xc8ced8, metalness: 1, roughness: 0.3, roughnessMap: tex, map: tex, envMapIntensity: 1.1 });
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(R, R, LEN, 96, 1), barMat);
  bar.rotation.z = Math.PI / 2; bar.position.x = -LEN / 2;
  const barSpin = new THREE.Group(); barSpin.add(bar); rig.add(barSpin);
  // heated zone near the tip
  const heatMat = new THREE.ShaderMaterial({
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    uniforms: { t: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 vUv; uniform float t; void main(){ float h=pow(vUv.y,3.0); vec3 c=mix(vec3(.6,.08,.0),vec3(1.,.55,.15),h); gl_FragColor=vec4(c*h*1.6,h); }',
  });
  const heat = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.003, R * 1.003, 0.9, 96, 1, true), heatMat);
  heat.rotation.z = -Math.PI / 2; heat.position.x = -0.45; rig.add(heat);
  // molten face
  const faceMat = new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vUv; uniform float t;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec2 p=vUv-.5; float r=length(p)*2.; float a=atan(p.y,p.x);
        float sw=n(vec2(a*3.+t*6.+r*5., r*6.-t*2.))*.6+n(vec2(a*7.-t*4., r*12.))*.4;
        vec3 c=mix(vec3(1.,.35,.05),vec3(1.,.95,.75),smoothstep(.3,.9,sw+(1.-r)*.5));
        gl_FragColor=vec4(c*2.2,1.); }`,
  });
  const face = new THREE.Mesh(new THREE.CircleGeometry(R, 64), faceMat);
  face.rotation.y = Math.PI / 2; face.position.x = 0.001; rig.add(face);

  // plasma torch
  const torch = new THREE.Group(); torch.position.set(1.75, 0, 0); rig.add(torch);
  const copper = new THREE.MeshStandardMaterial({ color: 0xd9895b, metalness: 1, roughness: 0.25 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8c95a6, metalness: 1, roughness: 0.35 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 2.2, 48), steel); body.rotation.z = Math.PI / 2; body.position.x = 1.25; torch.add(body);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.32, 0.36, 48), copper); nozzle.rotation.z = Math.PI / 2; nozzle.position.x = 0.0; torch.add(nozzle);
  for (let i = 0; i < 4; i++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.025, 12, 48), copper); ring.rotation.y = Math.PI / 2; ring.position.x = 0.5 + i * 0.32; torch.add(ring); }
  const hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(2.3, 0, 0), new THREE.Vector3(3.2, 0.3, -0.4), new THREE.Vector3(3.6, 1.8, -1.2)]), 40, 0.09, 12), new THREE.MeshStandardMaterial({ color: 0x1a1d24, roughness: 0.6, metalness: 0.2 }));
  torch.add(hose);

  const jetMat = (inner, outer, alpha) => new THREE.ShaderMaterial({
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { t: { value: 0 }, ci: { value: new THREE.Color(inner) }, co: { value: new THREE.Color(outer) }, a: { value: alpha } },
    vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }',
    fragmentShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV; uniform float t,a; uniform vec3 ci,co;
      float h(float x){return fract(sin(x)*43758.5453);}
      void main(){ float f=pow(abs(dot(vN,vV)),1.6); float y=vUv.y; float fl=.75+.25*sin(t*60.+y*30.)*h(floor(t*30.));
        float wave=.85+.15*sin(y*40.-t*90.);
        vec3 c=mix(co,ci,f); float al=f*a*fl*wave*smoothstep(0.,.08,y)*smoothstep(1.,.85,y);
        gl_FragColor=vec4(c*al,al); }`,
  });
  const jetLen = 1.6;
  const jetOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.34, jetLen, 48, 1, true), jetMat(0xc9b8ff, 0x5b3dff, 1.1));
  const jetCore = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.16, jetLen, 32, 1, true), jetMat(0xffffff, 0xa9e8ff, 2.4));
  [jetOuter, jetCore].forEach((m) => { m.rotation.z = Math.PI / 2; m.position.x = 0.9; rig.add(m); });

  const glowTex = glowTexture();
  const sprite = (s, c, o) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: o })); sp.scale.setScalar(s); return sp; };
  const tipGlow = sprite(2.6, 0xffa060, 0.95); tipGlow.position.set(0.12, 0, 0); rig.add(tipGlow);
  const tipCore = sprite(1.1, 0xffffff, 1); tipCore.position.set(0.15, 0, 0); rig.add(tipCore);
  const nozGlow = sprite(1.2, 0xb8a6ff, 0.9); nozGlow.position.set(1.62, 0, 0); rig.add(nozGlow);

  // droplets → powder spheres
  const N = TIER === 'high' ? 2200 : 900;
  const geo = new THREE.SphereGeometry(1, TIER === 'high' ? 14 : 10, TIER === 'high' ? 10 : 8);
  const heatAttr = new THREE.InstancedBufferAttribute(new Float32Array(N), 1);
  geo.setAttribute('aHeat', heatAttr);
  const dMat = new THREE.MeshStandardMaterial({ color: 0xd4dae6, metalness: 1, roughness: 0.18, envMapIntensity: 1.3 });
  dMat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aHeat; varying float vHeat;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHeat=aHeat;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHeat;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      vec3 hc = mix(vec3(.9,.12,.02), mix(vec3(1.,.5,.1), vec3(1.,.95,.8), smoothstep(.55,1.,vHeat)), smoothstep(.15,.6,vHeat));
      totalEmissiveRadiance += hc * pow(vHeat,1.3) * 5.0;
      diffuseColor.rgb *= 1.0 - vHeat*.85;`);
  };
  const drops = new THREE.InstancedMesh(geo, dMat, N);
  drops.instanceMatrix.setUsage(THREE.DynamicDrawUsage); heatAttr.setUsage(THREE.DynamicDrawUsage);
  drops.frustumCulled = false; rig.add(drops);

  // glow points for hot droplets (cheap bloom substitute)
  const gpos = new Float32Array(N * 3), gsize = new Float32Array(N);
  const gGeo = new THREE.BufferGeometry();
  gGeo.setAttribute('position', new THREE.BufferAttribute(gpos, 3).setUsage(THREE.DynamicDrawUsage));
  gGeo.setAttribute('s', new THREE.BufferAttribute(gsize, 1).setUsage(THREE.DynamicDrawUsage));
  const gMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { map: { value: glowTex }, px: { value: renderer.getPixelRatio() } },
    vertexShader: 'attribute float s; varying float vS; uniform float px; void main(){ vS=s; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=s*px*260./-mv.z; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform sampler2D map; varying float vS; void main(){ if(vS<=0.001) discard; vec4 c=texture2D(map,gl_PointCoord); gl_FragColor=vec4(c.rgb*vec3(1.,.62,.3),c.a*min(vS*6.,1.)); }',
  });
  const glowPts = new THREE.Points(gGeo, gMat); glowPts.frustumCulled = false; rig.add(glowPts);

  const P = new Float32Array(N * 3), Vv = new Float32Array(N * 3), age = new Float32Array(N), life = new Float32Array(N), size = new Float32Array(N);
  const spawn = (i, t0) => {
    const a = Math.random() * Math.PI * 2, r = R * (0.75 + Math.random() * 0.27);
    const cy = Math.cos(a), sz = Math.sin(a);
    P[i * 3] = 0.03 + Math.random() * 0.05; P[i * 3 + 1] = cy * r; P[i * 3 + 2] = sz * r;
    const sp = 2.2 + Math.random() * 3.2, rad = 0.5 + Math.random() * 0.8;
    // tangential (spin) + radial component, thrown off in the plane of the face
    Vv[i * 3] = (Math.random() - 0.35) * 0.55;
    Vv[i * 3 + 1] = -sz * sp + cy * rad;
    Vv[i * 3 + 2] = cy * sp + sz * rad;
    age[i] = t0; life[i] = 1.4 + Math.random() * 1.6;
    const u = Math.random(); size[i] = 0.008 + u * u * u * 0.042;
  };
  for (let i = 0; i < N; i++) spawn(i, -Math.random() * 3);

  // dust/atmosphere
  const DN = TIER === 'high' ? 500 : 220;
  const dpos = new Float32Array(DN * 3);
  for (let i = 0; i < DN; i++) { dpos[i * 3] = (Math.random() - 0.5) * 16; dpos[i * 3 + 1] = (Math.random() - 0.5) * 9; dpos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2; }
  const dGeo = new THREE.BufferGeometry(); dGeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
  const dust = new THREE.Points(dGeo, new THREE.PointsMaterial({ color: 0x5a7bd6, size: 0.025, transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(dust);

  // chamber rings (suggest the vacuum chamber)
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x2340b5, transparent: true, opacity: 0.22 });
  for (let i = 0; i < 3; i++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(3.2 + i * 0.9, 0.006, 6, 160), ringMat); ring.rotation.y = Math.PI / 2; ring.position.x = -0.3 - i * 0.6; rig.add(ring); }

  let composer = null;
  if (TIER === 'high') {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(512, 512), 0.75, 0.55, 0.82));
    composer.addPass(new OutputPass());
  }

  let W = 0, H = 0;
  const layout = () => {
    W = canvas.clientWidth; H = canvas.clientHeight;
    renderer.setSize(W, H, false); composer && composer.setSize(W, H);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    const wide = W / H > 1.1;
    const narrow = W / H < 0.75;
    rig.position.set(wide ? 1.15 : narrow ? -1.0 : 0.55, wide ? 0.2 : narrow ? 1.5 : 1.05, 0);
    rig.scale.setScalar(wide ? 1 : narrow ? 0.62 : 0.78);
  };
  layout(); addEventListener('resize', layout);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', (e) => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; }, { passive: true });

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s3 = new THREE.Vector3(), v3 = new THREE.Vector3();
  let visible = true, last = performance.now(), T = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); loop(); } }).observe(canvas);

  const step = (dt) => {
    T += dt;
    barSpin.rotation.x -= dt * 9;
    faceMat.uniforms.t.value = T; jetOuter.material.uniforms.t.value = T; jetCore.material.uniforms.t.value = T;
    const fl = 0.85 + Math.random() * 0.3;
    hot.intensity = 26 * fl; tipGlow.material.opacity = 0.8 + Math.random() * 0.2; nozGlow.scale.setScalar(1.1 + Math.random() * 0.25);
    for (let i = 0; i < N; i++) {
      age[i] += dt;
      if (age[i] > life[i]) spawn(i, 0);
      const a = age[i];
      if (a < 0) { m4.makeScale(0, 0, 0); drops.setMatrixAt(i, m4); heatAttr.array[i] = 0; gsize[i] = 0; continue; }
      const k = i * 3;
      Vv[k + 1] -= 2.2 * dt;
      const drag = 1 - 0.35 * dt; Vv[k] *= drag; Vv[k + 1] *= drag; Vv[k + 2] *= drag;
      P[k] += Vv[k] * dt; P[k + 1] += Vv[k + 1] * dt; P[k + 2] += Vv[k + 2] * dt;
      const h = Math.max(0, 1 - a / (life[i] * 0.8));
      const sc = size[i] * Math.min(1, a * 12);
      v3.set(P[k], P[k + 1], P[k + 2]);
      m4.compose(v3, q, s3.setScalar(sc)); drops.setMatrixAt(i, m4);
      heatAttr.array[i] = h;
      gpos[k] = P[k]; gpos[k + 1] = P[k + 1]; gpos[k + 2] = P[k + 2];
      gsize[i] = h > 0.05 ? sc * (0.6 + h * 1.4) * (TIER === 'high' ? 0.55 : 1) : 0;
    }
    drops.instanceMatrix.needsUpdate = true; heatAttr.needsUpdate = true;
    gGeo.attributes.position.needsUpdate = true; gGeo.attributes.s.needsUpdate = true;
    dust.rotation.y += dt * 0.01;
  };

  const loop = () => {
    if (!visible || document.hidden) return;
    requestAnimationFrame(loop);
    const now = performance.now(); const dt = Math.min(0.05, (now - last) / 1000); last = now;
    step(REDUCED ? dt * 0.25 : dt);
    mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04;
    const sy = Math.min(1, scrollY / (H || 1));
    camera.position.set(2.2 + mouse.x * 1.4, 1.5 - mouse.y * 0.8 + sy * 1.2, 8.2 - sy * 1.5);
    camera.lookAt(-0.6 + rig.position.x * 0.0, 0.1 + sy * 0.5, 0);
    composer ? composer.render() : renderer.render(scene, camera);
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = performance.now(); loop(); } });
  // warm up the particle system so the first frame is already full
  for (let i = 0; i < 90; i++) step(1 / 30);
  loop();
  canvas.classList.add('on');
}

/* ---------------- MATERIALS: floating powder spheres ---------------- */
function powder() {
  const canvas = document.getElementById('powder');
  if (!canvas) return;
  const renderer = makeRenderer(canvas, TIER === 'high');
  const scene = new THREE.Scene();
  scene.environment = envFor(renderer);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50); camera.position.set(0, 0, 15);
  scene.add(new THREE.DirectionalLight(0x9fd8ff, 2).translateX(3).translateY(4).translateZ(5));
  const pl = new THREE.PointLight(0xff8a3d, 40, 14); pl.position.set(-4, -2, 3); scene.add(pl);
  const N = TIER === 'high' ? 170 : 90;
  const geo = new THREE.SphereGeometry(1, 40, 28);
  const mats = [
    new THREE.MeshStandardMaterial({ color: 0xd9dee8, metalness: 1, roughness: 0.16 }), // Ti
    new THREE.MeshStandardMaterial({ color: 0xc9b9a2, metalness: 1, roughness: 0.22 }), // Ni
    new THREE.MeshStandardMaterial({ color: 0x9aa6bd, metalness: 1, roughness: 0.3 }),  // Zr
  ];
  const meshes = mats.map((m) => { const im = new THREE.InstancedMesh(geo, m, N); scene.add(im); return im; });
  const g = new THREE.Group(); scene.add(g); meshes.forEach((m) => g.add(m));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3();
  const pts = [];
  for (let j = 0; j < 3; j++) {
    let n = 0;
    for (let i = 0; i < N; i++) {
      if (i % 3 !== j) { m4.makeScale(0, 0, 0); meshes[j].setMatrixAt(i, m4); continue; }
      const u = Math.random(), th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      const r = 3.6 * Math.cbrt(u);
      v.set(r * Math.sin(ph) * Math.cos(th) * 1.3, r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph));
      const sc = 0.12 + Math.pow(Math.random(), 2.2) * 0.55;
      m4.compose(v, q, s.setScalar(sc)); meshes[j].setMatrixAt(i, m4); n++;
    }
    meshes[j].instanceMatrix.needsUpdate = true;
  }
  const layout = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  layout(); addEventListener('resize', layout);
  let visible = false, last = performance.now();
  const loop = () => {
    if (!visible || document.hidden) return;
    requestAnimationFrame(loop);
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
    g.rotation.y += dt * (REDUCED ? 0.02 : 0.12); g.rotation.x = Math.sin(now / 4000) * 0.2;
    renderer.render(scene, camera);
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); loop(); } }).observe(canvas);
  renderer.render(scene, camera);
}

try { hero(); } catch (e) { console.warn('3D disabled', e); }
try { powder(); } catch (e) { console.warn('3D disabled', e); }
