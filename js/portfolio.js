/* ============================================
   NEXUS AGENCY — PORTFOLIO JS
   Filter + render portfolio items
   ============================================ */

const portfolioItems = [
  {
    title:    'Restaurant Website',
    tag:      'Web Design',
    cat:      'web',
    desc:     'Full-featured restaurant website with reservation system, gallery, and menu management.',
    badge:    'Featured',
    img:      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
    demo:     '#',
  },
  {
    title:    'SaaS Dashboard',
    tag:      'UI/UX Design',
    cat:      'ui',
    desc:     'Analytics dashboard for a B2B SaaS product with real-time charts and user management.',
    badge:    '',
    img:      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    demo:     '#',
  },
  {
    title:    'E-Commerce Store',
    tag:      'WordPress',
    cat:      'wordpress',
    desc:     'WooCommerce-powered online store with custom theme, SEO optimization, and payment integration.',
    badge:    '',
    img:      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    demo:     '#',
  },
  {
    title:    'Real Estate Landing',
    tag:      'Web Design',
    cat:      'web',
    desc:     'High-converting landing page for a real estate agency with lead capture and property listings.',
    badge:    'New',
    img:      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
    demo:     '#',
  },
  {
    title:    'Doctor Portfolio',
    tag:      'WordPress',
    cat:      'wordpress',
    desc:     'Professional medical portfolio site with appointment booking and patient testimonials.',
    badge:    '',
    img:      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80',
    demo:     '#',
  },
  {
    title:    'Fitness App UI',
    tag:      'UI/UX Design',
    cat:      'ui',
    desc:     'Mobile app UI design for a fitness tracking application with workout plans and progress tracking.',
    badge:    '',
    img:      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80',
    demo:     '#',
  },
];

let activeFilter = 'all';

function renderPortfolio(filter) {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;

  const items = filter === 'all'
    ? portfolioItems
    : portfolioItems.filter(p => p.cat === filter);

  grid.style.opacity = '0';
  setTimeout(() => {
    grid.innerHTML = items.map(item => `
      <div class="portfolio-card reveal">
        <div class="portfolio-img">
          <img class="portfolio-img-bg" src="${item.img}" alt="${item.title}" loading="lazy" />
          ${item.badge ? `<div class="portfolio-badge">${item.badge}</div>` : ''}
          <div class="portfolio-overlay">
            <a href="${item.demo}" class="pov-btn pov-primary" target="_blank">Live Demo</a>
            <button class="pov-btn pov-ghost">Details</button>
          </div>
        </div>
        <div class="portfolio-body">
          <div class="portfolio-tag">${item.tag}</div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
      </div>
    `).join('');

    grid.style.opacity = '1';

    // Re-trigger reveal
    requestAnimationFrame(() => {
      grid.querySelectorAll('.reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 80);
      });
    });
  }, 200);
}

document.addEventListener('DOMContentLoaded', () => {
  renderPortfolio('all');

  document.querySelectorAll('.pf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPortfolio(btn.dataset.filter);
    });
  });
});
