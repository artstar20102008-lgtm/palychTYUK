/**
 * PHANTOM STUDIOS — Interactive WebGL Background Engine
 * Renders thousands of responsive volumetric particles using Three.js.
 * Features ultra-smooth mouse-repulsion physics and organic slow drift.
 */

class PhantomWebGLBackground {
  constructor() {
    this.container = null;
    this.canvas = null;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.particles = null;
    this.particleCount = 1200;
    
    // Mouse coordinates (normalized -1 to 1)
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.raycaster = null;
    this.plane = null;
    this.mouse3D = null;
    
    // Particle data arrays for custom physics
    this.particlePositions = [];
    this.particleVelocities = [];
    this.particleBasePositions = [];
    this.particleSizes = [];
    this.particleColors = [];
    this.particleSpeeds = [];
    this.particleNoiseOffsets = [];

    this.initBound = this.init.bind(this);
    this.animateBound = this.animate.bind(this);
    this.onResizeBound = this.onResize.bind(this);
    this.onMouseMoveBound = this.onMouseMove.bind(this);
  }

  // Initialize WebGL Scene
  init(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    // Check if THREE is defined (loaded via CDN)
    if (typeof THREE === 'undefined') {
      console.error("Three.js library not loaded. Retrying in 100ms...");
      setTimeout(() => this.init(containerId), 100);
      return;
    }

    this.canvas = document.createElement('canvas');
    this.canvas.id = 'three-bg-canvas';
    this.canvas.style.position = 'absolute';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.zIndex = '1';
    this.canvas.style.pointerEvents = 'none'; // Background only
    this.container.appendChild(this.canvas);

    // 1. Scene Setup
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x050505, 0.015);

