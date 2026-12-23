(() => {
  const nav = document.querySelector('#main-nav');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => ({ link, section: document.getElementById(link.hash.slice(1)) })).filter(item => item.section);
  if (!sections.length) return;
  let scheduled = false;
  function updateActiveSection() {
    scheduled = false;
    const headerHeight = document.querySelector('.topbar')?.getBoundingClientRect().height || 0;
    const line = headerHeight + Math.min(window.innerHeight * .25, 160);
    let active = sections[0];
    for (const item of sections) {
      if (item.section.getBoundingClientRect().top <= line) active = item;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) active = sections[sections.length - 1];
    links.forEach(link => {
      if (link === active.link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleUpdate() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateActiveSection); }
  }
  addEventListener('scroll', scheduleUpdate, { passive: true });
  addEventListener('resize', scheduleUpdate);
  addEventListener('load', scheduleUpdate);
  updateActiveSection();
})();
