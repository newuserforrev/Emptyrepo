(() => {
  const header = document.querySelector('.site-header');
  const revealSections = document.querySelectorAll('[data-reveal]');

  const updateHeader = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if ('IntersectionObserver' in window && revealSections.length) {
    document.documentElement.classList.add('js');

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    revealSections.forEach((section) => observer.observe(section));
  }
})();
