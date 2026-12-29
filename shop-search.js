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
  input.addEventListener('input', filter);
  window.addEventListener('lozya-catalog-loaded', filter);
})();
