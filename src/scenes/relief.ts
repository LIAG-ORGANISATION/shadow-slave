import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Local axes run east and south. Compensate for the initial camera pitch so
// the painted map and the interactive atlas share the same coordinates.
const depth = 9 * Math.hypot(1, 0.54);
const world = (x: number, y: number, h = 0) =>
  new T.Vector3((x / 100 - 0.5) * 16, h, (y / 100 - 0.5) * depth);
const vertex = `
 varying vec2 chart;
 varying vec3 slope;
 uniform float time;
 void main(){
  chart=uv;
  slope=normal;
  vec3 p=position;
  float swell=sin(p.x*11.+time)*sin(p.z*16.-time*1.6)+.46*sin(p.z*32.+time*2.7);
  p.y+=.014*swell*(1.-smoothstep(.0,.08,p.y));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`;
const fragment = `
 varying vec2 chart;varying vec3 slope;
 uniform sampler2D ink;
 uniform float time;
 float hash(vec2 p){
  vec3 a=fract(vec3(p.xyx)*.1031);
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
 }
 float smoke(vec2 p){
  vec2 f=fract(p),k=f*f*(3.-2.*f),i=floor(p);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),k.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),k.x),k.y);
 }
 void main(){
  vec3 c=texture2D(ink,chart).rgb;
  float water=(1.-smoothstep(.055,.19,c.g))*(1.-smoothstep(.05,.17,c.r));
  vec2 drift=chart*vec2(10.,7.)+vec2(time*.032,-time*.016);
  float veil=smoke(drift+smoke(drift*2.4));
  float crest=sin(chart.y*480.+time*1.6+7.*smoke(chart*vec2(61.,102.)+time*.22));
  c+=vec3(.11,.18,.24)*water*(.08+.88*pow(max(0.,crest),8.)*veil*veil);
  vec3 n=normalize(slope);
  c*=.81+.54*max(0.,dot(n,normalize(vec3(-.72,.87,-.22))));
  float scarlet=smoothstep(.047,.3,c.r-c.g);
  c+=vec3(.28,.023,.003)*scarlet*(.66+.36*sin(time*1.1-chart.x*24.+3.*veil));
  c+=vec3(.25,.28,.33)*smoothstep(.5,.96,veil)*(.21+.55*smoke(drift*3.1));
  float edge=smoothstep(.23,.52,length((chart-.5)*vec2(.91,.89)));
  c*=1.-edge*.22;
  gl_FragColor=vec4(c,1.);
 }`;

// Derive the relief from colour and authored ridges, without a second texture.
function topography(image: HTMLImageElement) {
  const w = 256,
    h = 144;
  const field = document.createElement("canvas");
  field.width = w + 1;
  field.height = h + 1;
  const brush = field.getContext("2d")!;
  brush.drawImage(image, 0, 0, w + 1, h + 1);
  const pixels = brush.getImageData(0, 0, w + 1, h + 1).data;
  const mesh = new T.PlaneGeometry(16, depth, w, h).rotateX(-Math.PI / 2);
  const positions = mesh.getAttribute("position");
  for (let i = 0; i < positions.count; i++) {
    const red = pixels[i * 4]! / 255,
      green = pixels[i * 4 + 1]! / 255;
    const x = positions.getX(i),
      z = positions.getZ(i);
    const cliffs = Math.min(1, Math.max(0, -z * 0.32 + 0.09 * x));
    const dist = Math.hypot(x - 4, z + 2.35);
    const reef = Math.max(0, red - green);
    positions.setY(
      i,
      Math.max(0, green - 0.084) * (0.56 + 0.71 * cliffs) +
        reef * 0.58 +
        0.31 * Math.exp(-dist * dist * 2),
    );
  }
  mesh.computeVertexNormals();
  return mesh;
}

