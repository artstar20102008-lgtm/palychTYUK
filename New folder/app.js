/**
 * PHANTOM STUDIOS — Creative Application Engine (Expanded Translated Version)
 * Core logic orchestration: OS boot loader, keynote-grade smooth camera,
 * magnetic physics, horizontal workflow timeline, dynamic loading showcase,
 * operational console dashboard rendering, and ScrollTrigger stagger reveals.
 */

document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================================================
  // 1. STATE & CORE INSTANCES
  // ==========================================================================
  const state = {
    currentProjectIndex: 0,
    // Refactored to represent premium expandable empty dock slots (Translated to Russian)
    projects: [
      {
        name: "PROJECT_FRAME // 01",
        desc: "Это динамичный высокотехнологичный фрейм-плейсхолдер. Готов к интеграции вашего портфолио. Сюда можно будет легко вставить живые HTML-файлы, интерактивные WebGL-демо или видеопрезентации.",
        counter: "DOCK_SLOT // 01",
        tags: ["Three.js", "Shaders", "Interactive"],
        progress: "33.33%"
      },
      {
        name: "PROJECT_FRAME // 02",
        desc: "Высококонтрастный люксовый визуальный плейсхолдер, спроектированный для активного встраивания iframe. Поддерживает бесшовную интеграцию и кастомные панели телеметрии.",
        counter: "DOCK_SLOT // 02",
        tags: ["GSAP", "Liquid Glass", "Motion"],
        progress: "66.66%"
      },
      {
        name: "PROJECT_FRAME // 03",
        desc: "Полностью адаптивный, высокопроизводительный пустой фрейм для презентации премиальных автомобильных или архитектурных проектов.",
        counter: "DOCK_SLOT // 03",
        tags: ["WebGL", "Acoustical", "60FPS"],
        progress: "100%"
      }
    ],
    // Methodology process steps data (Descriptions translated to Russian)
    processSteps: [
      {
        name: "DISCOVERY",
        desc: "Глубокое погружение в экосистему бренда. Проведение технического аудита, определение креативных целей и подготовка голографических основ дизайна."
      },
      {
        name: "ART DIRECTION",
        desc: "Создание гармоничных высококонтрастных цветовых систем HSL, подбор строгих швейцарских шрифтовых сеток и разработка премиального дизайн-кода."
      },
      {
        name: "MOTION SYSTEMS",
        desc: "Разработка физики анимации с эффектом затухания, настройка интерполяции координат (LERP), плавных переходов камеры и сложной пространственной параллакс-динамики."
      },
      {
        name: "DEVELOPMENT",
        desc: "Программирование производительных, чистых и семантических фронтенд-модулей с использованием ванильных стандартов и аппаратного ускорения GPU."
      },
      {
        name: "OPTIMIZATION",
        desc: "Снижение циклов отрисовки DOM, оптимизация утечек памяти, стабилизация частоты кадров и настройка процедурного звукового движка Web Audio для нулевой задержки."
      },
      {
        name: "LAUNCH",
        desc: "Сборка полных данных телеметрии, обновление безопасных DNS-узлов, развертывание серверного окружения и запуск глобальной дистрибуции проекта."
      }
    ],
    isTransitioning: false,
    activeTab: "webgl",
    webglCanvasActive: false
  };

  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);

  // Initialize sound on first user touch if needed
  const triggerAudioInit = () => {
    if (window.phantomSound) {
      window.phantomSound.init();
    }
  };
  window.addEventListener("click", triggerAudioInit, { once: true });
  window.addEventListener("scroll", triggerAudioInit, { once: true });

  // ==========================================================================
  // 2. MAGNETIC HOVER PHYSICS & INTERACTION SOUNDS
  // ==========================================================================
  const setupMagneticElements = () => {
    const magneticTargets = document.querySelectorAll(".magnetic-target, .sound-btn, .skills-console-pill, .process-step-node, .tech-card");
    
    magneticTargets.forEach((target) => {
      // Hover Enter
      target.addEventListener("mouseenter", () => {
        if (window.phantomSound) {
          window.phantomSound.playHover();
        }
      });

      // Hover Move (Magnetic pulling physics)
      target.addEventListener("mousemove", (e) => {
        const bounds = target.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;
        
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        
        // Elastic pull multiplier
        const pullStrength = 0.28; 
        
        gsap.to(target, {
          x: deltaX * pullStrength,
          y: deltaY * pullStrength,
          duration: 0.35,
          ease: "power2.out"
        });
      });
      
      // Hover Leave
      target.addEventListener("mouseleave", () => {
        gsap.to(target, {
          x: 0,
          y: 0,
          duration: 0.55,
          ease: "elastic.out(1, 0.5)"
        });
      });

      // Mouse Click
      target.addEventListener("click", () => {
        if (window.phantomSound) {
          window.phantomSound.playClick();
        }
      });
    });
  };
  setupMagneticElements();

  // ==========================================================================
  // 3. SCI-FI OS LOADER SYSTEM
  // ==========================================================================
  const runLoaderSequence = () => {
    const logsContainer = document.getElementById("loader-logs");
    const progressFill = document.getElementById("loader-progress-fill");
    const percentageText = document.getElementById("loader-percentage");
    const loaderLogo = document.getElementById("loader-logo");
    
    const logs = [
      "SYSTEM DEPLOYMENT SEQUENCE... OK",
      "PHANTOM_CORE ENGINE v4.82 INITIALIZED",
      "CONNECTING TO NEURAL DATA NODE...",
      "LOADING DUST PARTICLES & VOLUMETRIC GRID...",
      "GLOW PROTOCOLS RENDERED IN 60FPS",
      "SYNTHESIZING DIGITAL SOUND ENGINE...",
      "PRE-RENDERING HOLOGRAPHIC CAMERA PARALLAX...",
      "PHANTOM EXPERIENCE LOADED SUCCESSFULLY."
    ];

    let currentLogIndex = 0;
    let currentProgress = 0;

    // Typewriter log routine
    const addLogLine = () => {
      if (currentLogIndex >= logs.length) return;
      
      const activeLines = logsContainer.querySelectorAll(".loader-log-line");
      activeLines.forEach(l => l.classList.remove("active"));

      const line = document.createElement("div");
      line.className = "loader-log-line active";
      line.innerHTML = `> ${logs[currentLogIndex]}`;
      logsContainer.appendChild(line);
      
      logsContainer.scrollTop = logsContainer.scrollHeight;
      currentLogIndex++;
      
      if (window.phantomSound) {
        window.phantomSound.playClick();
      }

      setTimeout(addLogLine, 220 + Math.random() * 180);
    };
    
    setTimeout(addLogLine, 300);

    const progressInterval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 4) + 1;
      
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(progressInterval);
        triggerLoaderComplete();
      }
      
      percentageText.textContent = `${currentProgress.toString().padStart(2, '0')}%`;
      progressFill.style.width = `${currentProgress}%`;
    }, 38);

    gsap.to(loaderLogo, {
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.2
    });
  };

  const triggerLoaderComplete = () => {
    const loader = document.getElementById("loader");
    
    if (window.phantomSound) {
      window.phantomSound.playAlert();
    }

    const tl = gsap.timeline({
      onComplete: () => {
        loader.style.display = "none";
        if (window.phantomWebGL) {
          window.phantomWebGL.init("three-bg-container");
        }
      }
    });

    tl.to("#loader-logo", {
      letterSpacing: "24px",
      filter: "blur(20px)",
      opacity: 0,
      duration: 0.8,
      ease: "power4.in"
    })
    .to(loader, {
      opacity: 0,
      duration: 0.9,
      ease: "power3.inOut"
    }, "-=0.3")
    .add(() => {
      revealHeroSection();
    }, "-=0.6");
  };

  // ==========================================================================
  // 4. HERO SECTION ENTRANCE REVEAL
  // ==========================================================================
  const revealHeroSection = () => {
    const heroTitle = document.getElementById("hero-title");
    const letters = heroTitle.querySelectorAll("span span");
    
    gsap.set(letters, { opacity: 0, filter: "blur(25px)", y: 60 });
    
    if (window.phantomSound) {
      window.phantomSound.playSwoosh();
    }

    const revealTl = gsap.timeline();
    
    revealTl.to(letters, {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      duration: 1.6,
      stagger: 0.08,
      ease: "power4.out"
    })
    .to("#hero-subtext", {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out"
    }, "-=0.9")
    .to("#hero-buttons", {
      opacity: 1,
      y: 0,
      duration: 1.0,
      ease: "power2.out"
    }, "-=0.9")
    .to("#scroll-indicator", {
      opacity: 1,
      y: 0,
      duration: 1.0,
      ease: "power2.out"
    }, "-=0.6");
  };

  runLoaderSequence();

  // ==========================================================================
  // 5. LENIS SMOOTH SCROLL INTEGRATION
  // ==========================================================================
  const initSmoothScroll = () => {
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Luxurious Apple momentum curve
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
    
    // Connect header links for smooth anchor scrolls
    document.querySelectorAll("a[href^='#']").forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute("href");
        if (targetId === "#") return;
        
        const target = document.querySelector(targetId);
        if (target) {
          lenis.scrollTo(target, {
            offset: 0,
            duration: 1.6,
            ease: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
          });
        }
      });
    });
  };
  initSmoothScroll();

  // ==========================================================================
  // 6. SCROLLTRIGGER: NEW DYNAMIC SECTIONS REVEAL TIMELINES
  // ==========================================================================
  
  // A. Digital Philosophy: Fullscreen stagger word reveal (Translated to Russian)
  const philosophyReveal = () => {
    const words = document.querySelectorAll(".philosophy-word");
    
    gsap.set(words, { opacity: 0, filter: "blur(20px)", scale: 0.9, y: 35 });
    
    gsap.to(words, {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      y: 0,
      duration: 1.4,
      stagger: 0.16,
      ease: "power4.out",
      scrollTrigger: {
        trigger: "#philosophy",
        start: "top 72%",
        toggleActions: "play none none none"
      }
    });
  };
  philosophyReveal();

  // B. Creative Process timeline reveal
  const processReveal = () => {
    gsap.fromTo("#process-detail-display", 
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#process",
          start: "top 68%",
          toggleActions: "play none none none"
        }
      }
    );
  };
  processReveal();

  // C. Tech Stack Cards float parallax
  const techCardsReveal = () => {
    const cards = document.querySelectorAll(".tech-card");
    
    cards.forEach((card, index) => {
      const yOffset = (index % 2 === 0) ? -40 : -75;
      
      gsap.from(card, {
        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#tech-stack",
          start: "top 78%",
          toggleActions: "play none none none"
        },
        delay: index * 0.15
      });
      
      gsap.to(card, {
        y: yOffset,
        ease: "none",
        scrollTrigger: {
          trigger: "#tech-stack",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });
  };
  techCardsReveal();

  // D. Fullscreen Immersive Statement Quote screen
  const statementQuoteReveal = () => {
    gsap.to("#quote-reveal-text", {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      duration: 2.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: "#quote-statement",
        start: "top 55%",
        toggleActions: "play none none none"
      }
    });
  };
  statementQuoteReveal();

  // ==========================================================================
  // 7. SHOWCASE 3D MOUSE PARALLAX & CAM DRIFT (Smoother Inertia Damping)
  // ==========================================================================
  const showcaseChamber = document.getElementById("showcase-chamber");
  
  if (showcaseChamber) {
    window.addEventListener("mousemove", (e) => {
      const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      const mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      
      const tiltX = mouseY * 11; 
      const tiltY = mouseX * 11; 
      
      gsap.to(showcaseChamber, {
        rotationX: tiltX,
        rotationY: tiltY,
        x: mouseX * 16,
        y: -mouseY * 11,
        duration: 1.8,
        ease: "power3.out",
        overwrite: "auto"
      });
    });
    
    // Ambient red light pulsing follow
    const ambientLight = document.querySelector(".red-ambient-light") || document.createElement("div");
    if (!ambientLight.parentNode) {
      ambientLight.className = "red-ambient-light";
      document.body.appendChild(ambientLight);
    }
    
    window.addEventListener("mousemove", (e) => {
      gsap.to(ambientLight, {
        left: e.clientX - 225,
        top: e.clientY - 225,
        duration: 1.2,
        ease: "power2.out"
      });
    });
  }

  // ==========================================================================
  // 8. SHOWCASE SWITCHER ENGINE (SEAMLESS DOCK DOCKING OVERLAY SCAN)
  // ==========================================================================
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const videoWrapper = document.getElementById("video-wrapper");
  const videoElem = document.getElementById("showcase-video");
  const placeholderLoader = document.getElementById("placeholder-loader");
  const loaderStatusText = document.getElementById("loader-status-text");
  
  const projectCounter = document.getElementById("project-counter");
  const projectName = document.getElementById("project-name");
  const projectDesc = document.getElementById("project-desc");
  const projectTags = document.getElementById("project-tags");
  const progressFill = document.getElementById("project-progress-fill");

  const initShowcaseDetails = () => {
    const project = state.projects[0];
    projectName.textContent = project.name;
    projectDesc.textContent = project.desc;
    projectCounter.textContent = project.counter;
    progressFill.style.width = project.progress;
    
    projectTags.innerHTML = "";
    project.tags.forEach(t => {
      const pill = document.createElement("span");
      pill.className = "tech-tag-pill";
      pill.textContent = t;
      projectTags.appendChild(pill);
    });
  };
  initShowcaseDetails();

  const switchProject = (direction) => {
    if (state.isTransitioning) return;
    state.isTransitioning = true;
    
    if (window.phantomSound) {
      window.phantomSound.playSwoosh();
    }
    
    if (direction === "next") {
      state.currentProjectIndex = (state.currentProjectIndex + 1) % state.projects.length;
    } else {
      state.currentProjectIndex = (state.currentProjectIndex - 1 + state.projects.length) % state.projects.length;
    }

    const project = state.projects[state.currentProjectIndex];

    // 1. Activate holographic screen glitch animation & dynamic loading scan
    videoWrapper.classList.add("glitch-active");
    placeholderLoader.classList.add("active");
    loaderStatusText.textContent = "ПОДКЛЮЧЕНИЕ ПРОЕКТА...";
    
    // 2. Animate HUD Details card using elegant scale blur transition
    gsap.timeline()
      .to("#project-card", {
        opacity: 0,
        y: 15,
        scale: 0.96,
        filter: "blur(8px)",
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => {
          projectCounter.textContent = project.counter;
          projectName.textContent = project.name;
          projectDesc.textContent = project.desc;
          progressFill.style.width = project.progress;
          
          projectTags.innerHTML = "";
          project.tags.forEach(t => {
            const pill = document.createElement("span");
            pill.className = "tech-tag-pill";
            pill.textContent = t;
            projectTags.appendChild(pill);
          });
          
          videoElem.style.filter = "contrast(1.4) brightness(1.2) hue-rotate(45deg)";
        }
      })
      .to("#project-card", {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.45,
        ease: "power3.out",
        delay: 0.25,
        onComplete: () => {
          videoWrapper.classList.remove("glitch-active");
          placeholderLoader.classList.remove("active");
          loaderStatusText.textContent = "SYS_LINK // ГОТОВ К ПОДКЛЮЧЕНИЮ";
          
          gsap.to(videoElem, {
            filter: "contrast(1.05) brightness(0.95) hue-rotate(0deg)",
            duration: 0.6,
            ease: "power1.out"
          });
          
          if (window.phantomSound) {
            window.phantomSound.playGlassChime();
          }
          
          state.isTransitioning = false;
        }
      });
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => switchProject("prev"));
    nextBtn.addEventListener("click", () => switchProject("next"));
  }

  // ==========================================================================
  // 9. METHODOLOGY CREATIVE PROCESS INTERFACE CLICKERS
  // ==========================================================================
  const stepNodes = document.querySelectorAll(".process-step-node");
  const processDetailName = document.getElementById("process-detail-name");
  const processDetailDesc = document.getElementById("process-detail-desc");
  const processTimelineFill = document.getElementById("process-timeline-fill");

  stepNodes.forEach((node, index) => {
    node.addEventListener("click", () => {
      stepNodes.forEach(n => n.classList.remove("active"));
      node.classList.add("active");

      if (window.phantomSound) {
        window.phantomSound.playHover();
      }

      const progressWidth = ((index + 1) / 6) * 100;
      processTimelineFill.style.width = `${progressWidth}%`;

      const info = state.processSteps[index];

      gsap.timeline()
        .to("#process-detail-display", {
          opacity: 0,
          y: 10,
          scale: 0.98,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => {
            processDetailName.textContent = info.name;
            processDetailDesc.textContent = info.desc;
          }
        })
        .to("#process-detail-display", {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          ease: "power3.out"
        });
    });
  });

  // ==========================================================================
  // 10. SCROLL TRIGGER: ACTIVE DIGITAL COUNTUPS
  // ==========================================================================
  const startStatCounters = () => {
    const stats = document.querySelectorAll(".stat-number");
    
    stats.forEach((stat) => {
      const target = parseInt(stat.getAttribute("data-target"), 10);
      const isFPS = target === 60;

      gsap.fromTo(stat, 
        { innerText: 0 },
        {
          innerText: target,
          duration: 2.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: stat,
            start: "top 88%",
            toggleActions: "play none none none"
          },
          snap: { innerText: 1 },
          onUpdate: function() {
            if (isFPS) {
              stat.textContent = `${Math.floor(this.targets()[0].innerText)}FPS`;
            } else {
              stat.textContent = `${Math.floor(this.targets()[0].innerText)}+`;
            }
          },
          onComplete: () => {
            stat.classList.add("glow-active");
          }
        }
      );
    });
  };
  startStatCounters();

  // ==========================================================================
  // 11. STATISTICS GLASS CARD 3D MOUSE PARALLAX TILT
  // ==========================================================================
  const setupStatCardTilt = () => {
    const cards = document.querySelectorAll(".stat-card-inner");
    
    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const bounds = card.getBoundingClientRect();
        const x = e.clientX - bounds.left;
        const y = e.clientY - bounds.top;
        
        const normX = (x / bounds.width) * 2 - 1;
        const normY = (y / bounds.height) * 2 - 1;
        
        const cardTiltY = normX * 12;
        const cardTiltX = -normY * 12;
        
        gsap.to(card, {
          rotationX: cardTiltX,
          rotationY: cardTiltY,
          duration: 0.35,
          ease: "power2.out",
          transformPerspective: 800
        });
        
        card.style.borderColor = `rgba(255, 31, 31, ${0.1 + Math.abs(normX) * 0.35})`;
      });
      
      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          rotationX: 0,
          rotationY: 0,
          duration: 0.6,
          ease: "power2.out"
        });
        
        card.style.borderColor = "rgba(255, 255, 255, 0.08)";
      });
    });
  };
  setupStatCardTilt();

  // ==========================================================================
  // 12. OPERATIONAL SKILLS CONSOLE HOVER/CLICK TAB MORPH
  // ==========================================================================
  const tabPills = document.querySelectorAll(".skills-console-pill");
  const tabContents = document.querySelectorAll(".skill-tab-content");
  const consoleScreenId = document.getElementById("console-subsystem-id");

  const tabHudStrings = {
    webgl: "CORE_WEBGL_3D",
    motion: "GSAP_MOTION_CHOREO",
    branding: "LUXURY_BRAND_IDENTITY",
    uiux: "UI_UX_HUD_LAYOUTS",
    engineering: "FRONTEND_PERFORMANCE_CODE",
    audio: "PROCEDURAL_ACOUSTIC_SYNTH"
  };

  tabPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const tabId = pill.getAttribute("data-tab");
      if (tabId === state.activeTab) return;
      
      if (state.activeTab === "webgl") {
        state.webglCanvasActive = false;
      }

      state.activeTab = tabId;

      if (window.phantomSound) {
        window.phantomSound.playGlassChime();
      }

      tabPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");

      consoleScreenId.textContent = tabHudStrings[tabId];
      gsap.fromTo(consoleScreenId, 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.3, repeat: 1, yoyo: true }
      );

      const activeTabContent = document.querySelector(`.skill-tab-content.active`);
      const targetTabContent = document.getElementById(`tab-${tabId}`);

      gsap.timeline()
        .to(activeTabContent, {
          opacity: 0,
          y: -10,
          duration: 0.25,
          ease: "power2.in",
          onComplete: () => {
            activeTabContent.classList.remove("active");
            targetTabContent.classList.add("active");
            
            triggerTabModuleAction(tabId);
          }
        })
        .fromTo(targetTabContent, 
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
        );
    });
  });

  const triggerTabModuleAction = (tabId) => {
    if (tabId === "webgl") {
      startWebGLMockRender();
    } else if (tabId === "engineering") {
      startEngineeringLogsTypewriter();
    }
  };
  
  // A. Operational render loop inside tab-webgl (Rotating 3D Wireframe canvas mesh)
  const startWebGLMockRender = () => {
    const canvas = document.getElementById("webgl-mock-canvas");
    if (!canvas) return;
    
    state.webglCanvasActive = true;
    const ctx = canvas.getContext("2d");
    
    canvas.width = 240;
    canvas.height = 200;

    let angle = 0;
    
    const drawCube = () => {
      if (!state.webglCanvasActive) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      angle += 0.015;

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const size = 50;

      const vertices = [
        { x: -1, y: -1, z: -1 }, { x: 1, y: -1, z: -1 },
        { x: 1, y: 1, z: -1 }, { x: -1, y: 1, z: -1 },
        { x: -1, y: -1, z: 1 }, { x: 1, y: -1, z: 1 },
        { x: 1, y: 1, z: 1 }, { x: -1, y: 1, z: 1 }
      ];

      const projected = vertices.map(v => {
        let x1 = v.x * Math.cos(angle) - v.z * Math.sin(angle);
        let z1 = v.x * Math.sin(angle) + v.z * Math.cos(angle);
        
        let y2 = v.y * Math.cos(angle * 0.7) - z1 * Math.sin(angle * 0.7);
        let z2 = v.y * Math.sin(angle * 0.7) + z1 * Math.cos(angle * 0.7);

        const depth = 2.0;
        const scale = size / (depth + z2 * 0.3);
        
        return {
          x: cx + x1 * scale,
          y: cy + y2 * scale
        };
      });

      const connect = (a, b) => {
        ctx.beginPath();
        ctx.moveTo(projected[a].x, projected[a].y);
        ctx.lineTo(projected[b].x, projected[b].y);
        ctx.strokeStyle = "rgba(255, 31, 31, 0.45)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      };

      connect(0, 1); connect(1, 2); connect(2, 3); connect(3, 0);
      connect(4, 5); connect(5, 6); connect(6, 7); connect(7, 4);
      connect(0, 4); connect(1, 5); connect(2, 6); connect(3, 7);
      
      ctx.fillStyle = "rgba(255, 31, 31, 0.8)";
      projected.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(drawCube);
    };

    drawCube();
  };
  setTimeout(startWebGLMockRender, 2000);

  // B. Engineering log row typewriter routines inside tab-engineering tab
  const startEngineeringLogsTypewriter = () => {
    const logsWrap = document.getElementById("engineering-console-logs");
    if (!logsWrap) return;
    
    logsWrap.innerHTML = "";

    const rows = [
      "SYS_INIT: COMPILING PIPELINE...",
      "GPU_ACCELERATOR: ACTIVATED (NODE: DIRECT3D12)",
      "DOM_TREE_WEIGHT: 0.12ms OPTIMIZED",
      "RENDER_LATENCY: 0.74ms (TARGET: <1.5ms)",
      "LENIS_DECEL_COEFF: 0.88 // SMOOTHNESS: TRUE",
      "VOLUMETRIC_FOG: CACHED SUCCESSFUL",
      "PROCEDURAL_ACOUSTIC: ENGINE IN STANDBY",
      "SYS_LINK: PHANTOM DEPLOYED // 60FPS STABLE"
    ];

    let rowIdx = 0;

    const printRow = () => {
      if (state.activeTab !== "engineering" || rowIdx >= rows.length) return;

      const logNode = document.createElement("div");
      logNode.className = "engineering-log-row";
      
      if (rowIdx === 1 || rowIdx === 3 || rowIdx === 7) {
        logNode.className += " accent";
      }

      logNode.textContent = `> ${rows[rowIdx]}`;
      logsWrap.appendChild(logNode);
      rowIdx++;

      setTimeout(printRow, 180 + Math.random() * 120);
    };

    printRow();
  };

  // ==========================================================================
  // 13. DYNAMIC SOUND VOLUME CONTROLLER
  // ==========================================================================
  const soundBtn = document.getElementById("sound-btn");
  
  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      if (window.phantomSound) {
        const isMuted = window.phantomSound.toggleMute();
        
        if (!isMuted) {
          soundBtn.classList.add("unmuted");
          document.body.classList.add("unmuted");
          
          gsap.fromTo(soundBtn, 
            { boxShadow: "0 0 0px var(--accent-glow)" },
            { boxShadow: "0 0 25px var(--accent-glow)", duration: 0.4, yoyo: true, repeat: 1 }
          );
        } else {
          soundBtn.classList.remove("unmuted");
          document.body.classList.remove("unmuted");
        }
      }
    });
  }
});
