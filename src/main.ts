import * as THREE from 'three';
import './style.css';

type Interactable = {
  object: THREE.Object3D;
  title: string;
  description: string;
  position: THREE.Vector3;
};

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root was not found.');

app.innerHTML = `
  <main class="game-shell">
    <div class="topbar">
      <div class="brand">THE NEIGHBOURS <span>REMASTER</span></div>
      <div class="location"><span class="live-dot"></span><span id="room-name">LIVING ROOM</span></div>
    </div>
    <div id="viewport" class="viewport">
      <div class="crosshair" aria-hidden="true"></div>
      <div class="look-hint hidden" id="look-hint">Drag to look around</div>
      <div class="interaction" id="interaction" hidden>
        <div class="interaction-copy"><strong id="interaction-title"></strong><span id="interaction-description"></span></div>
        <button id="interact-button" type="button">INTERACT</button>
      </div>
      <div class="toast" id="toast" aria-live="polite"></div>
      <div class="mobile-controls" id="mobile-controls">
        <div class="movement-pad">
          <button data-move="forward" aria-label="Move forward">▲</button>
          <div class="movement-row">
            <button data-move="left" aria-label="Move left">◀</button>
            <button data-move="back" aria-label="Move backward">▼</button>
            <button data-move="right" aria-label="Move right">▶</button>
          </div>
        </div>
        <button class="mobile-interact" id="mobile-interact" type="button">USE</button>
      </div>
      <div class="start-hint" id="start-hint">Click to capture mouse · WASD to move · E to interact</div>
    </div>
    <div class="bottom-bar">
      <span>DAY 01</span><span>THE GRANDPARENTS' HOME</span><span>EXPLORATION BUILD 0.1</span>
    </div>
  </main>
`;

const viewport = document.querySelector<HTMLDivElement>('#viewport')!;
const roomName = document.querySelector<HTMLSpanElement>('#room-name')!;
const interactionPanel = document.querySelector<HTMLDivElement>('#interaction')!;
const interactionTitle = document.querySelector<HTMLElement>('#interaction-title')!;
const interactionDescription = document.querySelector<HTMLElement>('#interaction-description')!;
const toast = document.querySelector<HTMLDivElement>('#toast')!;
const startHint = document.querySelector<HTMLDivElement>('#start-hint')!;
const lookHint = document.querySelector<HTMLDivElement>('#look-hint')!;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#b8c9b5');
scene.fog = new THREE.Fog('#b8c9b5', 20, 42);

const camera = new THREE.PerspectiveCamera(72, 1, 0.1, 100);
camera.position.set(-4.4, 1.65, 3.6);
camera.rotation.order = 'YXZ';

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
viewport.prepend(renderer.domElement);
renderer.domElement.className = 'game-canvas';

scene.add(new THREE.HemisphereLight('#f4f5e8', '#657565', 2.0));
const sun = new THREE.DirectionalLight('#fff1d7', 2.1);
sun.position.set(-7, 13, 8);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -18;
sun.shadow.camera.right = 18;
sun.shadow.camera.top = 18;
sun.shadow.camera.bottom = -18;
scene.add(sun);

const materials = {
  wall: new THREE.MeshStandardMaterial({ color: '#e7ddc9', roughness: 0.92 }),
  accent: new THREE.MeshStandardMaterial({ color: '#b77d58', roughness: 0.9 }),
  floor: new THREE.MeshStandardMaterial({ color: '#9b7657', roughness: 0.82 }),
  tile: new THREE.MeshStandardMaterial({ color: '#d4c9b3', roughness: 0.78 }),
  wood: new THREE.MeshStandardMaterial({ color: '#684b37', roughness: 0.75 }),
  darkWood: new THREE.MeshStandardMaterial({ color: '#3f3028', roughness: 0.82 }),
  green: new THREE.MeshStandardMaterial({ color: '#526b4d', roughness: 0.9 }),
  leaf: new THREE.MeshStandardMaterial({ color: '#3f704c', roughness: 0.9 }),
  fabric: new THREE.MeshStandardMaterial({ color: '#718b83', roughness: 1 }),
  cream: new THREE.MeshStandardMaterial({ color: '#d8c5a5', roughness: 1 }),
  metal: new THREE.MeshStandardMaterial({ color: '#8c9188', metalness: 0.55, roughness: 0.4 }),
};

const colliders: THREE.Box3[] = [];
const interactables: Interactable[] = [];

