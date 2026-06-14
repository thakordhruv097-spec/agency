// ============================
// MENU DATA
// ============================
const menuData = {
  signatures: [
    { name: 'Sushi Boat Platter', price: '₹1,200', desc: 'A curated selection of nigiri, maki & sashimi served on a traditional wooden boat.', tags: ['popular', 'Japanese'] },
    { name: 'Tandoori Sarson Broccoli', price: '₹480', desc: 'Smoky char-grilled broccoli with mustard marinade, served with mint chutney.', tags: ['popular', 'veg'] },
    { name: 'Edamame & Cream Cheese Dim Sums', price: '₹420', desc: 'Steamed parcels of edamame and cream cheese in translucent wrappers.', tags: ['veg', 'Asian'] },
    { name: 'Frozen Berry Daiquiri', price: '₹350', desc: 'Blended frozen berries with a touch of citrus — our signature mocktail.', tags: ['popular', 'drink'] },
  ],
  starters: [
    { name: 'Paneer Tikka', price: '₹380', desc: 'Charcoal-smoked cottage cheese marinated in aromatic spices, served sizzling.', tags: ['popular', 'spicy'] },
    { name: 'Crispy Corn Tacos', price: '₹320', desc: 'Mini corn tortillas topped with spiced corn, salsa & drizzled chipotle.', tags: ['veg', 'Mexican'] },
    { name: 'Thai Veg Spring Rolls', price: '₹300', desc: 'Crispy rolls stuffed with Thai-spiced vegetables, sweet chili dipping sauce.', tags: ['veg', 'Asian'] },
    { name: 'Chicken Satay Skewers', price: '₹450', desc: 'Grilled chicken skewers glazed in peanut sauce with pickled cucumber.', tags: ['popular', 'non-veg'] },
  ],
  mains: [
    { name: 'Baked Lasagna', price: '₹520', desc: 'Layers of pasta, rich béchamel & bolognese, baked golden with mozzarella.', tags: ['Italian'] },
    { name: 'Butter Chicken Bento', price: '₹580', desc: 'Signature butter chicken with naan, rice, raita & salad in a bento box.', tags: ['popular', 'spicy'] },
    { name: 'Truffle Mushroom Risotto', price: '₹620', desc: 'Arborio rice slow-cooked with wild mushrooms and finished with truffle oil.', tags: ['veg', 'Italian'] },
    { name: 'Thai Green Curry', price: '₹480', desc: 'Fragrant coconut curry with vegetables, basil & jasmine rice.', tags: ['spicy', 'Asian'] },
  ],
  desserts: [
    { name: 'Gulab Jamun Cheesecake', price: '₹380', desc: 'A fusion of classic NY cheesecake with cardamom-infused gulab jamun.', tags: ['popular', 'fusion'] },
    { name: 'Matcha Tiramisu', price: '₹400', desc: 'Japanese-Italian fusion — layers of matcha cream and espresso-soaked biscuit.', tags: ['fusion'] },
    { name: 'Afternoon Tea Set', price: '₹650', desc: 'Assorted sandwiches, scones, pastries & premium tea selection for two.', tags: ['popular'] },
    { name: 'Mango Mastani', price: '₹280', desc: 'Thick Alphonso mango milkshake topped with ice cream & dry fruits.', tags: ['drink'] },
  ],
};

// ============================
// DOM ELEMENTS
// ============================
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('nav-hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const menuGrid = document.getElementById('menu-grid');
const menuTabs = document.querySelectorAll('.menu-tab');
const reservationForm = document.getElementById('reservation-form');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const floatingCta = document.getElementById('floating-cta');

// ============================
// LOADER
// ============================
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 2000);
});

// ============================
// NAVBAR SCROLL
// ============================
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Navbar background
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Floating CTA
  if (scrollY > 600) {
    floatingCta.classList.add('visible');
  } else {
    floatingCta.classList.remove('visible');
  }

  // Active nav link
  updateActiveNav();

  lastScroll = scrollY;
});

function updateActiveNav() {
  const sections = document.querySelectorAll('.section, .hero');
  const navLinks = document.querySelectorAll('.nav-link');

  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === current) {
      link.classList.add('active');
    }
  });
}

