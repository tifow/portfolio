/**
 * MST PORTFOLIO - ULTRA-MODERN LUXURY DEVELOPER THEME JAVASCRIPT
 * Author: Mohamed Siad Tifow (MST)
 * Version: 2.0 (2026 Edition)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initial State & Theme Handling
  initTheme();

  // 2. Interactive Spotlight Follower
  initSpotlight();

  // 3. Ambient Particle Background
  initParticleCanvas();

  // 4. Dynamic Typewriter
  initTypewriter();

  // 5. Mogadishu Live Clock
  initLiveClock();

  // 6. Navigation & Scroll Progress
  initNavigation();

  // 7. Skills Tabs & Animated Progress Bars
  initSkills();

  // 8. Projects Filter & Detail Modal
  initProjects();

  // 9. Copy to Clipboard
  initClipboard();

  // 10. Contact Form AJAX
  initContactForm();

  // 11. Animated Stats Counter
  initCounter();
});

/* ===================================================================
   1. Theme Management (Dark/Light Mode)
=================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('mst-theme');

  const activeTheme = savedTheme || (prefersDark ? 'dark' : 'dark'); // Default to dark luxury
  document.documentElement.setAttribute('data-theme', activeTheme);
  updateThemeIcon(activeTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('mst-theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#theme-toggle i');
  if (icon) {
    icon.className = theme === 'light' ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill';
  }
}

/* ===================================================================
   2. Interactive Spotlight Cursor Effect
=================================================================== */
function initSpotlight() {
  const spotlight = document.getElementById('spotlight');
  if (!spotlight) return;

  // Only enable on non-touch devices
  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    });
  } else {
    spotlight.style.display = 'none';
  }
}

/* ===================================================================
   3. Ambient Particle Background Canvas
=================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  const particleCount = Math.min(Math.floor(window.innerWidth / 20), 45);

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 1.8 + 0.6;
      this.color = Math.random() > 0.5 ? 'rgba(99, 102, 241, ' : 'rgba(6, 182, 212, ';
      this.alpha = Math.random() * 0.35 + 0.1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Connect particles that are close
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* ===================================================================
   4. Dynamic Typewriter Effect
=================================================================== */
function initTypewriter() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const roles = [
    'Full-Stack Developer',
    'Flutter Mobile Engineer',
    'SaaS Systems Architect',
    'UI/UX & Web Artisan'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      el.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      el.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 110;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2000; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400; // Pause before new word
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ===================================================================
   5. Live Mogadishu Clock
=================================================================== */
function initLiveClock() {
  const clockEl = document.getElementById('somalia-clock');
  if (!clockEl) return;

  function updateClock() {
    const options = {
      timeZone: 'Africa/Mogadishu',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    };
    const formatter = new Intl.DateTimeFormat([], options);
    clockEl.textContent = formatter.format(new Date());
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* ===================================================================
   6. Navigation, Scroll Progress, Active Links
=================================================================== */
function initNavigation() {
  const header = document.querySelector('.header');
  const progressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;

    // Progress Bar
    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }

    // Header Background Blur on Scroll
    if (header) {
      if (scrollTop > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Back To Top Button
    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // Active Section Spy
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Mobile Toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.className = navMenu.classList.contains('open') ? 'bi bi-x-lg' : 'bi bi-list';
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'bi bi-list';
      });
    });
  }

  // Back to top click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ===================================================================
   7. Skills Category Tabs & Animated Progress