// Cluster silhouettes into a single, vertex-coloured draw call.
function landmarks() {
  const parts: T.BufferGeometry[] = [];
  function part(geometry: T.BufferGeometry, center: T.Vector3, hex: number) {
    geometry.translate(center.x, center.y, center.z);
    const color = new T.Color(hex);
    const attr = new T.BufferAttribute(
      new Float32Array(geometry.getAttribute("position").count * 3),
      3,
    );
    for (let i = 0; i < attr.count; i++)
      attr.setXYZ(i, color.r, color.g, color.b);
    geometry.setAttribute("color", attr);
    parts.push(geometry.index ? geometry.toNonIndexed() : geometry);
  }
  const at = (base: T.Vector3, x: number, y: number, z: number) =>
    base.clone().add(new T.Vector3(x, y, z));
  const city = world(45, 28, 0.06),
    spire = world(75, 26, 0.17);
  for (let i = 0; i < 18; i++) {
    const angle = (i * Math.PI) / 9;
    const x = Math.cos(angle) * 1.13,
      z = 0.72 * Math.sin(angle);
    const h = 0.29 + 0.18 * (i % 3 === 0 ? 1 : 0);
    part(
      new T.CylinderGeometry(0.067, 0.093, h, 8),
      at(city, x, h / 2, z),
      0x675f5b,
    );
    part(new T.ConeGeometry(0.091, 0.21, 8), at(city, x, h + 0.1, z), 0x272838);
    part(
      new T.CylinderGeometry(0.098, 0.097, 0.022, 10),
      at(city, x, h - 0.025, z),
      0xb9a88d,
    );
    for (let j = 0; j < 5; j++) {
      const shift = (j - 2) * 0.067;
      part(
        new T.BoxGeometry(0.041, 0.045, 0.066).rotateY(-angle),
        at(
          city,
          x - shift * Math.sin(angle),
          0.219,
          z + shift * Math.cos(angle),
        ),
        0x857a66,
      );
    }
    part(
      new T.BoxGeometry(0.4, 0.21, 0.067).rotateY(-angle - Math.PI / 2),
      at(city, x, 0.11, z),
      0x615953,
    );
  }
  for (let i = 0; i < 9; i++) {
    const x = 0.37 * Math.cos(2.4 * i),
      z = 0.28 * Math.sin(2.4 * i);
    const h = 0.3 + 0.075 * i;
    part(new T.BoxGeometry(0.15, h, 0.15), at(city, x, h / 2, z), 0x6a6361);
    part(
      new T.ConeGeometry(0.134, 0.38, 4).rotateY(0.785),
      at(city, x, h + 0.19, z),
      0x393e4c,
    );
    for (let j = 0; j < 4; j++) {
      part(
        new T.BoxGeometry(0.173, 0.025, 0.173),
        at(city, x, h - 0.21 * j, z),
        0xaa9988,
      );
      for (const side of [-1, 1])
        part(
          new T.BoxGeometry(0.021, 0.069, 0.004),
          at(city, x + 0.043 * side, h - 0.079 - 0.21 * j, z + 0.076),
          0x17141c,
        );
    }
  }
  for (let i = 0; i < 32; i++) {
    const a = i * 2.4,
      r = i * 0.026;
    const h = 1.28 * Math.exp(-r * 3) + 0.21 * Math.sin(a) ** 2;
    part(
      new T.ConeGeometry(0.075 + 0.078 * h, h, 6),
      at(spire, r * Math.sin(a), h * 0.5, r * Math.cos(a)),
      i % 5 ? 0x4c2630 : 0xc41c17,
    );
  }
  const tree = world(24, 56, 0.14);
  part(
    new T.CylinderGeometry(0.06, 0.144, 0.49, 9),
    at(tree, 0, 0.24, 0),
    0x695141,
  );
  // Folded leaves around irregular branches with a fixed seed.
  let seed = 294;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const leaves: number[] = [],
    colors: number[] = [];
  for (let i = 0; i < 37; i++) {
    const r = 0.5 * Math.sqrt(i / 37),
      a = i * 2.4;
    const tip = at(
      tree,
      r * Math.sin(a),
      0.73 - r * 0.56 + 0.15 * rand(),
      0.73 * r * Math.cos(a),
    );
    const root = at(tree, 0, 0.26, 0),
      dir = tip.clone().sub(root);
    part(
      new T.CylinderGeometry(0.012, 0.035, dir.length(), 5).applyQuaternion(
        new T.Quaternion().setFromUnitVectors(
          new T.Vector3(0, 1, 0),
          dir.normalize(),
        ),
      ),
      root.lerp(tip, 0.5),
      0x503635,
    );
    for (let j = 0; j < 106; j++) {
      const t = rand() * 6.28,
        d = 0.171 * Math.sqrt(rand()),
        x = tip.x + Math.cos(t) * d,
        y = tip.y + 0.08 * rand() - 0.29 * d,
        z = tip.z + Math.sin(t) * d;
      const shade = new T.Color().setHSL(
        0.98 + rand() * 0.05,
        0.75,
        0.19 + 0.21 * rand(),
      );
      const w = 0.021 + 0.023 * rand();
      leaves.push(x - w, y, z, x, y + w, z - w, x + w, y - w, z + w);
      for (let v = 0; v < 3; v++) colors.push(shade.r, shade.g, shade.b);
    }
  }
  const leaf = new T.BufferGeometry();
  leaf.setAttribute("position", new T.Float32BufferAttribute(leaves, 3));
  leaf.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  leaf.setAttribute(
    "uv",
    new T.Float32BufferAttribute(new Float32Array((leaves.length / 3) * 2), 2),
  );
  leaf.computeVertexNormals();
  parts.push(leaf);
  const merged = mergeGeometries(parts)!;
  parts.forEach((item) => item.dispose());
  return new T.Mesh(
    merged,
    new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.72,
      side: T.DoubleSide,
    }),
  );
}

