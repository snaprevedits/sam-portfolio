/* =============================================
   SCRIPT.JS — Sam David Portfolio
   ============================================= */

/* ---- 1. NAVBAR: Add scrolled class on scroll ---- */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ---- 2. MOBILE NAVIGATION TOGGLE ---- */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* ---- 3. SMOOTH SCROLL for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
  });
});

/* ---- 4. FADE-IN ON SCROLL (Intersection Observer) ---- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-in').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 80}ms`;
  observer.observe(el);
});

/* ---- 5. CONTACT FORM → opens mailto to samdavid13032007@gmail.com ---- */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name    = document.getElementById('cname').value.trim();
  const email   = document.getElementById('cemail').value.trim();
  const message = document.getElementById('cmessage').value.trim();

  if (!name || !email || !message) return;

  // Build pre-filled mailto link
  const subject = encodeURIComponent(`Portfolio Enquiry from ${name}`);
  const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:samdavid13032007@gmail.com?subject=${subject}&body=${body}`;

  // Show feedback after brief delay
  const btn = document.getElementById('submitBtn');
  btn.textContent = 'Opening email…';
  btn.disabled = true;

  setTimeout(() => {
    document.getElementById('formSuccess').classList.add('visible');
    this.reset();
    btn.textContent = 'Send Message →';
    btn.disabled = false;
    setTimeout(() => document.getElementById('formSuccess').classList.remove('visible'), 6000);
  }, 1500);
});

/* ---- 6. ACTIVE NAV LINK highlight on scroll ---- */
const sections    = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      allNavLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));