=================================================================== */
const skillsData = {
  all: [
    { name: 'React / Next.js', pct: 95, icon: 'bi-code-slash' },
    { name: 'Flutter & Dart (iOS / Android)', pct: 90, icon: 'bi-phone' },
    { name: 'Node.js / Express', pct: 92, icon: 'bi-hdd-network' },
    { name: 'PHP / Laravel', pct: 88, icon: 'bi-filetype-php' },
    { name: 'JavaScript / TypeScript', pct: 94, icon: 'bi-filetype-js' },
    { name: 'MySQL & PostgreSQL', pct: 89, icon: 'bi-database' },
    { name: 'Firebase & Cloud Firestore', pct: 88, icon: 'bi-fire' },
    { name: 'HTML5 & Modern CSS3', pct: 96, icon: 'bi-filetype-html' },
    { name: 'REST APIs & GraphQL', pct: 92, icon: 'bi-cloud-check' },
    { name: 'Git, GitHub & CI/CD', pct: 90, icon: 'bi-git' }
  ],
  frontend: [
    { name: 'React / Next.js', pct: 95, icon: 'bi-code-slash' },
    { name: 'JavaScript (ES6+) / TypeScript', pct: 94, icon: 'bi-filetype-js' },
    { name: 'HTML5 & Modern CSS3', pct: 96, icon: 'bi-filetype-html' },
    { name: 'Tailwind CSS & Glassmorphism', pct: 93, icon: 'bi-brush' },
    { name: 'Responsive UI/UX Engineering', pct: 95, icon: 'bi-aspect-ratio' }
  ],
  backend: [
    { name: 'Node.js & Express.js', pct: 92, icon: 'bi-hdd-network' },
    { name: 'PHP & Laravel Framework', pct: 88, icon: 'bi-filetype-php' },
    { name: 'RESTful API & Microservices', pct: 92, icon: 'bi-cloud-check' },
    { name: 'MySQL & PostgreSQL Databases', pct: 89, icon: 'bi-database' },
    { name: 'Firebase & Realtime DB', pct: 88, icon: 'bi-fire' }
  ],
  mobile: [
    { name: 'Flutter Framework (Cross-Platform)', pct: 92, icon: 'bi-phone' },
    { name: 'Dart Programming Language', pct: 90, icon: 'bi-code-square' },
    { name: 'Mobile State Management (Bloc/Provider)', pct: 88, icon: 'bi-layers' },
    { name: 'Mobile REST & Firebase Sync', pct: 90, icon: 'bi-cloud-arrow-down' },
    { name: 'UI Animation & Native Feel', pct: 91, icon: 'bi-stars' }
  ]
};

function initSkills() {
  const tabBtns = document.querySelectorAll('.skills-tabs .tab-btn');
  const container = document.getElementById('skills-container');
  if (!container) return;

  function renderSkills(category) {
    const list = skillsData[category] || skillsData.all;
    container.innerHTML = list.map(item => `
      <div class="skill-card">
        <div class="skill-header">
          <div class="skill-name-wrap">
            <i class="bi ${item.icon} skill-icon"></i>
            <span class="skill-name">${item.name}</span>
          </div>
          <span class="skill-pct">${item.pct}%</span>
        </div>
        <div class="skill-progress-bar">
          <div class="skill-progress-fill" style="width: 0%" data-target="${item.pct}%"></div>
        </div>
      </div>
    `).join('');

    // Trigger fill animation
    setTimeout(() => {
      const bars = container.querySelectorAll('.skill-progress-fill');
      bars.forEach(bar => {
        bar.style.width = bar.getAttribute('data-target');
      });
    }, 50);
  }

  renderSkills('all');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-category');
      renderSkills(category);
    });
  });
}

