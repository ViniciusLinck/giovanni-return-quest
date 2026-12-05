import gsap from 'gsap';
import {
  BoxGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  Scene,
  Shape,
  ShapeGeometry,
  WebGLRenderer,
} from 'three';

const edgeLanes = [-1.43, 1.43];

function buildArena(scene) {
  const hull = new MeshBasicMaterial({ color: '#2e202c' });
  const trim = new MeshBasicMaterial({ color: '#714957' });
  const deck = new MeshBasicMaterial({ color: '#3e303a' });
  const vent = new MeshBasicMaterial({ color: '#170f1a' });
  const hardware = new MeshBasicMaterial({ color: '#a67c88' });
  const wind = new MeshBasicMaterial({ color: '#622b39' });
  const windMark = new MeshBasicMaterial({ color: '#e48a90' });
  const safe = new MeshBasicMaterial({ color: '#184039' });
  const safeMark = new MeshBasicMaterial({ color: '#84e3c6' });
  const streakMaterial = new MeshBasicMaterial({ color: '#ffd4c7', transparent: true, opacity: 0, depthWrite: false });

  function place(geometry, material, position, parent = scene) {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  }

  function box(material, size, position, parent) {
    return place(new BoxGeometry(...size), material, position, parent);
  }

  box(vent, [10.1, 0.12, 4.6], [0, -0.72, 0]);
  box(hull, [10.65, 0.58, 4.85], [0, -0.4, 0]);
  box(trim, [10.7, 0.11, 4.9], [0, -0.08, 0]);
  box(deck, [10.45, 0.13, 4.65], [0, 0, 0]);
  box(safe, [8.95, 0.04, 1.37], [0.15, 0.082, 0]);

  for (const side of [-1, 1]) {
    box(safeMark, [8.95, 0.025, 0.048], [0.15, 0.12, side * 0.66]);
    box(hull, [9.55, 0.1, 0.15], [0, 0.095, side * 2.23]);
    box(trim, [2.75, 0.075, 0.07], [side * 2.8, 0.15, side * 2.23]);
    box(trim, [6.6, 0.07, 0.035], [0, -0.42, side * 2.429]);
    for (const x of [-4.85, -2.65, 0, 2.65, 4.85]) {
      box(hardware, [0.12, 0.095, 0.16], [x, 0.121, side * 2.23]);
    }
  }

  for (let index = -5; index <= 5; index += 1) {
    box(safeMark, [0.34, 0.02, 0.056], [index * 0.71 + 0.15, 0.111, 0]);
  }

  const chevron = new Shape();
  chevron.moveTo(-0.16, -0.23);
  chevron.lineTo(-0.045, -0.23);
  chevron.lineTo(0.185, 0);
  chevron.lineTo(-0.045, 0.23);
  chevron.lineTo(-0.16, 0.23);
  chevron.lineTo(0.062, 0);
  chevron.closePath();
  const chevronGeometry = new ShapeGeometry(chevron);
  chevronGeometry.rotateX(-Math.PI / 2);

  const rotors = [];
  const streaks = [];
  for (const z of edgeLanes) {
    box(wind, [8.95, 0.04, 1.43], [0.15, 0.082, z]);
    const fanGeometry = new CylinderGeometry(0.42, 0.42, 0.22, 20);
    fanGeometry.rotateZ(Math.PI / 2);
    box(hull, [0.48, 0.32, 1.1], [-4.81, 0.14, z]);
    place(fanGeometry, trim, [-4.86, 0.48, z]);
    const opening = new CylinderGeometry(0.34, 0.34, 0.06, 20);
    opening.rotateZ(Math.PI / 2);
    place(opening, vent, [-4.74, 0.48, z]);

    const rotor = new Group();
    rotor.position.set(-4.68, 0.48, z);
    scene.add(rotor);
    rotors.push(rotor);
    box(windMark, [0.05, 0.14, 0.14], [0, 0, 0], rotor);
    for (let bladeIndex = 0; bladeIndex < 3; bladeIndex += 1) {
      const blade = new Group();
      blade.rotation.x = (bladeIndex * Math.PI * 2) / 3;
      rotor.add(blade);
      box(hardware, [0.045, 0.26, 0.084], [0, 0.15, 0], blade);
    }

    for (let index = -3; index <= 3; index += 1) {
      place(chevronGeometry, windMark, [index * 1.13 + 0.16, 0.118, z]);
    }

    for (let index = 0; index < 10; index += 1) {
      const track = index % 2 === 0 ? -0.39 : 0.39;
      const streak = box(streakMaterial, [0.45, 0.03, 0.044], [0, 0.22, z + track]);
      streaks.push({ streak, offset: (index + (z > 0 ? 0.35 : 0)) / 10 });
    }
  }

  return { rotors, streaks, streakMaterial };
}

export function createAirshipWindScene(mount, showSchematic) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!context) return null;

  const scene = new Scene();
  let renderer;
  let observer;
  let timeline;

  function contextLost(event) {
    event.preventDefault();
    showSchematic();
  }

  function dispose() {
    canvas.removeEventListener('webglcontextlost', contextLost);
    timeline?.kill();
    observer?.disconnect();

    const geometries = new Set();
    const materials = new Set();
    scene.traverse((object) => {
      if (!object.isMesh) return;
      geometries.add(object.geometry);
      materials.add(object.material);
    });
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
    renderer?.dispose();
    if (!context.isContextLost()) context.getExtension('WEBGL_lose_context')?.loseContext();
    canvas.remove();
  }

  try {
    renderer = new WebGLRenderer({ canvas, context });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    canvas.addEventListener('webglcontextlost', contextLost);
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 50);
    camera.position.set(4.6, 10, 13);
    camera.lookAt(0, -0.15, 0);
    const { rotors, streaks, streakMaterial } = buildArena(scene);

    function resize() {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;

      const aspect = width / height;
      const halfWidth = Math.max(6.03, 3.05 * aspect);
      camera.left = -halfWidth;
      camera.right = halfWidth;
      camera.top = halfWidth / aspect;
      camera.bottom = -halfWidth / aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    }

    const animation = { progress: 0 };
    timeline = gsap.timeline({
      paused: true,
      onUpdate() {
        const { progress } = animation;
        const gust = Math.sin(progress * Math.PI);
        streakMaterial.opacity = 0.85 * gust;
        rotors.forEach((rotor) => {
          rotor.rotation.x = progress * Math.PI * 10;
        });
        streaks.forEach(({ streak, offset }) => {
          const phase = (offset + progress * 2.1) % 1;
          streak.position.x = -4.18 + phase * 8.38;
          streak.scale.x = Math.min(1, phase * 12, (1 - phase) * 12);
        });
        renderer.render(scene, camera);
      },
    });
    timeline.fromTo(animation, { progress: 0 }, { progress: 1, duration: 2.65, ease: 'none' });

    mount.append(canvas);
    observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();
    timeline.play();

    return { dispose, replay: () => timeline.restart() };
  } catch {
    dispose();
    return null;
  }
}
