(() => {
  const section = document.querySelector('#parcours');
  const timeline = section?.querySelector('.timeline');
  if (!timeline) return;
  const details = [...timeline.querySelectorAll('details')];
  const descriptions = details.map(detail => detail.querySelector('.experience-extra p').textContent.trim().replace(/\s+/g, ' '));
  const butterflyFrames = Array.from({ length: 24 }, (_, i) => `img/vlinder-frames/t${String(i).padStart(2, '0')}.png`);
  const butterflyReady = Promise.all(butterflyFrames.map(async src => {
    const image = new Image();
    image.src = src;
    await image.decode().catch(() => {});
    return image;
  }));
  const flightRequests = new WeakMap();
  let flightId = 0;
  const panelObserver = new ResizeObserver(entries => {
    entries.forEach(entry => {
      entry.target.closest('.timeline-item').style.setProperty('--experience-panel-height', `${Math.ceil(entry.contentRect.height + parseFloat(getComputedStyle(entry.target).paddingTop) + parseFloat(getComputedStyle(entry.target).paddingBottom))}px`);
    });
  });
  details.forEach(detail => panelObserver.observe(detail.querySelector('.experience-extra')));
  const dialog = document.createElement('dialog');
  dialog.className = 'experience-dialog';
  dialog.setAttribute('aria-labelledby', 'experience-dialog-title');
  dialog.innerHTML = '<button type="button" class="experience-dialog-close" aria-label="Sluit uitleg">×</button><h3 id="experience-dialog-title"></h3><p></p>';
  document.body.append(dialog);
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { details.forEach(detail => { detail.open = false; }); });
  section.querySelectorAll('[data-parcours]').forEach(button => button.addEventListener('click', () => { if (dialog.open) dialog.close(); }));
  async function drawFlight(detail) {
    const item = detail.closest('.timeline-item');
    const request = (flightRequests.get(detail) || 0) + 1;
    flightRequests.set(detail, request);
    item.querySelector('.butterfly-flight')?.remove();
    if (!detail.open || !matchMedia('(width >= 64rem)').matches) return;
    const images = await butterflyReady;
    if (flightRequests.get(detail) !== request || !detail.open || !matchMedia('(width >= 64rem)').matches) return;
    const box = item.getBoundingClientRect();
    const headingRange = document.createRange();
    headingRange.selectNodeContents(item.querySelector('h3'));
    const heading = headingRange.getBoundingClientRect();
    const panel = detail.querySelector('.experience-extra').getBoundingClientRect();
    const x1 = Math.min(heading.right + 8, panel.left - 32) - box.left;
    const y1 = heading.top + heading.height / 2 - box.top;
    const x2 = panel.left + 40 - box.left;
    const y2 = panel.top - box.top - 20;
    // A gentle rise and dip gives the butterfly room to flutter before it lands.
    const distance = Math.max(x2 - x1, 0);
    const lift = Math.min(72, Math.max(32, distance * .18));
    const midX = x1 + distance * .55;
    const midY = y1 + (y2 - y1) * .45 - lift;
    const path = `M ${x1} ${y1} C ${x1 + distance * .18} ${y1 - lift}, ${midX - distance * .14} ${midY - 12}, ${midX} ${midY} S ${x2 - distance * .12} ${y2 - 22}, ${x2} ${y2}`;
    const flight = document.createElement('div');
    flight.className = 'butterfly-flight';
    const duration = matchMedia('(width >= 96rem)').matches ? 4600 : 3600;
    flight.style.setProperty('--flight-duration', `${duration}ms`);
    flight.setAttribute('aria-hidden', 'true');
    const maskId = `butterfly-trail-mask-${++flightId}`;
    flight.innerHTML = `<svg width="100%" height="100%"><defs><mask id="${maskId}" maskUnits="userSpaceOnUse" x="-100%" y="-100%" width="300%" height="300%"><path class="butterfly-trail-mask" d="${path}" pathLength="100" /></mask></defs><path class="butterfly-trail" d="${path}" mask="url(#${maskId})" /></svg><span><canvas width="144" height="96"></canvas></span>`;
    flight.querySelector('span').style.offsetPath = `path('${path}')`;
    item.append(flight);
    const canvas = flight.querySelector('canvas');
    const context = canvas.getContext('2d');
    const draw = index => { context.clearRect(0, 0, canvas.width, canvas.height); context.drawImage(images[index], 0, 0, canvas.width, canvas.height); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(images.length - 1); return; }
    let start;
    let previous = -1;
    function animate(time) {
      if (!flight.isConnected) return;
      if (start === undefined) start = time;
      const progress = Math.min((time - start) / duration, 1);
      const phase = 5 * (1 - Math.pow(1 - progress, 1.7));
      const cycle = Math.min(Math.floor(phase), 4);
      const position = progress === 1 ? 1 : phase - cycle;
      const index = Math.round((cycle % 2 === 0 ? position : 1 - position) * (images.length - 1));
      if (index !== previous) { draw(index); previous = index; }
      if (progress < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }
  function showMobileDetail(detail, index) {
    dialog.querySelector('h3').textContent = detail.closest('.timeline-item').querySelector('h3').textContent;
    dialog.querySelector('p').textContent = descriptions[index];
    if (!dialog.open) dialog.showModal();
  }
  details.forEach((detail, index) => detail.addEventListener('toggle', () => {
    drawFlight(detail);
    if (detail.open && matchMedia('(width < 64rem)').matches) showMobileDetail(detail, index);
  }));
  window.addEventListener('resize', () => details.forEach(drawFlight));
  matchMedia('(width >= 64rem)').addEventListener('change', event => {
    if (event.matches) {
      if (dialog.open) dialog.close();
    } else {
      const index = details.findIndex(detail => detail.open);
      if (index >= 0) showMobileDetail(details[index], index);
    }
  });
})();