function box(
  name: string,
  size: [number, number, number],
  position: [number, number, number],
  material: THREE.Material,
  options: { collision?: boolean; interact?: Omit<Interactable, 'object' | 'position'>; castShadow?: boolean } = {},
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.name = name;
  mesh.position.set(...position);
  mesh.castShadow = options.castShadow ?? true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  if (options.collision) colliders.push(new THREE.Box3().setFromObject(mesh));
  if (options.interact) {
    interactables.push({
      object: mesh,
      position: mesh.position.clone(),
      ...options.interact,
    });
  }
  return mesh;
}

function wall(size: [number, number, number], position: [number, number, number], material = materials.wall): void {
  box('wall', size, position, material, { collision: true, castShadow: true });
}

function cylinder(
  radiusTop: number,
  radiusBottom: number,
  height: number,
  position: [number, number, number],
  material: THREE.Material,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, 9), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

// House floor and veranda.
box('living-room-floor', [8, 0.18, 12], [-4, -0.1, 0], materials.floor);
box('kitchen-floor', [8, 0.18, 12], [4, -0.1, 0], materials.tile);
box('veranda-floor', [4, 0.18, 4.2], [-4, -0.12, 8.05], materials.floor);

// Outer walls. The front opening is the main entrance to the veranda.
wall([16, 3.2, 0.28], [0, 1.5, -6]);
wall([0.28, 3.2, 12], [-8, 1.5, 0]);
wall([0.28, 3.2, 12], [8, 1.5, 0]);
wall([3, 3.2, 0.28], [-6.5, 1.5, 6]);
wall([7, 3.2, 0.28], [4.5, 1.5, 6]);
// Internal partition with a generous open doorway.
wall([0.24, 3.2, 4.6], [0, 1.5, -3.7]);
wall([0.24, 3.2, 4.6], [0, 1.5, 3.7]);

// Warm timber lintel and posts frame the passage between living room and kitchen.
box('door-frame-left', [0.18, 2.4, 0.18], [-0.08, 1.2, -1.05], materials.wood);
box('door-frame-right', [0.18, 2.4, 0.18], [-0.08, 1.2, 1.05], materials.wood);
box('door-frame-top', [0.2, 0.18, 2.2], [-0.08, 2.42, 0], materials.wood);

// Veranda details.
wall([0.16, 0.9, 4], [-6, 0.42, 10], materials.wood);
wall([0.16, 0.9, 4], [-2, 0.42, 10], materials.wood);
box('veranda-rail', [4, 0.12, 0.14], [-4, 0.82, 10], materials.wood);
for (const x of [-5.5, -4.5, -3.5, -2.5]) box('rail-spindle', [0.08, 0.72, 0.08], [x, 0.42, 10], materials.wood);

// Ceiling beams and a simple roof plane give the room a sheltered, lived-in feel.
for (const x of [-7, -3, 1, 5, 7]) {
  box('ceiling-beam', [0.16, 0.16, 12], [x, 3.12, 0], materials.wood);
}

// Living room furniture.
box('sofa-base', [3.3, 0.45, 1.25], [-4.5, 0.35, -2.8], materials.fabric, {
  interact: { title: 'The old sofa', description: 'A familiar, well-kept sofa. The cushions have softened with years of family evenings.' },
});
box('sofa-back', [3.3, 1.0, 0.3], [-4.5, 0.92, -3.25], materials.fabric);
for (const x of [-5.8, -4.5, -3.2]) box('sofa-cushion', [0.92, 0.16, 0.86], [x, 0.66, -2.8], materials.cream);
box('coffee-table-top', [2.1, 0.14, 1.0], [-4.2, 0.62, -0.8], materials.wood, {
  interact: { title: 'Coffee table', description: 'A wooden table with a few coasters and a neatly folded newspaper.' },
});
for (const x of [-5, -3.4]) box('coffee-table-leg', [0.12, 0.55, 0.12], [x, 0.3, -0.8], materials.darkWood);
box('sideboard', [2.8, 0.9, 0.5], [-6.6, 0.5, 1.7], materials.wood, {
  interact: { title: 'Family photographs', description: 'Framed family photographs line the sideboard. Some show you visiting as a child.' },
});
box('sideboard-top', [3, 0.12, 0.62], [-6.6, 1.0, 1.7], materials.darkWood);
box('rug', [4.6, 0.035, 3.0], [-4.4, 0.015, -0.8], new THREE.MeshStandardMaterial({ color: '#b68b68', roughness: 1 }), { castShadow: false });
box('window-sill', [0.2, 0.14, 2.6], [-7.82, 1.55, -2.7], materials.wood);
box('window-glass', [0.05, 1.4, 2.3], [-7.88, 2.35, -2.7], new THREE.MeshStandardMaterial({ color: '#a9c9c3', transparent: true, opacity: 0.32, roughness: 0.2 }));
box('reading-lamp-base', [0.32, 0.08, 0.32], [-2.4, 0.95, -1.4], materials.metal, {
  interact: { title: 'Reading lamp', description: 'A small brass lamp. It looks like someone was reading here earlier.' },
});
cylinder(0.08, 0.08, 0.8, [-2.4, 1.35, -1.4], materials.metal);
const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.35, 12), materials.cream);
lampShade.position.set(-2.4, 1.78, -1.4);
scene.add(lampShade);

