/* ==========================================================================
   INTERACTIVE LOGIC: STRAY SHEEP LANDING PAGE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initMobileMenu();
  initScrollEffects();
  initDiagonalReveal();
  initLightbox();
});

/* ==========================================================================
   1. BILINGUAL LANGUAGE SWITCHER SYSTEM
   ========================================================================== */
function initLanguage() {
  // Check if user has a saved preference, otherwise default to Portuguese 'pt'
  const savedLang = localStorage.getItem('stray-sheep-lang') || 'pt';
  setLanguage(savedLang);
}

// Globally accessible language setter
window.setLanguage = function(lang) {
  const body = document.body;
  const html = document.documentElement;
  
  if (lang === 'en') {
    body.className = 'lang-en';
    html.setAttribute('lang', 'en');
    localStorage.setItem('stray-sheep-lang', 'en');
    
    // Sync UI toggle buttons
    document.getElementById('btn-en').classList.add('active');
    document.getElementById('btn-pt').classList.remove('active');
    
    // Dynamically update document title for SEO/tab display
    document.title = 'Stray Sheep Body Piercing';
  } else {
    body.className = 'lang-pt';
    html.setAttribute('lang', 'pt');
    localStorage.setItem('stray-sheep-lang', 'pt');
    
    // Sync UI toggle buttons
    document.getElementById('btn-pt').classList.add('active');
    document.getElementById('btn-en').classList.remove('active');
    
    // Dynamically update document title for SEO/tab display
    document.title = 'Stray Sheep Body Piercing';
  }
};

/* ==========================================================================
   2. MOBILE NAV TOGGLE & MENU OVERLAY
   ========================================================================== */
function initMobileMenu() {
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (!mobileNavToggle || !navMenu) return;
  
  // Toggle on click
  mobileNavToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileNavToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });
  
  // Close menu when clicking on any menu link
  const navLinks = navMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNavToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && e.target !== mobileNavToggle) {
      mobileNavToggle.classList.remove('open');
      navMenu.classList.remove('open');
    }
  });
}

/* ==========================================================================
   3. LIGHTBOX MODAL ZOOM CONTROLS
   ========================================================================== */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  // Close lightbox when clicking the background overlay itself
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Close lightbox when hitting Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });
}

window.openLightbox = function(src, caption) {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  
  if (!lightbox || !img || !cap) return;
  
  img.src = src.startsWith('/') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src;
  cap.textContent = caption;
  lightbox.style.display = 'flex';
  document.body.style.overflow = 'hidden'; // Lock background scrolling
};

window.closeLightbox = function() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.style.display = 'none';
    document.body.style.overflow = ''; // Restore background scrolling
  }
};

/* ==========================================================================
   4. SCROLL EFFECT: INTERSECTION OBSERVER FOR REVEALS
   ========================================================================== */
function initScrollEffects() {
  const cards = document.querySelectorAll('.safety-card, .polaroid-card, .about-image-container, .pricing-card');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    cards.forEach(card => {
      observer.observe(card);
    });
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    cards.forEach(card => {
      card.classList.add('visible');
    });
  }
}

/* ==========================================================================
   5. DIAGONAL PARALLAX SLIDERS REVEAL EFFECT
   ========================================================================== */
function initDiagonalReveal() {
  const systems = document.querySelectorAll('.diagonal-bg-system');
  if (systems.length === 0) return;

  function handleScroll() {
    const viewHeight = window.innerHeight;
    
    systems.forEach((system, index) => {
      const rect = system.getBoundingClientRect();
      
      // Check if system is visible in viewport
      if (rect.top < viewHeight && rect.bottom > 0) {
        // Calculate scroll fraction: 0 (bottom enters viewport) to 1 (top leaves viewport)
        const scrolledFraction = (viewHeight - rect.top) / (viewHeight + rect.height);
        
        // Use different thresholds for Hero (above-the-fold), bottom-most, and regular sections
        const isHero = system.closest('#hero') !== null;
        const isLast = index === systems.length - 1;
        
        let startThreshold = 0.25;
        let endThreshold = 0.65;
        
        if (isHero) {
          startThreshold = 0.5;
          endThreshold = 0.8;
        } else if (isLast) {
          // Since the last section cannot scroll past the bottom of the screen,
          // we complete the split reveal when it reaches its maximum possible scroll fraction.
          const maxPossibleFraction = rect.height / (viewHeight + rect.height);
          startThreshold = 0.12; // Start earlier so it has room to split smoothly
          endThreshold = maxPossibleFraction;
        }
        
        let progress = 0;
        if (scrolledFraction > startThreshold) {
          progress = (scrolledFraction - startThreshold) / (endThreshold - startThreshold);
          progress = Math.min(Math.max(progress, 0), 1);
        }
        
        const leftFg = system.querySelector('.split-left .img-fg');
        const rightFg = system.querySelector('.split-right .img-fg');
        
        if (leftFg && rightFg) {
          leftFg.style.transform = `translateY(${progress * 100}%)`;
          rightFg.style.transform = `translateY(${-progress * 100}%)`;
        }
      }
    });
  }

  // Bind scroll event with requestAnimationFrame
  window.addEventListener('scroll', () => {
    window.requestAnimationFrame(handleScroll);
  });
  
  // Execute once initially
  handleScroll();
}
