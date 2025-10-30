// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize Particles.js
  initParticles();
  
  // Initialize GSAP animations
  initGSAPAnimations();
  
  // Initialize Three.js flowchart
  initThreeJSFlowchart();
  
  // Initialize interactive elements
  initInteractiveElements();
  
  // Initialize cursor trail
  initCursorTrail();
});

// Particles.js initialization
function initParticles() {
  particlesJS('particles-js', {
    particles: {
      number: { value: 80, density: { enable: true, value_area: 800 } },
      color: { value: ["#60a5fa", "#8b5cf6", "#06b6d4"] },
      shape: { type: 'circle' },
      opacity: { value: 0.4, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false } },
      size: { value: 3, random: true, anim: { enable: true, speed: 2, size_min: 0.1, sync: false } },
      line_linked: { enable: true, distance: 140, color: '#8b5cf6', opacity: 0.15, width: 1 },
      move: { enable: true, speed: 1.8, direction: 'none', random: true, straight: false, out_mode: 'out' }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'repulse' },
        onclick: { enable: true, mode: 'push' },
        resize: true
      },
      modes: {
        repulse: { distance: 120 },
        push: { particles_nb: 4 }
      }
    },
    retina_detect: true
  });
}

// GSAP animations initialization
function initGSAPAnimations() {
  gsap.registerPlugin(ScrollTrigger);
  
  // Animate cards on scroll
  gsap.utils.toArray('.card').forEach((el, i) => {
    gsap.fromTo(el, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.9, 
        delay: 0.05 * i, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%'
        }
      }
    );
  });
  
  // Animate title
  gsap.fromTo('.title', 
    { y: -8, opacity: 0 },
    { 
      y: 0, 
      opacity: 1, 
      duration: 1.1, 
      ease: 'elastic.out(1, 0.6)' 
    }
  );
  
  // Animate stats
  gsap.utils.toArray('.stat').forEach((el, i) => {
    gsap.fromTo(el, 
      { opacity: 0, y: 20, scale: 0.9 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 0.7, 
        delay: 0.1 * i, 
        ease: 'back.out(1.7)'
      }
    );
  });
  
  // Animate process steps
  gsap.utils.toArray('.process-step').forEach((el, i) => {
    gsap.fromTo(el, 
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6, 
        delay: 0.1 * i, 
        ease: 'power2.out'
      }
    );
  });
  
  // Animate benefit cards
  gsap.utils.toArray('.benefit-card').forEach((el, i) => {
    gsap.fromTo(el, 
      { opacity: 0, x: (i % 2 === 0) ? -30 : 30 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 0.8, 
        delay: 0.1 * i, 
        ease: 'power3.out'
      }
    );
  });
}

// Three.js flowchart initialization
function initThreeJSFlowchart() {
  const container = document.getElementById('rag-flowchart');
  if (!container) return;
  
  const width = container.clientWidth;
  const height = container.clientHeight;
  
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x081018);
  
  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
  camera.position.set(0, 0, 10);
  
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  container.appendChild(renderer.domElement);
  
  const light = new THREE.PointLight(0xffffff, 1);
  light.position.set(5, 5, 5);
  scene.add(light);
  
  const ambient = new THREE.AmbientLight(0xffffff, 0.25);
  scene.add(ambient);
  
  // Node positions and colors
  const nodePositions = [
    { x: -6, y: 2 }, { x: -3, y: 2 }, { x: 0, y: 2 }, { x: 3, y: 2 }, { x: 6, y: 2 },
    { x: 6, y: 0 }, { x: 3, y: -2 }, { x: 0, y: -2 }, { x: -3, y: -2 }, { x: -6, y: -2 }
  ];
  
  const colors = [
    0x60a5fa, 0x8b5cf6, 0x06b6d4, 0xa855f7, 0x60a5fa,
    0x8b5cf6, 0x06b6d4, 0xa855f7, 0x60a5fa, 0x8b5cf6
  ];
  
  const labels = [
    "User Query", "Query Analysis", "Data Retrieval", "Context Integration", "Response Generation",
    "Fact Checking", "Output", "Feedback Loop", "Continuous Learning", "Model Update"
  ];
  
  const nodes = [];
  
  // Create nodes
  nodePositions.forEach((p, i) => {
    // Different geometries for different nodes
    let geo;
    if (i % 3 === 0) {
      geo = new THREE.SphereGeometry(0.5, 32, 32);
    } else if (i % 3 === 1) {
      geo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
    } else {
      geo = new THREE.ConeGeometry(0.6, 1, 24);
    }
    
    const mat = new THREE.MeshStandardMaterial({
      color: colors[i],
      emissive: colors[i],
      emissiveIntensity: 0.25,
      metalness: 0.2,
      roughness: 0.4
    });
    
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(p.x, p.y, 0);
    scene.add(mesh);
    nodes.push(mesh);
    
    // Create labels using canvas
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], 128, 36);
    
    const tex = new THREE.CanvasTexture(canvas);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    spr.position.set(p.x, p.y + 1.2, 0);
    spr.scale.set(3.6, 0.9, 1);
    scene.add(spr);
  });
  
  // Create connections
  const connections = [];
  for (let i = 0; i < nodePositions.length - 1; i++) {
    const s = nodePositions[i];
    const e = nodePositions[i + 1];
    
    const curve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(s.x, s.y, 0),
      new THREE.Vector3((s.x + e.x) / 2, s.y + 1, 0),
      new THREE.Vector3((s.x + e.x) / 2, e.y + 1, 0),
      new THREE.Vector3(e.x, e.y, 0)
    );
    
    const points = curve.getPoints(50);
    const geom = new THREE.BufferGeometry().setFromPoints(points);
    const mat = new THREE.LineBasicMaterial({ color: colors[i], transparent: true, opacity: 0.6 });
    const line = new THREE.Line(geom, mat);
    scene.add(line);
    connections.push(line);
  }
  
  // Create feedback loop
  const fs = nodePositions[9];
  const fe = nodePositions[0];
  const fbCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(fs.x, fs.y, 0),
    new THREE.Vector3(fs.x - 4, fs.y - 3, 0),
    new THREE.Vector3(fe.x - 4, fe.y + 3, 0),
    new THREE.Vector3(fe.x, fe.y, 0)
  );
  
  const fbPoints = fbCurve.getPoints(100);
  const fbGeom = new THREE.BufferGeometry().setFromPoints(fbPoints);
  const fbMat = new THREE.LineBasicMaterial({ color: 0x06b6d4, opacity: 0.6, transparent: true });
  const fbLine = new THREE.Line(fbGeom, fbMat);
  scene.add(fbLine);
  
  // Animation loop
  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.01;
    
    // Animate nodes
    nodes.forEach((n, i) => {
      n.rotation.x += 0.008 + i * 0.001;
      n.rotation.y += 0.01 + i * 0.001;
      const s = 0.9 + Math.sin(t * 2 + i) * 0.06;
      n.scale.set(s, s, s);
    });
    
    // Animate connections
    connections.forEach((c, i) => {
      c.material.color.setHSL((t * 0.05 + i * 0.02) % 1, 1, 0.5);
      c.material.opacity = 0.4 + Math.sin(t * 2 + i) * 0.25;
    });
    
    // Animate feedback loop
    fbLine.material.color.setHSL((t * 0.05) % 1, 1, 0.5);
    scene.rotation.y = Math.sin(t * 0.1) * 0.06;
    
    renderer.render(scene, camera);
  }
  
  animate();
  
  // Handle window resize
  window.addEventListener('resize', () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
}

