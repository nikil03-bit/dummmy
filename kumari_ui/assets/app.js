document.addEventListener('DOMContentLoaded', () => {
  const current = (location.pathname.split('/').pop() || 'dashboard.html').toLowerCase();
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.getAttribute('href').toLowerCase() === current) link.classList.add('active');
  });
});
