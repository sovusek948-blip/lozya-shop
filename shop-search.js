(() => {
  const input = document.getElementById('catalogSearch');
  const box = document.getElementById('catalogItems');
  const status = document.getElementById('searchStatus');
  const normalize = s => s.toLocaleLowerCase('uk-UA').trim();
  function filter() {
    const query = normalize(input.value);
    const cards = Array.from(box.querySelectorAll('article'));
    let matches = 0;
    cards.forEach(card => {
      const visible = !query || normalize(card.textContent).includes(query);
      card.hidden = !visible;
      if (visible) matches++;
    });
    status.textContent = query ? (matches ? 'Знайдено товарів: ' + matches : 'Товарів за цим запитом не знайдено.') : '';
  }
  const toggle = document.getElementById('searchToggle');
  const panel = document.getElementById('searchPanel');
  function closeSearch() { panel.hidden = true; toggle.setAttribute('aria-expanded','false'); }
  toggle.addEventListener('click', () => {
    if (!panel.hidden) { closeSearch(); return; }
    document.getElementById('cartClose').click();
    panel.hidden = false;
    toggle.setAttribute('aria-expanded','true');
    input.focus();
  });
  document.addEventListener('click', e => { if (!panel.contains(e.target) && !toggle.contains(e.target)) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });
  document.getElementById('headerSearchForm').addEventListener('submit', e => {
    e.preventDefault(); closeSearch(); document.getElementById('catalog').scrollIntoView({behavior:'smooth'});
  });
  input.addEventListener('input', filter);
  window.addEventListener('lozya-catalog-loaded', filter);
})();