// Kitchen and dining area.
box('kitchen-counter', [4.6, 0.95, 0.85], [4.7, 0.48, -4.9], materials.wood, {
  interact: { title: 'Kitchen counter', description: 'The kitchen smells faintly of filter coffee and toasted spices.' },
});
box('counter-top', [4.75, 0.12, 0.96], [4.7, 1.0, -4.9], materials.cream);
box('dining-table', [2.4, 0.14, 1.35], [3.8, 0.82, 1.0], materials.wood, {
  interact: { title: 'Dining table', description: 'A clean table set for breakfast. There is a steel tumbler beside a small plate.' },
});
for (const x of [2.8, 4.8]) for (const z of [0.55, 1.45]) {
  box('dining-leg', [0.12, 0.78, 0.12], [x, 0.4, z], materials.darkWood);
}
box('kitchen-shelf', [3.5, 0.16, 0.48], [4.7, 2.2, -5.55], materials.wood, {
  interact: { title: 'Open shelves', description: 'Steel containers, ceramic jars and a row of well-used spice tins.' },
});
for (const x of [3.4, 4.15, 4.9, 5.65]) {
  cylinder(0.16, 0.16, 0.32, [x, 2.43, -5.55], materials.cream);
}

// Plants add a little coastal greenery to the veranda and interior.
function plant(x: number, z: number, scale = 1): void {
  cylinder(0.25 * scale, 0.3 * scale, 0.45 * scale, [x, 0.22 * scale, z], materials.accent);
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI * 2 * i) / 6;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.16 * scale, 0.9 * scale, 7), materials.leaf);
    leaf.position.set(x + Math.cos(angle) * 0.28 * scale, 0.8 * scale, z + Math.sin(angle) * 0.28 * scale);
    leaf.rotation.z = -Math.cos(angle) * 0.55;
    leaf.rotation.x = Math.sin(angle) * 0.55;
    leaf.castShadow = true;
    scene.add(leaf);
  }
}
plant(-7.2, 8.7, 1.2);
plant(-1.2, 8.5, 0.9);
plant(-7.2, -4.9, 0.9);
plant(7.0, 4.7, 1.0);

// Exterior garden hints visible from the veranda.
const gardenGround = new THREE.Mesh(
  new THREE.PlaneGeometry(60, 60),
  new THREE.MeshStandardMaterial({ color: '#6e8969', roughness: 1 }),
);
gardenGround.rotation.x = -Math.PI / 2;
gardenGround.position.set(0, -0.24, 17);
gardenGround.receiveShadow = true;
scene.add(gardenGround);
for (const [x, z, s] of [[-9, 13, 1.5], [-1, 15, 1.1], [-11, 19, 1.8], [4, 15, 1.3], [10, 20, 1.8]] as const) {
  cylinder(0.16 * s, 0.24 * s, 3.2 * s, [x, 1.6 * s, z], materials.wood);
  for (let i = 0; i < 5; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.9 * s, 8, 6), materials.leaf);
    leaf.scale.set(0.65, 1.3, 0.65);
    leaf.position.set(x + Math.cos(i * 1.25) * 0.75 * s, 3.3 * s, z + Math.sin(i * 1.25) * 0.75 * s);
    leaf.castShadow = true;
    scene.add(leaf);
  }
}

// A warm pool of light keeps the interior from feeling flat.
const warmLight = new THREE.PointLight('#ffd9a1', 22, 11, 2);
warmLight.position.set(-4.3, 2.65, 0.5);
scene.add(warmLight);

const held = new Set<string>();
let yaw = 0;
let pitch = 0;
let nearest: Interactable | null = null;
let toastTimeout = 0;
let draggingLook = false;
let lastPointer = { x: 0, y: 0 };
const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

function showToast(message: string): void {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove('visible'), 3600);
}

function collides(x: number, z: number): boolean {
  const radius = 0.28;
  const playerBox = new THREE.Box3(
    new THREE.Vector3(x - radius, 0, z - radius),
    new THREE.Vector3(x + radius, 2, z + radius),
  );
  return colliders.some((wallBox) => playerBox.intersectsBox(wallBox));
}

