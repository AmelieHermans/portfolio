(() => {
  const section = document.querySelector('#skills');
  const flowers = section.querySelector('.skills-flowers');
  const dialog = document.querySelector('.flower-dialog');
  const templates = [...flowers.querySelectorAll('[data-flower-template]')];
  const items = flowers.querySelector('.flowers-items');
  const detail = flowers.querySelector('.flowers-detail');
  const dialogFlowers = ['../img/bloemen/bloem-klaproos.png', '../img/bloemen/bloem-madelief.png', '../img/bloemen/bloem-lavendel.png'];
  const mobile = matchMedia('(width < 48rem)');
  let previousFlower = -1;

  function showDetail(target, item) {
    const title = document.createElement('strong');
    const text = document.createElement('p');
    title.textContent = item.dataset.flowerItem;
    text.textContent = item.dataset.description;
    target.replaceChildren(title, text);
  }

  dialog.querySelector('.flower-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  mobile.addEventListener('change', event => { if (!event.matches && dialog.open) dialog.close(); });

  function sizeCornerView() {
    const layout = flowers.querySelector('.flowers-layout');
    layout.style.minHeight = '';
    detail.style.minHeight = '';
    if (mobile.matches) return;
    const currentLayoutHeight = layout.getBoundingClientRect().height;
    const probe = flowers.cloneNode(true);
    probe.setAttribute('aria-hidden', 'true');
    probe.inert = true;
    Object.assign(probe.style, { position: 'fixed', visibility: 'hidden', pointerEvents: 'none', left: '-10000px', top: '0', width: `${flowers.getBoundingClientRect().width}px` });
    const probeLayout = probe.querySelector('.flowers-layout');
    const probeDetail = probe.querySelector('.flowers-detail');
    const probeItems = probe.querySelector('.flowers-items');
    probeLayout.style.minHeight = '0';
    probeDetail.style.minHeight = '0';
    section.append(probe);
    let maxItems = 0;
    let maxDetail = 0;
    templates.forEach(template => {
      probeItems.replaceChildren(template.content.cloneNode(true));
      maxItems = Math.max(maxItems, probeItems.getBoundingClientRect().height);
      template.content.querySelectorAll('[data-flower-item]').forEach(item => {
        showDetail(probeDetail, item);
        maxDetail = Math.max(maxDetail, probeDetail.getBoundingClientRect().height);
      });
    });
    probe.remove();
    const detailOffset = parseFloat(getComputedStyle(detail).marginTop) || 0;
    const detailHeight = Math.max(maxDetail, maxItems - detailOffset);
    detail.style.minHeight = `${Math.ceil(detailHeight)}px`;
    layout.style.minHeight = `${Math.ceil(Math.max(currentLayoutHeight, maxItems, detailHeight + detailOffset))}px`;
  }

  function showCategory(index) {
    const template = templates[index];
    flowers.querySelectorAll('[data-flower-category]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.flowerCategory) === index)));
    items.setAttribute('aria-label', template.dataset.name);
    items.replaceChildren(template.content.cloneNode(true));
    detail.textContent = 'Kies een vaardigheid om meer te lezen.';
  }

  flowers.querySelectorAll('[data-flower-category]').forEach(button => button.addEventListener('click', () => showCategory(Number(button.dataset.flowerCategory))));
  items.addEventListener('click', event => {
    const item = event.target.closest('[data-flower-item]');
    if (!item || !items.contains(item)) return;
    items.querySelectorAll('[data-flower-item]').forEach(other => other.setAttribute('aria-pressed', String(other === item)));
    showDetail(detail, item);
    if (mobile.matches) {
      let flower = Math.floor(Math.random() * (dialogFlowers.length - (previousFlower < 0 ? 0 : 1)));
      if (previousFlower >= 0 && flower >= previousFlower) flower++;
      previousFlower = flower;
      dialog.style.setProperty('--dialog-flower', `url("${dialogFlowers[flower]}")`);
      dialog.querySelector('h3').textContent = item.dataset.flowerItem;
      dialog.querySelector('p').textContent = item.dataset.description;
      dialog.showModal();
    }
  });

  showCategory(0);
  sizeCornerView();
  window.addEventListener('resize', sizeCornerView);
  document.fonts?.ready.then(sizeCornerView);
})();
