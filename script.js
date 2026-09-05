// --- Image Comparison Sliders ---
const sliders = document.querySelectorAll('.image-comparison .slider');

sliders.forEach(slider => {
  const container = slider.parentElement;
  const imgAfter = container.querySelector('.img-after');
  const sliderLine = container.querySelector('.slider-line');
  const sliderButton = container.querySelector('.slider-button');
  
  slider.addEventListener('input', (e) => {
    const value = e.target.value;
    imgAfter.style.clipPath = `polygon(${value}% 0, 100% 0, 100% 100%, ${value}% 100%)`;
    sliderLine.style.left = `${value}%`;
  });
});

// --- Custom Cursor Glow ---
const cursorGlow = document.getElementById('cursor-glow');

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

// Expand glow when hovering over clickable elements
const interactables = document.querySelectorAll('a, .project-card, .skill-item, .achievement-card, .education-card, .experience-card, .interest-card');
interactables.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorGlow.style.width = '400px';
    cursorGlow.style.height = '400px';
    cursorGlow.style.background = 'radial-gradient(circle, rgba(0, 247, 255, 0.25) 0%, rgba(0,0,0,0) 70%)';
  });
  el.addEventListener('mouseleave', () => {
    cursorGlow.style.width = '300px';
    cursorGlow.style.height = '300px';
    cursorGlow.style.background = 'radial-gradient(circle, rgba(0, 247, 255, 0.15) 0%, rgba(0,0,0,0) 70%)';
  });
});

// --- Scroll Reveal Animation ---
const hiddenElements = document.querySelectorAll('.hidden');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, {
  threshold: 0.01,
  rootMargin: "0px 0px -50px 0px"
});

hiddenElements.forEach((el) => observer.observe(el));

// --- 3D Tilt Effect for Cards ---
const tiltElements = document.querySelectorAll('.tilt-effect');

tiltElements.forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate rotation based on cursor position relative to center of element
    const xPct = x / rect.width - 0.5;
    const yPct = y / rect.height - 0.5;
    
    // Max rotation in degrees
    const maxRotate = 10;
    
    const rotateX = yPct * -maxRotate;
    const rotateY = xPct * maxRotate;
    
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    el.style.transition = 'none'; // Remove transition for smooth tracking
  });
  
  el.addEventListener('mouseleave', () => {
    el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    el.style.transition = 'transform 0.5s ease'; // Add transition for smooth return
  });
});

// --- Three.js Enhanced 3D Background ---
const canvas = document.querySelector('#bg-canvas');
const scene = new THREE.Scene();

// Camera setup
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 50;

// Renderer setup
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  alpha: true,
  antialias: true
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

// Add ambient light
const ambientLight = new THREE.AmbientLight(0x00f7ff, 0.5);
scene.add(ambientLight);

// Add point light with glow
const pointLight = new THREE.PointLight(0x00f7ff, 1.5, 200);
pointLight.position.set(30, 30, 30);
scene.add(pointLight);

// Create floating geometric shapes
const geometries = [
  new THREE.IcosahedronGeometry(5, 4),
  new THREE.TetrahedronGeometry(4),
  new THREE.OctahedronGeometry(4)
];

const materials = [
  new THREE.MeshPhongMaterial({ color: 0x00f7ff, wireframe: true, opacity: 0.3, transparent: true }),
  new THREE.MeshPhongMaterial({ color: 0x0088ff, wireframe: true, opacity: 0.25, transparent: true }),
  new THREE.MeshPhongMaterial({ color: 0xff00ff, wireframe: true, opacity: 0.2, transparent: true })
];

const shapes = [];
for (let i = 0; i < 3; i++) {
  const mesh = new THREE.Mesh(geometries[i], materials[i]);
  mesh.position.set(
    (Math.random() - 0.5) * 80,
    (Math.random() - 0.5) * 80,
    (Math.random() - 0.5) * 80
  );
  mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
  shapes.push({ mesh, rotationSpeed: { x: Math.random() * 0.01, y: Math.random() * 0.01, z: Math.random() * 0.01 } });
  scene.add(mesh);
}

