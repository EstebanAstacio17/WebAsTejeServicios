// Filtrado accesible de categorías para el portal de artículos técnicos

(function () {
  'use strict';

  const buttons = Array.from(document.querySelectorAll('[data-blog-filter]'));
  if (buttons.length === 0) return;

  const featured = document.getElementById('blog-featured');
  const cards = Array.from(document.querySelectorAll('.blog-card'));
  const emptyState = document.getElementById('blog-empty');

  function applyFilter(category) {
    buttons.forEach(function (btn) {
      const isActive = btn.getAttribute('data-blog-filter') === category;
      btn.setAttribute('aria-pressed', String(isActive));
      btn.classList.toggle('bg-brand-navy', isActive);
      btn.classList.toggle('text-white', isActive);
      btn.classList.toggle('border-brand-navy', isActive);
      btn.classList.toggle('bg-white', !isActive);
      btn.classList.toggle('text-slate-700', !isActive);
      btn.classList.toggle('border-slate-200', !isActive);
    });

    let visibleCount = 0;

    if (featured) {
      const featuredCat = featured.getAttribute('data-category');
      const showFeatured = category === 'all' || featuredCat === category;
      featured.classList.toggle('hidden', !showFeatured);
      if (showFeatured) visibleCount += 1;
    }

    cards.forEach(function (card) {
      const cardCat = card.getAttribute('data-category');
      const show = category === 'all' || cardCat === category;
      card.classList.toggle('hidden', !show);
      if (show) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.classList.toggle('hidden', visibleCount > 0);
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const cat = btn.getAttribute('data-blog-filter') || 'all';
      applyFilter(cat);
    });
  });
})();
