// ============ لودر ============
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 800);
});

// ============ تم دارک / لایت ============
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateIcon(next);
});

function updateIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

// ============ هدر اسکرول ============
const header = document.getElementById('header');
const scrollTop = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
    scrollTop.classList.add('show');
  } else {
    header.classList.remove('scrolled');
    scrollTop.classList.remove('show');
  }
  highlightNav();
});

scrollTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============ هایلایت نویگیشن ============
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}

// ============ منوی موبایل ============
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  nav.classList.toggle('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    nav.classList.remove('active');
  });
});

// ============ فیلتر نمونه کارها ============
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    portfolioItems.forEach(item => {
      if (filter === 'all' || item.dataset.cat === filter) {
        item.classList.remove('hide');
        item.style.animation = 'fadeIn 0.4s ease';
      } else {
        item.classList.add('hide');
      }
    });
  });
});

// ============ لایت‌باکس ============
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

portfolioItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('active');
  });
});

lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) lightbox.classList.remove('active');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') lightbox.classList.remove('active');
});

// ============ ارسال فرم (دمو) ============
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-check"></i> ارسال شد!';
  btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
  setTimeout(() => {
    btn.innerHTML = original;
    btn.style.background = '';
    contactForm.reset();
  }, 2500);
});

// ============ انیمیشن ظهور روی اسکرول ============
const revealEls = document.querySelectorAll(
  '.section-head, .portfolio-item, .service-card, .testi-card, .about-text, .about-visual, .info-card, .contact-form'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// استایل انیمیشن fadeIn
const style = document.createElement('style');
style.textContent = `@keyframes fadeIn { from { opacity: 0; transform: scale(0.95);} to { opacity: 1; transform: scale(1);} }`;
document.head.appendChild(style);

// ============ افکت موس روی کارت‌های خدمات ============
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', x + '%');
    card.style.setProperty('--mouse-y', y + '%');
  });
});

// ============================================
// ✨ افکت هاله نور دنبال‌کننده موس
// ============================================

(function initMouseGlow() {
  // اگه دستگاه لمسی بود، اجرا نکن
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const glow = document.getElementById('mouseGlow');
  const dot = document.getElementById('mouseDot');
  if (!glow || !dot) return;

  // موقعیت هدف (جایی که موس هست)
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  // موقعیت فعلی هاله (برای smooth follow)
  let glowX = mouseX;
  let glowY = mouseY;

  let isActive = false;

  // سرعت دنبال‌کردن هاله (هرچی کمتر، نرم‌تر و کندتر)
  const GLOW_EASE = 0.12;
  // سرعت دنبال‌کردن نقطه (سریع‌تر از هاله)
  const DOT_EASE = 0.35;

  // ابعاد برای محاسبه‌ی درست
  function getOffset(el) {
    return el.offsetWidth / 2;
  }

  // حرکت موس
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isActive) {
      isActive = true;
      glow.classList.add('active');
      dot.classList.add('active');
    }
  });

  // خروج موس از پنجره
  document.addEventListener('mouseleave', () => {
    glow.classList.remove('active');
    dot.classList.remove('active');
    isActive = false;
  });

  document.addEventListener('mouseenter', () => {
    if (isActive) return;
    glow.classList.add('active');
    dot.classList.add('active');
    isActive = true;
  });

  // کلیک
  document.addEventListener('mousedown', () => {
    dot.classList.add('click');
  });
  document.addEventListener('mouseup', () => {
    dot.classList.remove('click');
  });

  // هاور روی عناصر تعاملی
  const hoverables = 'a, button, .portfolio-item, .service-card, .filter-btn, input, textarea, select, .theme-toggle, .floating-card';
  document.querySelectorAll(hoverables).forEach(el => {
    el.addEventListener('mouseenter', () => {
      glow.classList.add('hover');
      dot.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      glow.classList.remove('hover');
      dot.classList.remove('hover');
    });
  });

  // انیمیشن اصلی با requestAnimationFrame
  function animate() {
    // نقطه‌ی کوچک - سریع
    const currentDotX = parseFloat(dot.dataset.x || mouseX);
    const currentDotY = parseFloat(dot.dataset.y || mouseY);
    const newDotX = currentDotX + (mouseX - currentDotX) * DOT_EASE;
    const newDotY = currentDotY + (mouseY - currentDotY) * DOT_EASE;
    dot.dataset.x = newDotX;
    dot.dataset.y = newDotY;
    dot.style.transform = `translate(${newDotX}px, ${newDotY}px) translate(-50%, -50%)`;

    // هاله - نرم و آروم
    glowX += (mouseX - glowX) * GLOW_EASE;
    glowY += (mouseY - glowY) * GLOW_EASE;
    glow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;

    requestAnimationFrame(animate);
  }

  animate();
})();