// ============================
// MOBILE MENU
// ============================
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ============================
// MENU RENDERING
// ============================
function renderMenu(category) {
  const items = menuData[category];
  menuGrid.innerHTML = '';

  items.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'menu-card reveal';
    card.style.transitionDelay = `${index * 100}ms`;

    const tagsHTML = item.tags.map(tag => {
      let cls = '';
      if (tag === 'spicy') cls = ' spicy';
      if (tag === 'popular') cls = ' popular';
      return `<span class="menu-card-tag${cls}">${tag}</span>`;
    }).join('');

    card.innerHTML = `
      <div class="menu-card-top">
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-price">${item.price}</div>
      </div>
      <div class="menu-card-desc">${item.desc}</div>
      <div class="menu-card-tags">${tagsHTML}</div>
    `;

    menuGrid.appendChild(card);

    // Trigger reveal animation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        card.classList.add('visible');
      });
    });
  });
}

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    menuTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.category);
  });
});

// Initial render
renderMenu('signatures');

// ============================
// RESERVATION FORM
// ============================
reservationForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Collect form data
  const name = document.getElementById('res-name').value.trim();
  const date = document.getElementById('res-date').value;
  const time = document.getElementById('res-time').value;
  const guests = document.getElementById('res-guests').value;
  const phone = document.getElementById('res-phone').value.trim();
  const occasion = document.getElementById('res-occasion').value || 'None';

  // Format date nicely
  const dateObj = new Date(date + 'T00:00:00');
  const formattedDate = dateObj.toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  // Update modal with booking summary
  const modal = document.getElementById('modal-confirmation');
  modal.innerHTML = `
    <div class="modal-icon">✓</div>
    <h3>Reservation Confirmed!</h3>
    <div class="booking-summary">
      <div class="booking-row"><span>Name</span><strong>${name}</strong></div>
      <div class="booking-row"><span>Date</span><strong>${formattedDate}</strong></div>
      <div class="booking-row"><span>Time</span><strong>${time}</strong></div>
      <div class="booking-row"><span>Guests</span><strong>${guests}</strong></div>
      <div class="booking-row"><span>Phone</span><strong>${phone}</strong></div>
      ${occasion !== 'None' ? `<div class="booking-row"><span>Occasion</span><strong>${occasion} 🎉</strong></div>` : ''}
    </div>
    <p class="modal-note">We'll send a WhatsApp confirmation to your number shortly.</p>
    <div class="modal-buttons">
      <a href="https://wa.me/918160368400?text=${encodeURIComponent(
        `🍽️ *New Reservation — Kuhoo*\n\n` +
        `👤 Name: ${name}\n` +
        `📅 Date: ${formattedDate}\n` +
        `🕐 Time: ${time}\n` +
        `👥 Guests: ${guests}\n` +
        `📱 Phone: ${phone}\n` +
        `${occasion !== 'None' ? `🎉 Occasion: ${occasion}\n` : ''}` +
        `\nPlease confirm my reservation. Thank you!`
      )}" target="_blank" rel="noopener" class="btn-primary btn-whatsapp" id="btn-whatsapp">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <span>Confirm on WhatsApp</span>
      </a>
      <button class="btn-secondary" id="modal-close-btn">Done</button>
    </div>
  `;

  modalOverlay.classList.add('open');

  // Attach close handler to new button
  document.getElementById('modal-close-btn').addEventListener('click', () => {
    modalOverlay.classList.remove('open');
    reservationForm.reset();
    setMinDate();
  });
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove('open');
  }
});

// ============================
// SCROLL REVEALS
// ============================
function initRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });

  // Elements to reveal
  const revealTargets = [
    '#about-images', '#about-content', '#about-stat',
    '#menu-header', '#menu-tabs', '#menu-cta',
    '#gallery-header',
    '#reviews-header', '#review-rating-card',
    '#review-1', '#review-2', '#review-3',
    '#contact-info', '#contact-form-wrapper',
  ];

  revealTargets.forEach(selector => {
    const el = document.querySelector(selector);
    if (el) {
      el.classList.add('reveal');
      observer.observe(el);
    }
  });

  // Gallery items
  document.querySelectorAll('.gallery-item').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Info items
  document.querySelectorAll('.info-item').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Highlight items
  document.querySelectorAll('.highlight-item').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// ============================
// SMOOTH SCROLL FOR RESERVE BUTTONS
// ============================
document.querySelectorAll('[id^="btn-reserve"]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    // Close mobile menu if open
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

document.getElementById('btn-order').addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// ============================
// SET MIN DATE FOR RESERVATION
// ============================
function setMinDate() {
  const dateInput = document.getElementById('res-date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
  dateInput.value = today;
}

// ============================
// INIT
// ============================
document.addEventListener('DOMContentLoaded', () => {
  initRevealObserver();
  setMinDate();
});