    // 2. Camera Setup
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 100);
    this.camera.position.z = 30;

    // 3. Renderer Setup (Alpha enabled to blend with CSS backgrounds)
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 4. Mouse Interactivity Helpers
    this.raycaster = new THREE.Raycaster();
    this.mouse3D = new THREE.Vector3(0, 0, 0);
    
    // Create an invisible plane at z=0 to project mouse coordinates
    this.plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

    // 5. Generate Particles
    this.createParticleSystem();

    // 6. Event Listeners
    window.addEventListener('resize', this.onResizeBound);
    window.addEventListener('mousemove', this.onMouseMoveBound);

    // 7. Start Loop
    this.animateBound();
    console.log("Phantom WebGL Background Initialized.");
  }

  // Create customized particle cloud
  createParticleSystem() {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(this.particleCount * 3);
    const colors = new Float32Array(this.particleCount * 3);
    const sizes = new Float32Array(this.particleCount);

    // Custom circular glowing sprite
    const sprite = this.createGlowingParticleTexture();

    const crimson = new THREE.Color(0xff1f1f); // #ff1f1f Crimson Red
    const silver = new THREE.Color(0xd2d2d7);  // Silver
    const darkRed = new THREE.Color(0x660000); // Dark Crimson

    for (let i = 0; i < this.particleCount; i++) {
      // Position particles in a cylindrical/ellipsoidal space
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const radius = 10 + Math.random() * 28;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.7; // Flattened slightly
      const z = radius * Math.cos(phi) * 0.8 - 5; // offset backward

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Base positions for return spring physical simulation
      this.particleBasePositions.push(new THREE.Vector3(x, y, z));
      this.particlePositions.push(new THREE.Vector3(x, y, z));
      this.particleVelocities.push(new THREE.Vector3(0, 0, 0));

      // Particle speeds and noise details
      this.particleSpeeds.push(0.02 + Math.random() * 0.04);
      this.particleNoiseOffsets.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        z: Math.random() * 100
      });

      // Colors: 75% glowing red tones, 25% glowing silver/white
      let particleColor;
      const roll = Math.random();
      if (roll < 0.60) {
        // Vibrant neon crimson red
        particleColor = crimson.clone().multiplyScalar(0.7 + Math.random() * 0.4);
      } else if (roll < 0.85) {
        // Deep hot crimson (lower brightness/ambient)
        particleColor = darkRed.clone().multiplyScalar(0.8 + Math.random() * 0.4);
      } else {
        // Cyber silver sparks
        particleColor = silver.clone().multiplyScalar(0.6 + Math.random() * 0.4);
      }

      colors[i * 3] = particleColor.r;
      colors[i * 3 + 1] = particleColor.g;
      colors[i * 3 + 2] = particleColor.b;

      // Variable sizing: tiny micro dust to medium floating orbs
      sizes[i] = 0.08 + Math.pow(Math.random(), 3) * 0.6;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom Shader-like Points Material using Canvas Sprite
    const material = new THREE.PointsMaterial({
      size: 0.9,
      map: sprite,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: true,
      opacity: 0.8
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }

  // Create HTML5 Canvas Glowing Soft Circle Sprite
  createGlowingParticleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');

    // Create custom radial gradient to simulate luxurious volumetric light glow
    const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');      // Hot core
    grad.addColorStop(0.18, 'rgba(255, 255, 255, 0.9)');
    grad.addColorStop(0.4, 'rgba(255, 255, 255, 0.3)');  // Glowing edge
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');      // Empty transparent border

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }

  // Handle Resize
  onResize() {
    if (!this.renderer) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  // Track Mouse movement and interpolate smoothly
  onMouseMove(e) {
    // Normalise mouse coords for three.js raycaster (-1 to +1)
    this.mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
  }

  // Loop
  animate() {
    requestAnimationFrame(this.animateBound);

    if (!this.renderer) return;

    const time = Date.now() * 0.0002;

    // 1. Smoothly interpolate mouse coords for cinematic inertia (ultra-premium keynote drift)
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.024;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.024;

    // 2. Project 2D Mouse to 3D Plane coordinates
    this.raycaster.setFromCamera(new THREE.Vector2(this.mouse.x, this.mouse.y), this.camera);
    this.raycaster.ray.intersectPlane(this.plane, this.mouse3D);

    // 3. Dynamic Camera Drift (Parallax) based on mouse
    this.camera.position.x += (this.mouse.x * 4.8 - this.camera.position.x) * 0.016;
    this.camera.position.y += (this.mouse.y * 3.2 - this.camera.position.y) * 0.016;
    this.camera.lookAt(new THREE.Vector3(0, 0, -5));

    // 4. Update Particle Physics
    const positions = this.particles.geometry.attributes.position.array;

    for (let i = 0; i < this.particleCount; i++) {
      const idx = i * 3;
      
      let x = positions[idx];
      let y = positions[idx + 1];
      let z = positions[idx + 2];

      const base = this.particleBasePositions[i];
      const noise = this.particleNoiseOffsets[i];
      const speed = this.particleSpeeds[i];

      // A. Organic drift using sine/cosine offsets (simulates micro wind/fog)
      const driftX = Math.sin(time * 3 + noise.x) * speed * 2.5;
      const driftY = Math.cos(time * 2.5 + noise.y) * speed * 2.0;
      const driftZ = Math.sin(time * 4 + noise.z) * speed * 1.5;

      const targetX = base.x + driftX;
      const targetY = base.y + driftY;
      const targetZ = base.z + driftZ;

      // B. Mouse repulsion physics (magnetic field deflection)
      const dx = x - this.mouse3D.x;
      const dy = y - this.mouse3D.y;
      const dz = z - this.mouse3D.z;
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

      const repulsionRadius = 9.0;
      let forceX = 0;
      let forceY = 0;
      let forceZ = 0;

      if (distance < repulsionRadius) {
        // Stronger repulsion the closer the particle is
        const force = (repulsionRadius - distance) / repulsionRadius;
        const pushIntensity = 4.2;
        
        forceX = (dx / distance) * force * pushIntensity;
        forceY = (dy / distance) * force * pushIntensity * 0.8;
        forceZ = (dz / distance) * force * pushIntensity * 0.5;
      }

      // C. Spring physics: pull particle back to its organic target position
      const springConstant = 0.06; // Spring strength
      const friction = 0.86;        // Inertia dampening

      let vx = this.particleVelocities[i].x;
      let vy = this.particleVelocities[i].y;
      let vz = this.particleVelocities[i].z;

      // Acceleration towards target + mouse force
      const ax = (targetX - x) * springConstant + forceX;
      const ay = (targetY - y) * springConstant + forceY;
      const az = (targetZ - z) * springConstant + forceZ;

      vx = (vx + ax) * friction;
      vy = (vy + ay) * friction;
      vz = (vz + az) * friction;

      // Save new velocity
      this.particleVelocities[i].set(vx, vy, vz);

      // Apply velocity
      positions[idx] += vx;
      positions[idx + 1] += vy;
      positions[idx + 2] += vz;
    }

    // Mark geometry positions as dirty to trigger GPU update
    this.particles.geometry.attributes.position.needsUpdate = true;

    // Slowly rotate particle system as a whole for spatial volume feeling
    this.particles.rotation.y = time * 0.08;
    this.particles.rotation.x = time * 0.03;

    this.renderer.render(this.scene, this.camera);
  }
}

// Export singleton instance to window object
window.phantomWebGL = new PhantomWebGLBackground();
