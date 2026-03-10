const menuItems = [
  {
    name: 'Margherita Pizza',
    category: 'pizza',
    description: 'Classic tomato base, basil, mozzarella.',
    price: '$14.50',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=700&q=80'
  },
  {
    name: 'Truffle Mushroom Pizza',
    category: 'pizza',
    description: 'Creamy truffle sauce, wild mushrooms.',
    price: '$18.40',
    image: 'https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?auto=format&fit=crop&w=700&q=80'
  },
  {
    name: 'Alfredo Pasta',
    category: 'pasta',
    description: 'Rich parmesan cream with fresh herbs.',
    price: '$16.20',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=700&q=80'
  },
  {
    name: 'Seafood Linguine',
    category: 'pasta',
    description: 'Shrimp, mussels, and white wine sauce.',
    price: '$22.10',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=80'
  },
  {
    name: 'Chocolate Lava Cake',
    category: 'desserts',
    description: 'Warm center and vanilla bean ice cream.',
    price: '$9.20',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=700&q=80'
  },
  {
    name: 'Berry Panna Cotta',
    category: 'desserts',
    description: 'Silky cream dessert with fresh berries.',
    price: '$8.50',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80'
  },
  {
    name: 'Signature Mojito',
    category: 'drinks',
    description: 'Lime, mint, sparkling soda, and cane.',
    price: '$7.80',
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=700&q=80'
  },
  {
    name: 'Sunset Spritz',
    category: 'drinks',
    description: 'Citrus-forward aperitif with orange zest.',
    price: '$8.70',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=700&q=80'
  }
];

const galleryItems = [
  'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1625938144755-652e08e359b7?auto=format&fit=crop&w=700&q=80'
];