// Initialize interactive elements
function initInteractiveElements() {
  // Reaction floating emoji
  const emojiContainer = document.getElementById('emojiContainer');
  
  function emitEmoji(x, y, emoji) {
    const span = document.createElement('div');
    span.textContent = emoji;
    span.className = 'float-emoji';
    span.style.left = (x - 12) + 'px';
    span.style.top = (y - 12) + 'px';
    emojiContainer.appendChild(span);
    
    gsap.to(span, {
      y: -50,
      opacity: 0,
      duration: 1.2,
      ease: 'power2.out',
      onComplete: () => span.remove()
    });
  }
  
  // Add event listeners to action buttons
  document.getElementById('likeBtn')?.addEventListener('click', (e) => {
    const r = e.target.getBoundingClientRect();
    emitEmoji(r.left + 20, r.top - 10, '👍');
    
    // Add animation to button
    gsap.to(e.target, {
      scale: 1.1,
      duration: 0.2,
      yoyo: true,
      repeat: 1
    });
  });
  
  document.getElementById('commentBtn')?.addEventListener('click', (e) => {
    const r = e.target.getBoundingClientRect();
    emitEmoji(r.left + 20, r.top - 10, '💬');
    
    // Add animation to button
    gsap.to(e.target, {
      scale: 1.1,
      duration: 0.2,
      yoyo: true,
      repeat: 1
    });
  });
  
  document.getElementById('shareBtn')?.addEventListener('click', (e) => {
    const r = e.target.getBoundingClientRect();
    emitEmoji(r.left + 20, r.top - 10, '🔁');
    
    // Add animation to button
    gsap.to(e.target, {
      scale: 1.1,
      duration: 0.2,
      yoyo: true,
      repeat: 1
    });
  });
}

// Cursor trail effect
function initCursorTrail() {
  const trailCount = 12;
  const trails = [];
  const cursorTrailContainer = document.getElementById('cursorTrail') || document.body;
  
  // Create trail elements
  for (let i = 0; i < trailCount; i++) {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail-element';
    trail.style.opacity = '0';
    document.body.appendChild(trail);
    trails.push({
      element: trail,
      x: 0,
      y: 0,
      size: 12 - i,
      opacity: 1 - (i * 0.08)
    });
  }
  
  let mouseX = -100;
  let mouseY = -100;
  
  // Track mouse movement
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  // Animation loop for cursor trail
  function renderTrails() {
    trails.forEach((trail, i) => {
      const k = 0.15 * (i + 1);
      trail.x += (mouseX - trail.x) * k;
      trail.y += (mouseY - trail.y) * k;
      
      trail.element.style.left = trail.x + 'px';
      trail.element.style.top = trail.y + 'px';
      trail.element.style.width = trail.size + 'px';
      trail.element.style.height = trail.size + 'px';
      trail.element.style.opacity = trail.opacity.toString();
    });
    
    requestAnimationFrame(renderTrails);
  }
  
  renderTrails();
}

// Additional animations for enhanced visual appeal
function initAdditionalAnimations() {
  // Pulsing effect for author avatar
  gsap.to('.author-avatar', {
    scale: 1.05,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut'
  });
  
  // Animate benefit icons
  gsap.utils.toArray('.benefit-icon').forEach((icon, i) => {
    gsap.fromTo(icon, 
      { rotation: 0 },
      { 
        rotation: 360, 
        duration: 20, 
        repeat: -1, 
        ease: 'none',
        delay: i * 2
      }
    );
  });
  
  // Animate process step numbers
  gsap.utils.toArray('.step-number').forEach((step, i) => {
    gsap.fromTo(step, 
      { scale: 1 },
      { 
        scale: 1.1, 
        duration: 1.5, 
        repeat: -1, 
        yoyo: true, 
        ease: 'power1.inOut',
        delay: i * 0.2
      }
    );
  });
}

// Initialize additional animations after a short delay
setTimeout(initAdditionalAnimations, 1000);