export function mount(
  map: HTMLElement,
  image: HTMLImageElement,
  failed: () => void,
) {
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const texture = new T.Texture(image);
  texture.needsUpdate = true;
  texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const time = { value: 0 };
  const scene = new T.Scene();
  const land = new T.Mesh(
    topography(image),
    new T.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms: { ink: { value: texture }, time },
    }),
  );
  const detail = landmarks();
  const sun = new T.DirectionalLight(0xffdfbc, 3.2);
  sun.position.set(-6, 5, -2);
  scene.add(land, detail, sun, new T.HemisphereLight(0xd7e9ff, 0xa18b84, 1.52));
  const eye = new T.OrthographicCamera(-8, 8, 4.5, -4.5, 0.1, 80);
  const marks = Array.from(
    map.querySelectorAll<HTMLAnchorElement>("[data-pin]"),
    (node) => ({
      node,
      position: world(Number(node.dataset.x), Number(node.dataset.y), 0.16),
    }),
  );
  const target = new T.Vector3(),
    center = new T.Vector3();
  let zoom = 1,
    goal = 1,
    yaw = 0,
    turn = 0,
    frame = 0,
    last = 0,
    visible = true,
    dirty = true;
  const point = new T.Vector3();
  const draw = (now: number) => {
    frame = 0;
    if (!visible || document.hidden || document.querySelector("#viewer[open]"))
      return;
    const dt = Math.min(0.09, (now - last) / 1000);
    if (!dirty && dt < 1 / 32) {
      frame = requestAnimationFrame(draw);
      return;
    }
    last = now;
    dirty = false;
    const t = motion.matches ? 1 : 1 - Math.exp(-dt * 5.7);
    center.lerp(target, t);
    zoom += (goal - zoom) * t;
    yaw += (turn - yaw) * t;
    if (!motion.matches) time.value += dt;
    eye.zoom = zoom;
    eye.position
      .set(Math.sin(yaw) * 10.8, 20, Math.cos(yaw) * 10.8)
      .add(center);
    eye.lookAt(center);
    eye.updateProjectionMatrix();
    eye.updateMatrixWorld();
    renderer.render(scene, eye);
    for (const { node, position } of marks) {
      point.copy(position).project(eye);
      node.style.left = 50 + 50 * point.x + "%";
      node.style.top = 50 - 50 * point.y + "%";
      node.style.visibility =
        Math.abs(point.x) > 0.91 || Math.abs(point.y) > 0.89 ? "hidden" : "";
      node.classList.toggle(
        "edge",
        Math.abs(point.x) > 0.78 || point.y < -0.79,
      );
    }
    if (!motion.matches) frame = requestAnimationFrame(draw);
  };
  function refresh() {
    dirty = true;
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function focus(x = 50, y = 50, amount = 1) {
    goal = T.MathUtils.clamp(amount, 1, 3.2);
    target.copy(world(x, y));
    target.x = T.MathUtils.clamp(target.x, -8 + 8 / goal, 8 - 8 / goal);
    target.z = T.MathUtils.clamp(
      target.z,
      -depth / 2 + depth / 2 / goal,
      depth / 2 - depth / 2 / goal,
    );
    turn = goal === 1 ? 0 : (-0.16 * target.x) / 6;
    refresh();
  }
  const resize = new ResizeObserver(() => {
    const w = map.clientWidth,
      h = map.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(
      Math.min(1.75, devicePixelRatio, Math.sqrt(1050000 / (w * h))),
    );
    renderer.setSize(w, h, false);
    refresh();
  });
  let drag: { x: number; y: number; id: number } | undefined;
  canvas.onpointerdown = (e) => {
    if (goal <= 1) return;
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    const x =
      50 +
      (target.x * 100) / 16 -
      ((e.clientX - drag.x) * 100) / (goal * map.clientWidth);
    const y =
      50 +
      (target.z * 100) / depth -
      ((e.clientY - drag.y) * 100) / (goal * map.clientHeight);
    drag.x = e.clientX;
    drag.y = e.clientY;
    focus(x, y, goal);
  };
  canvas.onlostpointercapture = () => {
    drag = undefined;
  };
  const view = new IntersectionObserver(([item]) => {
    visible = !!item?.isIntersecting;
    refresh();
  });
  const modal = new MutationObserver(refresh);
  modal.observe(document.body, { childList: true });
  canvas.addEventListener("webglcontextlost", failed);
  map.prepend(canvas);
  resize.observe(map);
  view.observe(map);
  document.addEventListener("visibilitychange", refresh);
  motion.addEventListener("change", refresh);
  refresh();
  return {
    focus,
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      modal.disconnect();
      document.removeEventListener("visibilitychange", refresh);
      motion.removeEventListener("change", refresh);
      canvas.removeEventListener("webglcontextlost", failed);
      canvas.remove();
      for (const { node } of marks) {
        node.style.left = node.dataset.x + "%";
        node.style.top = node.dataset.y + "%";
        node.style.visibility = "";
        node.classList.remove("edge");
      }
      texture.dispose();
      land.geometry.dispose();
      land.material.dispose();
      detail.geometry.dispose();
      detail.material.dispose();
      renderer.dispose();
    },
  };
}