// Particle Geometry with connections
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2500;
const posArray = new Float32Array(particlesCount * 3);
const originalPosArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i += 3) {
  posArray[i] = (Math.random() - 0.5) * 150;
  posArray[i + 1] = (Math.random() - 0.5) * 150;
  posArray[i + 2] = (Math.random() - 0.5) * 150;
  
  originalPosArray[i] = posArray[i];
  originalPosArray[i + 1] = posArray[i + 1];
  originalPosArray[i + 2] = posArray[i + 2];
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Particle Material with enhanced glow
const particlesMaterial = new THREE.PointsMaterial({
  size: 0.3,
  color: 0x00f7ff,
  transparent: true,
  opacity: 0.95,
  blending: THREE.AdditiveBlending,
  sizeAttenuation: true
});

const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particleMesh);

// Create particle connections line system
const lineGeometry = new THREE.BufferGeometry();
const linePositions = new Float32Array(particlesCount * 6);
lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

const lineMaterial = new THREE.LineBasicMaterial({
  color: 0x00f7ff,
  transparent: true,
  opacity: 0.2,
  blending: THREE.AdditiveBlending
});

const linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
scene.add(linesMesh);

// Mouse Interaction
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;
const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (event) => {
  mouseX = (event.clientX - windowHalfX) / windowHalfX;
  mouseY = (event.clientY - windowHalfY) / windowHalfY;
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  
  const elapsedTime = clock.getElapsedTime();
  
  // Rotate geometric shapes
  shapes.forEach((shape, idx) => {
    shape.mesh.rotation.x += shape.rotationSpeed.x;
    shape.mesh.rotation.y += shape.rotationSpeed.y;
    shape.mesh.rotation.z += shape.rotationSpeed.z;
    
    // Orbital motion
    shape.mesh.position.x = Math.cos(elapsedTime * 0.3 + idx) * 40;
    shape.mesh.position.y = Math.sin(elapsedTime * 0.4 + idx) * 40;
    shape.mesh.position.z = Math.sin(elapsedTime * 0.2 + idx) * 40;
  });
  
  // Update particle positions with wave motion
  const positions = particleMesh.geometry.attributes.position.array;
  let lineIndex = 0;
  const linePositions = linesMesh.geometry.attributes.position.array;
  
  for (let i = 0; i < particlesCount; i++) {
    const i3 = i * 3;
    const x = originalPosArray[i3];
    const y = originalPosArray[i3 + 1];
    const z = originalPosArray[i3 + 2];
    
    // Complex wave motion
    positions[i3] = x + Math.sin(elapsedTime * 0.5 + y * 0.02) * 3 + Math.cos(elapsedTime * 0.3 + z * 0.02) * 2;
    positions[i3 + 1] = y + Math.cos(elapsedTime * 0.4 + x * 0.02) * 3 + Math.sin(elapsedTime * 0.35 + z * 0.02) * 2;
    positions[i3 + 2] = z + Math.sin(elapsedTime * 0.6 + x * 0.02 + y * 0.02) * 3;
    
    // Draw lines to nearby particles
    if (i % 5 === 0) {
      for (let j = i + 1; j < particlesCount && j < i + 15; j++) {
        const j3 = j * 3;
        const dx = positions[i3] - positions[j3];
        const dy = positions[i3 + 1] - positions[j3 + 1];
        const dz = positions[i3 + 2] - positions[j3 + 2];
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        
        if (distance < 30 && lineIndex < particlesCount * 6 - 6) {
          linePositions[lineIndex++] = positions[i3];
          linePositions[lineIndex++] = positions[i3 + 1];
          linePositions[lineIndex++] = positions[i3 + 2];
          linePositions[lineIndex++] = positions[j3];
          linePositions[lineIndex++] = positions[j3 + 1];
          linePositions[lineIndex++] = positions[j3 + 2];
        }
      }
    }
  }
  
  particleMesh.geometry.attributes.position.needsUpdate = true;
  linesMesh.geometry.attributes.position.needsUpdate = true;
  
  // Mouse parallax effect on camera
  camera.position.x += (mouseX * 20 - camera.position.x) * 0.05;
  camera.position.y += (-mouseY * 20 - camera.position.y) * 0.05;
  camera.lookAt(scene.position);
  
  // Subtle rotation
  particleMesh.rotation.z += 0.0001;
  
  renderer.render(scene, camera);
}

animate();

// Handle Window Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