function updateRoom(): void {
  const x = camera.position.x;
  const z = camera.position.z;
  if (z > 6.1) roomName.textContent = 'VERANDA';
  else if (x > 0.4) roomName.textContent = 'KITCHEN & DINING';
  else roomName.textContent = 'LIVING ROOM';
}

function findNearestInteractable(): void {
  let candidate: Interactable | null = null;
  let bestDistance = 2.65;
  for (const item of interactables) {
    const distance = camera.position.distanceTo(item.position);
    if (distance < bestDistance) {
      bestDistance = distance;
      candidate = item;
    }
  }
  nearest = candidate;
  interactionPanel.hidden = !candidate;
  if (candidate) {
    interactionTitle.textContent = candidate.title;
    interactionDescription.textContent = candidate.description;
  }
}

function interact(): void {
  if (!nearest) return;
  showToast(nearest.description);
}

function resize(): void {
  const width = viewport.clientWidth;
  const height = viewport.clientHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}
window.addEventListener('resize', resize);
resize();

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
    held.add(key);
    event.preventDefault();
  }
  if (key === 'e' || key === 'enter') interact();
  if (key === 'escape') document.exitPointerLock?.();
});
window.addEventListener('keyup', (event) => held.delete(event.key.toLowerCase()));
window.addEventListener('blur', () => held.clear());

renderer.domElement.addEventListener('click', () => {
  if (!isTouchDevice && document.pointerLockElement !== renderer.domElement) {
    renderer.domElement.requestPointerLock?.();
  }
});
document.addEventListener('pointerlockchange', () => {
  const locked = document.pointerLockElement === renderer.domElement;
  startHint.classList.toggle('hidden', locked || isTouchDevice);
  lookHint.classList.toggle('hidden', !isTouchDevice);
});
document.addEventListener('mousemove', (event) => {
  if (document.pointerLockElement !== renderer.domElement) return;
  yaw -= event.movementX * 0.0022;
  pitch -= event.movementY * 0.0022;
  pitch = THREE.MathUtils.clamp(pitch, -1.25, 1.25);
});

renderer.domElement.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'touch') return;
  draggingLook = true;
  lastPointer = { x: event.clientX, y: event.clientY };
  renderer.domElement.setPointerCapture(event.pointerId);
});
renderer.domElement.addEventListener('pointermove', (event) => {
  if (!draggingLook || event.pointerType !== 'touch') return;
  const dx = event.clientX - lastPointer.x;
  const dy = event.clientY - lastPointer.y;
  lastPointer = { x: event.clientX, y: event.clientY };
  yaw -= dx * 0.006;
  pitch -= dy * 0.006;
  pitch = THREE.MathUtils.clamp(pitch, -1.25, 1.25);
});
renderer.domElement.addEventListener('pointerup', () => { draggingLook = false; });
renderer.domElement.addEventListener('pointercancel', () => { draggingLook = false; });

document.querySelectorAll<HTMLButtonElement>('[data-move]').forEach((button) => {
  const direction = button.dataset.move!;
  const keyByDirection: Record<string, string> = {
    forward: 'w', back: 's', left: 'a', right: 'd',
  };
  const key = keyByDirection[direction];
  const release = () => held.delete(key);
  button.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    held.add(key);
    button.setPointerCapture(event.pointerId);
  });
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
});

document.querySelector<HTMLButtonElement>('#interact-button')!.addEventListener('click', interact);
document.querySelector<HTMLButtonElement>('#mobile-interact')!.addEventListener('click', interact);

const clock = new THREE.Clock();
function animate(): void {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.05);
  const move = new THREE.Vector3();
  if (held.has('w') || held.has('arrowup')) move.z -= 1;
  if (held.has('s') || held.has('arrowdown')) move.z += 1;
  if (held.has('a') || held.has('arrowleft')) move.x -= 1;
  if (held.has('d') || held.has('arrowright')) move.x += 1;
  if (move.lengthSq() > 0) {
    move.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    const speed = 3.2 * delta;
    const nextX = camera.position.x + move.x * speed;
    const nextZ = camera.position.z + move.z * speed;
    if (!collides(nextX, camera.position.z)) camera.position.x = nextX;
    if (!collides(camera.position.x, nextZ)) camera.position.z = nextZ;
  }
  camera.rotation.y = yaw;
  camera.rotation.x = pitch;
  updateRoom();
  findNearestInteractable();
  renderer.render(scene, camera);
}
animate();

if (isTouchDevice) {
  document.querySelector<HTMLDivElement>('#mobile-controls')!.classList.add('visible');
  startHint.classList.add('hidden');
  lookHint.classList.remove('hidden');
} else {
  document.querySelector<HTMLDivElement>('#mobile-controls')!.classList.remove('visible');
}
