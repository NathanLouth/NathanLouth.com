document.addEventListener('DOMContentLoaded', () => {
  const links = [...document.querySelectorAll('.nav-links a')];

  // Gentle fade-in as content scrolls into view
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('show');
      io.unobserve(e.target);
    }), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    // Highlight the current section in the nav
    const spy = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('header, main section').forEach(s => spy.observe(s));
  }

  // Years since the first role began (June 2019)
  document.getElementById('years').textContent = Math.floor((Date.now() - new Date(2019, 5, 1)) / 31557600000);

  document.getElementById('year').textContent = new Date().getFullYear();
});
