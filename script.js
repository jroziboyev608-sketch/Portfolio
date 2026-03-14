// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 80;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) link.classList.add('active');
      else link.classList.remove('active');
    }
  });
});

// ===== TYPING EFFECT =====
const titles = ['Front-End Developer', 'UI/UX Designer', 'React Developer', 'Creative Coder'];
let titleIdx = 0, charIdx = 0, isDeleting = false;
const typedEl = document.getElementById('typed');

function type() {
  const current = titles[titleIdx];
  const cursor = '<span class="cursor"></span>';
  if (!isDeleting) {
    typedEl.innerHTML = current.slice(0, charIdx + 1) + cursor;
    charIdx++;
    if (charIdx === current.length) { isDeleting = true; setTimeout(type, 1800); return; }
  } else {
    typedEl.innerHTML = current.slice(0, charIdx - 1) + cursor;
    charIdx--;
    if (charIdx === 0) { isDeleting = false; titleIdx = (titleIdx + 1) % titles.length; }
  }
  setTimeout(type, isDeleting ? 60 : 100);
}
type();

// ===== PROJECT FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      if (match) {
        card.style.display = '';
        // Trigger reflow for transition
        card.offsetHeight; // eslint-disable-line no-unused-expressions
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
        card.style.pointerEvents = 'auto';
      } else {
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        card.style.pointerEvents = 'none';
        setTimeout(() => { card.style.display = 'none'; }, 400);
      }
    });
  });
});

// ===== SKILL BAR ANIMATION =====
const skillFills = document.querySelectorAll('.skill-fill');

function animateSkills() {
  skillFills.forEach(fill => {
    const rect = fill.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      fill.style.width = fill.dataset.width;
    }
  });
}
window.addEventListener('scroll', animateSkills);
animateSkills();

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.counter');
let counted = false;

function startCounters() {
  if (counted) return;
  const statsSection = document.querySelector('.stats');
  if (!statsSection) return;
  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    counted = true;
    counters.forEach(counter => {
      const target = +counter.dataset.target;
      let current = 0;
      const step = Math.ceil(target / 60);
      const update = () => {
        current += step;
        if (current >= target) { counter.textContent = target; return; }
        counter.textContent = current;
        requestAnimationFrame(update);
      };
      update();
    });
  }
}
window.addEventListener('scroll', startCounters);
startCounters();

// ===== SCROLL REVEAL (simple) =====
const revealEls = document.querySelectorAll('.section-title, .about-grid, .skill-card, .project-card, .stat-item, .contact-grid');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formSuccess.style.display = 'block';
  contactForm.reset();
  setTimeout(() => { formSuccess.style.display = 'none'; }, 4000);
});
