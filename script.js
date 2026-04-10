// ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===== FADE-IN ANIMATION ON SCROLL =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.card, .section').forEach(el => {
  observer.observe(el);
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== BUTTON HOVER EFFECT =====
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px)';
    this.style.boxShadow = '0 10px 25px rgba(212, 175, 55, 0.3)';
  });
  
  btn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = 'none';
  });
});

// ===== NAVBAR MOBILE TOGGLE =====
let mobileMenuOpen = false;

function toggleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  mobileMenuOpen = !mobileMenuOpen;
  
  if (mobileMenuOpen) {
    navLinks.classList.add('mobile-active');
  } else {
    navLinks.classList.remove('mobile-active');
  }
}

// Create mobile menu toggle button
function setupMobileMenu() {
  const navbar = document.querySelector('.navbar .container');
  
  // Check if toggle is already created
  if (document.querySelector('.mobile-toggle')) return;
  
  const toggle = document.createElement('button');
  toggle.classList.add('mobile-toggle');
  toggle.innerHTML = '☰';
  toggle.addEventListener('click', toggleMobileMenu);
  
  navbar.appendChild(toggle);
}

// Initialize mobile menu on page load and resize
function checkMobileView() {
  const navLinks = document.querySelector('.nav-links');
  
  if (window.innerWidth <= 768) {
    setupMobileMenu();
  } else {
    const toggle = document.querySelector('.mobile-toggle');
    if (toggle) toggle.remove();
    navLinks.classList.remove('mobile-active');
    mobileMenuOpen = false;
  }
}

window.addEventListener('resize', checkMobileView);
window.addEventListener('load', checkMobileView);

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', function() {
  document.body.classList.add('loaded');
  
  // Stagger animate hero content
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    const children = heroContent.children;
    Array.from(children).forEach((el, index) => {
      el.style.animationDelay = (index * 0.2) + 's';
      el.classList.add('slide-up');
    });
  }
});

// ===== LINK ACTIVE STATE =====
function setActiveLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

window.addEventListener('load', setActiveLink);

// ===== SCROLL TO TOP BUTTON =====
const scrollTopBtn = document.createElement('button');
scrollTopBtn.id = 'scrollTop';
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', function() {
  const scrollTopBtn = document.getElementById('scrollTop');
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

scrollTopBtn.addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

console.log('✨ Élite Suits JavaScript Enhanced');