/* ===================================================================
   8. Projects Database, Filter & Interactive Modal
=================================================================== */
const projectsData = [
  {
    id: 'erp-system',
    title: 'Enterprise ERP System',
    category: 'saas',
    categoryName: 'Enterprise SaaS',
    image: 'assets/img/erp.jpg',
    shortDesc: 'A full-scale enterprise resource planning solution with integrated billing, accounting, payroll, and warehouse workflows.',
    fullDesc: 'Comprehensive Enterprise ERP suite engineered for multi-branch organizations. Streamlines procurement, asset management, automated invoice generation, employee payroll, and real-time executive financial analytics.',
    features: [
      'Multi-branch real-time data synchronization',
      'Automated financial reporting and balance sheets',
      'Role-based granular access security & auditing',
      'Inventory reorder alerts & supplier tracking'
    ],
    tags: ['React', 'Node.js', 'PostgreSQL', 'Express', 'Tailwind', 'Chart.js']
  },
  {
    id: 'farm-mgmt',
    title: 'Farm Management Platform',
    category: 'saas',
    categoryName: 'AgriTech SaaS',
    image: 'assets/img/farm img.png',
    shortDesc: 'Smart agricultural cloud platform for crop cycle monitoring, livestock tracking, and yield forecasting.',
    fullDesc: 'An all-in-one AgriTech management platform designed to optimize agricultural operations. Tracks livestock health history, soil moisture metrics, harvest projections, and sales ledger.',
    features: [
      'Livestock lifecycle & veterinary schedule logs',
      'Crop seasonal yield projection analytics',
      'Automated expense tracking and profitability graphs',
      'Offline-capable data entry synchronization'
    ],
    tags: ['PHP/Laravel', 'MySQL', 'Bootstrap', 'JavaScript', 'REST API']
  },
  {
    id: 'hospital-mgmt',
    title: 'Hospital & Clinical Suite',
    category: 'saas',
    categoryName: 'Healthcare SaaS',
    image: 'assets/img/hospital.png',
    shortDesc: 'Digital health ecosystem managing electronic medical records, pharmacy inventory, and inpatient care.',
    fullDesc: 'A clinical management suite built for clinics and major hospitals. Connects doctors, nurses, labs, pharmacies, and patients with instant electronic health record access and digital prescription dispatch.',
    features: [
      'Electronic Health Records (EHR) with secure audit logs',
      'Integrated Pharmacy POS and batch expiry tracking',
      'Lab test requisition and digital results delivery',
      'Doctor schedule management and ward allocation'
    ],
    tags: ['React', 'Node.js', 'PostgreSQL', 'Socket.io', 'Tailwind']
  },
  {
    id: 'dentist-mgmt',
    title: 'Dentist Practice Management',
    category: 'saas',
    categoryName: 'Healthcare SaaS',
    image: 'assets/img/dentist.png',
    shortDesc: 'Specialized dental clinical system with interactive odontogram charting, appointment booking, and treatment history.',
    fullDesc: 'Tailored specifically for dental surgeons and dental practices. Includes interactive 3D/2D tooth chart diagnostic mapping, digital dental imagery storage, patient reminders, and payment installments.',
    features: [
      'Interactive visual odontogram treatment mapper',
      'SMS & WhatsApp automatic appointment reminders',
      'Treatment installment payment tracking',
      'Digital prescription and X-ray attachment gallery'
    ],
    tags: ['Laravel', 'Vue.js', 'MySQL', 'REST API', 'CSS3']
  },
  {
    id: 'grocery-app',
    title: 'Grocery Delivery Mobile App',
    category: 'app',
    categoryName: 'Flutter Mobile',
    image: 'assets/img/garocry.jpg',
    shortDesc: 'High-speed grocery shopping mobile app featuring real-time order tracking, live cart updates, and mobile payment.',
    fullDesc: 'Smooth cross-platform mobile shopping application built in Flutter with native 60fps animations. Features categories, dynamic search, promo codes, driver dispatch tracking, and local payment integration.',
    features: [
      'Intuitive product catalog with search & smart filters',
      'Real-time courier geolocation live tracking',
      'Push notifications for order stage updates',
      'Multiple payment methods including Mobile Money'
    ],
    tags: ['Flutter', 'Dart', 'Firebase', 'State Management', 'Google Maps API']
  },
  {
    id: 'coffee-app',
    title: 'Artisan Coffee Ordering App',
    category: 'app',
    categoryName: 'Flutter Mobile',
    image: 'assets/img/coffe.jpg',
    shortDesc: 'Boutique coffee ordering mobile experience with customizable brewing choices, rewards loyalty, and pickup timer.',
    fullDesc: 'A handcrafted mobile application for coffee lovers. Allows patrons to customize roast profiles, syrup levels, and milk types, collect loyalty points, and pre-order for contactless pickup.',
    features: [
      'Interactive drink builder with live preview',
      'Loyalty rewards stamp card and discount redemption',
      'Instant order prep notification countdown',
      'Ultra-smooth fluid transition animations'
    ],
    tags: ['Flutter', 'Dart', 'Provider', 'Figma UI', 'REST API']
  },
  {
    id: 'ludo-app',
    title: 'Ludo Classic Multiplayer Game',
    category: 'app',
    categoryName: 'Mobile Game',
    image: 'assets/img/ludo.jpg',
    shortDesc: 'Engaging real-time multiplayer board game with custom themes, dice physics, and competitive player matchmaking.',
    fullDesc: 'Modern mobile adaptation of the classic Ludo game. Supports pass-and-play local multiplayer, intelligent AI bot difficulty levels, dynamic dice rolling physics, and vibrant audio effects.',
    features: [
      'Local pass & play mode + solo vs intelligent AI',
      'Custom pawn skins and celebratory win animations',
      'Sound FX engine and haptic feedback',
      'Smooth 60FPS UI rendering'
    ],
    tags: ['Flutter', 'Dart', 'Custom Canvas', 'Audio Engine', 'Mobile']
  },
  {
    id: 'real-estate',
    title: 'Real Estate Portal & CRM',
    category: 'web',
    categoryName: 'Web Application',
    image: 'assets/img/real estate.jpg',
    shortDesc: 'Property marketplace enabling buyers, tenants, and agents to browse virtual tours, schedule viewings, and submit offers.',
    fullDesc: 'Modern real estate listing portal with property filters (price, bedrooms, location), interactive map view, broker direct messaging, and agent CRM dashboard for lead tracking.',
    features: [
      'Advanced map search with radius filtering',
      'High-resolution image galleries and video tours',
      'Agent lead inquiry manager with instant notifications',
      'Mortgage calculation estimator widget'
    ],
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL']
  },
  {
    id: 'school-system',
    title: 'School & Academy Management',
    category: 'saas',
    categoryName: 'EduTech SaaS',
    image: 'assets/img/school.jpg',
    shortDesc: 'Complete educational ERP managing student grading, teacher scheduling, online fee payments, and attendance.',
    fullDesc: 'End-to-end educational administration platform. Bridges parents, teachers, and school administrators with automated report card generation, exam schedules, and attendance registers.',
    features: [
      'Automated grading calculation & printable report cards',
      'Student attendance tracking with parent SMS alerts',
      'Fee management with fee receipt invoice generator',
      'Teacher timetable scheduling matrix'
    ],
    tags: ['PHP/Laravel', 'MySQL', 'Bootstrap', 'JavaScript']
  },
  {
    id: 'inventory-system',
    title: 'Modern Inventory & POS Hub',
    category: 'web',
    categoryName: 'Web Application',
    image: 'assets/img/inventory-img.jpg',
    shortDesc: 'Fast point-of-sale and stock management system with barcode scanner support, profit margins, and supplier orders.',
    fullDesc: 'Designed for retail stores and warehouses. Supports fast thermal receipt printing, instant barcode lookups, low stock reordering, and daily profit/loss breakdowns.',
    features: [
      'Barcode reader fast scanning interface',
      'Low stock warning threshold triggers',
      'Supplier purchase orders and dispatch receipts',
      'Daily profit and revenue breakdown charts'
    ],
    tags: ['JavaScript', 'PHP', 'MySQL', 'Bootstrap', 'Chart.js']
  },
  {
    id: 'hospital-appointment',
    title: 'Hospital Appointment Booking Web',
    category: 'web',
    categoryName: 'Web Application',
    image: 'assets/img/hospital.jpg',
    shortDesc: 'Online healthcare portal for doctor discovery, live availability calendar, and instant telemedicine booking.',
    fullDesc: 'Patient-centric portal designed to eliminate clinic waiting times. Patients can search by specialty, check doctor shifts, book confirmed appointment slots, and receive reminder notifications.',
    features: [
      'Real-time doctor calendar availability slot booking',
      'Specialist directory with ratings and reviews',
      'Automated booking confirmation via Email & SMS',
      'Doctor portal to manage daily schedule'
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL']
  },
  {
    id: 'elearning-platform',
    title: 'E-Learning & Video Academy',
    category: 'web',
    categoryName: 'Web Application',
    image: 'assets/img/e-leanin.jpg',
    shortDesc: 'Interactive digital learning environment with video lectures, quiz assessments, and student progress certifications.',
    fullDesc: 'A rich online academy platform where instructors publish multi-module video courses and students track completion milestones, submit quizzes, and earn verifiable certificates.',
    features: [
      'Video lesson streaming player with speed control',
      'Interactive quizzes with instant auto-grading',
      'Automated certificate generation on completion',
      'Course review and student discussion forum'
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'CSS3']
  }
];

function initProjects() {
  const grid = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('.portfolio-filter-bar .filter-btn');
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');

  if (!grid) return;

  function renderProjects(filter = 'all') {
    const filtered = filter === 'all' 
      ? projectsData 
      : projectsData.filter(p => p.category === filter);

    grid.innerHTML = filtered.map(p => `
      <div class="project-card" data-id="${p.id}">
        <div class="project-thumb-wrap">
          <span class="project-category-badge">${p.categoryName}</span>
          <img src="${p.image}" alt="${p.title}" class="project-thumb" loading="lazy">
          <div class="project-overlay">
            <button class="project-action-btn view-details-btn" title="View Project Details" data-id="${p.id}">
              <i class="bi bi-arrows-fullscreen"></i>
            </button>
          </div>
        </div>
        <div class="project-body">
          <h4 class="project-title">${p.title}</h4>
          <p class="project-desc">${p.shortDesc}</p>
          <div class="project-tech-tags">
            ${p.tags.slice(0, 4).map(t => `<span class="project-tech-tag">${t}</span>`).join('')}
          </div>
          <div class="project-footer">
            <span class="project-view-link view-details-link" data-id="${p.id}">
              Explore Details <i class="bi bi-arrow-right"></i>
            </span>
          </div>
        </div>
      </div>
    `).join('');

    // Attach click triggers
    grid.querySelectorAll('.view-details-btn, .view-details-link').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        openProjectModal(id);
      });
    });

    grid.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-id');
        openProjectModal(id);
      });
    });
  }

  // Initial render
  renderProjects('all');

  // Filter Buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      renderProjects(filter);
    });
  });

  // Modal Open Function
  function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project || !modal) return;

    document.getElementById('modal-img').src = project.image;
    document.getElementById('modal-img').alt = project.title;
    document.getElementById('modal-cat').textContent = project.categoryName;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-desc').textContent = project.fullDesc;

    const featuresList = document.getElementById('modal-features');
    if (featuresList) {
      featuresList.innerHTML = project.features.map(f => `<li><i class="bi bi-check2-circle text-accent me-2"></i> ${f}</li>`).join('');
    }

    const tagsWrap = document.getElementById('modal-tags');
    if (tagsWrap) {
      tagsWrap.innerHTML = project.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Modal Close
  function closeModal() {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ===================================================================
   9. Copy to Clipboard Utility
=================================================================== */
function initClipboard() {
  const copyBtns = document.querySelectorAll('.copy-btn');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        const originalIcon = btn.innerHTML;
        btn.innerHTML = '<i class="bi bi-check-lg" style="color: #10b981;"></i>';
        setTimeout(() => {
          btn.innerHTML = originalIcon;
        }, 2000);
      } catch (err) {
        console.error('Clipboard copy failed', err);
      }
    });
  });
}

