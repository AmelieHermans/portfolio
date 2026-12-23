/* Herbruikbare componenten voor de statische portfolio. */
const PortfolioComponents = (() => {
  function categoryButton({ label, index, selected = false }) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ds-category-button';
    button.dataset.flowerCategory = String(index);
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = label;
    return button;
  }

  function skillButton({ name, index, logo = '' }) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'flower-skill ds-skill-button';
    button.dataset.flowerItem = name;
    button.setAttribute('aria-pressed', 'false');
    button.style.setProperty('--flower-delay', `${index * 35}ms`);
    if (logo) button.insertAdjacentHTML('beforeend', logo);
    const label = document.createElement('span');
    label.textContent = name;
    button.append(label);
    return button;
  }

  return { categoryButton, skillButton };
})();
