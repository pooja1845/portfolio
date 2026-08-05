// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

  // --- 1. MOBILE MENU TOGGLE ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars';
    }
  });

  const links = navLinks.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      mobileMenuBtn.querySelector('i').className = 'fa-solid fa-bars';
    });
  });


// --- 2. HEADER SCROLL SHADOW ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  // --- 2b. THEME TOGGLE (Dark / Light) ---
  const bodyEl = document.body;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

  const THEME_KEY = 'portfolio-theme';

  function applyTheme(theme) {
    if (theme === 'light') {
      bodyEl.classList.add('light');
      if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
    } else {
      bodyEl.classList.remove('light');
      if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
    }
  }

  // Load saved theme (default to dark)
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = bodyEl.classList.contains('light');
      const nextTheme = isLight ? 'dark' : 'light';
      applyTheme(nextTheme);
      localStorage.setItem(THEME_KEY, nextTheme);
    });
  }


  // --- 3. DYNAMIC TYPEWRITER EFFECT ---
  const words = ["AI/ML Engineer", "Data Analyst", "FastAPI Developer", "NLP Practitioner"];
  const typewriterText = document.getElementById('typewriter-text');
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];
    let displayText = currentWord.substring(0, charIndex);

    typewriterText.innerHTML = `${displayText}<span class="typewriter-cursor"></span>`;

    if (!isDeleting && charIndex < currentWord.length) {
      charIndex++;
      typeSpeed = 100;
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      typeSpeed = 50;
    } else if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  type();


  // --- 4. PROJECT DYNAMIC FILTERING ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });


  // --- 5. AMBIENT NETWORK-GRAPH CANVAS BACKGROUND ---
  // Restrained "blueprint" palette: ink navy + amber, low opacity — a quiet
  // network diagram rather than a glowing neon effect.
  const canvas = document.getElementById('canvas-bg');
  const ctx = canvas.getContext('2d');

  let particles = [];
  let particleCount = 55;
  let mouse = { x: null, y: null, targetX: null, targetY: null, radius: 160 };

  window.addEventListener('mousemove', (event) => {
    mouse.targetX = event.clientX;
    mouse.targetY = event.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.targetX = null;
    mouse.targetY = null;
  });

  function trackMouse() {
    if (mouse.targetX !== null && mouse.targetY !== null) {
      if (mouse.x === null) {
        mouse.x = mouse.targetX;
        mouse.y = mouse.targetY;
      } else {
        mouse.x += (mouse.targetX - mouse.x) * 0.08;
        mouse.y += (mouse.targetY - mouse.y) * 0.08;
      }
    } else {
      mouse.x = null;
      mouse.y = null;
    }
  }

  function getThemeColors() {
    const isLight = bodyEl.classList.contains('light');
    return {
      main: isLight ? { r: 27, g: 30, b: 37 } : { r: 232, g: 234, b: 240 },
      accent: isLight ? { r: 154, g: 115, b: 31 } : { r: 217, g: 166, b: 72 },
      connection: isLight ? 'rgba(27, 30, 37, 0.10)' : 'rgba(232, 234, 240, 0.09)'
    };
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    if (window.innerWidth < 768) {
      particleCount = 26;
    } else {
      particleCount = 55;
    }
    initParticles();
  }

  class Particle {
    constructor() {
      this.reset();
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.radius = Math.random() * 1.3 + 1;
      this.alpha = Math.random() * 0.25 + 0.25;

      // ~25% amber accents, rest use theme main color
      this.isAccent = Math.random() >= 0.75;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x += (dx / dist) * force * 0.4;
          this.y += (dy / dist) * force * 0.4;
        }
      }
    }

    draw() {
      const colors = getThemeColors();
      const c = this.isAccent ? colors.accent : colors.main;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${c.r}, ${c.g}, ${c.b}, ${this.alpha})`;
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  function drawConnections() {
    const maxDistance = 110;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.09;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = getThemeColors().connection;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function drawScene() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    trackMouse();

    drawConnections();

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
  }

  let lastTime = 0;
  const fps = 40;
  const nextFrameMs = 1000 / fps;

  function animate(timestamp) {
    requestAnimationFrame(animate);

    const elapsed = timestamp - lastTime;
    if (elapsed > nextFrameMs) {
      lastTime = timestamp - (elapsed % nextFrameMs);
      drawScene();
    }
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  requestAnimationFrame((time) => {
    lastTime = time;
    animate(time);
  });


  // --- 6. REAL CONTACT FORM SUBMIT ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      showStatus('Please fill in all form inputs.', 'error');
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

    fetch('https://formsubmit.co/ajax/samotapooja7@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        message: message,
        _subject: `New Portfolio Message from ${name}`
      })
    })
      .then(response => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error('Form submission failed.');
        }
      })
      .then(data => {
        showStatus('Thank you! Your message has been sent successfully. (Note: If this is the first submission, please click the activation link in your confirmation email.)', 'success');
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        setTimeout(() => {
          formStatus.style.display = 'none';
        }, 7000);
      })
      .catch(error => {
        showStatus('Oops! Something went wrong while sending your message. Please try again later.', 'error');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      });
  });

  function showStatus(msg, type) {
    formStatus.textContent = msg;
    formStatus.className = 'form-status';
    formStatus.classList.add(type);
    formStatus.style.display = 'block';
  }


// --- 7. HERO CHEVRON SCROLL INDICATOR ---
  const scrollIndicator = document.getElementById('scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }


  // --- 8. RELIABLE RESUME DOWNLOAD ---
  // Browsers often open PDFs in their built-in viewer instead of downloading,
  // and the plain `download` attribute can silently fail when serving locally.
  // Fetch the PDF as a Blob and trigger a download with an explicit filename.
  const resumeLinks = document.querySelectorAll('.download-resume');

  resumeLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      const fileName = link.getAttribute('data-resume-name') || 'Pooja_Kumari_Resume.pdf';
      const href = link.getAttribute('href') || 'Pooja_Resume.pdf';

      fetch(href)
        .then(response => {
          if (!response.ok) {
            throw new Error('Failed to fetch resume.');
          }
          return response.blob();
        })
        .then(blob => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        })
        .catch(() => {
          // Graceful fallback: open the PDF in a new tab if fetch fails.
          window.open(href, '_blank');
        });
    });
  });

});