/* ===================================================================
   10. Contact Form Submission
=================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const alert = document.getElementById('form-alert');
  const submitBtn = document.getElementById('submit-btn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending Message...';
    }

    try {
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        if (alert) {
          alert.className = 'status-alert success';
          alert.innerHTML = '<strong>Success!</strong> Thank you Mohamed, your message has been sent successfully. I will get back to you shortly!';
        }
        form.reset();
      } else {
        throw new Error('Server returned an error status.');
      }
    } catch (error) {
      if (alert) {
        alert.className = 'status-alert error';
        alert.innerHTML = '<strong>Notice:</strong> Message submission encountered an issue. Please reach me directly at <strong>maxamednor0@gmail.com</strong> or WhatsApp (+252 615455912).';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send Message <i class="bi bi-send-fill ms-2"></i>';
      }
    }
  });
}

/* ===================================================================
   11. Animated Stats Counter (Intersection Observer)
=================================================================== */
function initCounter() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-count');
          const suffix = counter.getAttribute('data-suffix') || '';
          let count = 0;
          const duration = 1500; // ms
          const increment = target / (duration / 25);

          const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
              counter.innerHTML = `${target}<span>${suffix}</span>`;
              clearInterval(timer);
            } else {
              counter.innerHTML = `${Math.floor(count)}<span>${suffix}</span>`;
            }
          }, 25);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-banner');
  if (statsSection) {
    observer.observe(statsSection);
  }
}