const testimonials = [
  {
    name: 'Emily Johnson',
    role: 'Food Critic',
    text: 'Impeccable service and unforgettable flavors. Every dish was beautifully composed and deeply satisfying.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Michael Brown',
    role: 'Entrepreneur',
    text: 'The atmosphere feels elevated yet warm. Perfect for business dinners and special celebrations.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Sophia Davis',
    role: 'Travel Blogger',
    text: 'A premium dining destination with exceptional detail from presentation to hospitality.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  }
];

const faqs = [
  {
    question: 'What are your opening hours?',
    answer: 'We are open Monday to Friday from 10:00 AM to 10:00 PM, and weekends from 9:00 AM to 11:00 PM.'
  },
  {
    question: 'Do you offer delivery services?',
    answer: 'Yes, selected menu items are available for local delivery through our partner platforms.'
  },
  {
    question: 'Are reservations required?',
    answer: 'Walk-ins are welcome, but reservations are recommended for evenings and weekends.'
  },
  {
    question: 'Do you have vegetarian options?',
    answer: 'Absolutely. Our menu includes a variety of vegetarian options in every category.'
  }
];

const menuGrid = document.getElementById('menu-grid');
const galleryGrid = document.getElementById('gallery-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const faqList = document.getElementById('faq-list');
const header = document.getElementById('site-header');
const backToTop = document.getElementById('back-to-top');
const yearElement = document.getElementById('year');
const toast = document.getElementById('toast');

let currentFilter = 'all';
let testimonialIndex = 0;
let toastTimeout;

function renderMenu() {
  const filtered = currentFilter === 'all' ? menuItems : menuItems.filter((item) => item.category === currentFilter);

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card reveal">
        <img src="${item.image}" alt="${item.name}" class="h-40 w-full object-cover" loading="lazy" />
        <div class="p-4">
          <div class="flex items-center justify-between gap-3">
            <h3 class="text-sm font-semibold">${item.name}</h3>
            <span class="text-sm font-bold text-accent-600">${item.price}</span>
          </div>
          <p class="mt-2 text-xs text-neutral-600 dark:text-neutral-300">${item.description}</p>
        </div>
      </article>
    `
    )
    .join('');

  initializeReveals();
}

function renderGallery() {
  galleryGrid.innerHTML = galleryItems
    .map(
      (src, index) => `
      <button class="gallery-item reveal ${index < 2 ? 'col-span-2 sm:col-span-1' : ''}" data-src="${src}" aria-label="Open gallery image ${index + 1}">
        <img src="${src}" alt="Signature dish ${index + 1}" loading="lazy" />
      </button>
    `
    )
    .join('');

  initializeReveals();
}

function renderTestimonials() {
  const track = document.getElementById('testimonial-track');
  const items = [];

  for (let i = 0; i < 3; i += 1) {
    const data = testimonials[(testimonialIndex + i) % testimonials.length];
    items.push(`
      <article class="testimonial-card reveal">
        <div class="flex items-center gap-3">
          <img src="${data.avatar}" alt="${data.name}" class="h-12 w-12 rounded-full object-cover" loading="lazy" />
          <div>
            <h3 class="text-sm font-semibold">${data.name}</h3>
            <p class="text-xs text-neutral-500 dark:text-neutral-400">${data.role}</p>
          </div>
        </div>
        <p class="mt-4 text-sm text-neutral-600 dark:text-neutral-300">${data.text}</p>
        <p class="mt-3 text-amber-500" aria-label="5 star rating">★★★★★</p>
      </article>
    `);
  }

  track.innerHTML = items.join('');
  initializeReveals();
}

function renderFaq() {
  faqList.innerHTML = faqs
    .map(
      (faq, index) => `
      <article class="faq-item reveal">
        <h3>
          <button class="faq-question" aria-expanded="false" aria-controls="faq-answer-${index}" id="faq-question-${index}">
            ${faq.question}
            <span>+</span>
          </button>
        </h3>
        <div id="faq-answer-${index}" class="faq-answer" role="region" aria-labelledby="faq-question-${index}">
          <div class="faq-answer-content">${faq.answer}</div>
        </div>
      </article>
    `
    )
    .join('');

  initializeReveals();

  document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      const answer = button.parentElement.nextElementSibling;
      const sign = button.querySelector('span');

      document.querySelectorAll('.faq-question').forEach((btn) => {
        btn.setAttribute('aria-expanded', 'false');
        btn.querySelector('span').textContent = '+';
      });
      document.querySelectorAll('.faq-answer').forEach((el) => {
        el.style.maxHeight = '0';
      });

      if (!expanded) {
        button.setAttribute('aria-expanded', 'true');
        sign.textContent = '−';
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });
}

function setTheme(mode) {
  if (mode === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  localStorage.setItem('theme', mode);
}

function toggleTheme() {
  const isDark = document.documentElement.classList.contains('dark');
  setTheme(isDark ? 'light' : 'dark');
}

function showToast(message) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('block');

  toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('block');
  }, 2600);
}

function initializeReveals() {
  const revealElements = document.querySelectorAll('.reveal:not(.show)');
  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('show'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function setupLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const closeLightbox = document.getElementById('close-lightbox');

  galleryGrid.addEventListener('click', (event) => {
    const item = event.target.closest('.gallery-item');
    if (!item) return;

    lightboxImage.src = item.dataset.src;
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
  });

  function close() {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    lightboxImage.src = '';
    document.body.style.overflow = '';
  }

  closeLightbox.addEventListener('click', close);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !lightbox.classList.contains('hidden')) close();
  });
}

function setupReservationForm() {
  const form = document.getElementById('reservation-form');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = form.querySelectorAll('.form-input');
    let isValid = true;

    fields.forEach((field) => {
      field.classList.remove('invalid');
      if (!field.checkValidity()) {
        isValid = false;
        field.classList.add('invalid');
      }
    });

    if (!isValid) {
      showToast('Please complete all required fields correctly.');
      return;
    }

    showToast('Reservation request sent successfully. We will contact you shortly.');
    form.reset();
  });
}

function setupHeader() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function closeMenu() {
    mobileMenu.classList.add('hidden');
    mobileToggle.setAttribute('aria-expanded', 'false');
  }

  mobileToggle.addEventListener('click', () => {
    const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', String(!expanded));
    mobileMenu.classList.toggle('hidden');
  });

  mobileLinks.forEach((link) => link.addEventListener('click', closeMenu));

  window.addEventListener('scroll', () => {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
      backToTop.classList.remove('hidden');
    } else {
      header.classList.remove('scrolled');
      backToTop.classList.add('hidden');
    }
  });
}

function setupFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      currentFilter = button.dataset.filter;
      renderMenu();
    });
  });
}

function setupTestimonials() {
  document.getElementById('prev-testimonial').addEventListener('click', () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonials();
  });

  document.getElementById('next-testimonial').addEventListener('click', () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    renderTestimonials();
  });

  setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    renderTestimonials();
  }, 5500);
}

function setupThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme) {
    setTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTheme('dark');
  }

  themeToggle.addEventListener('click', toggleTheme);
  mobileThemeToggle.addEventListener('click', toggleTheme);
}

function init() {
  renderMenu();
  renderGallery();
  renderTestimonials();
  renderFaq();

  setupLightbox();
  setupReservationForm();
  setupHeader();
  setupFilters();
  setupTestimonials();
  setupThemeToggle();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  yearElement.textContent = new Date().getFullYear();
  initializeReveals();
}

init();
