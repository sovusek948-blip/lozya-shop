(() => {
  const key = 'lozya-cart-v1';
  const profileKey = 'lozya-buyer-profile-v1';
  const read = (k, fallback) => {
    try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; }
  };
  const save = (k, value) => { try { localStorage.setItem(k, JSON.stringify(value)); } catch {} };
  let cart = read(key, []);
  if (!Array.isArray(cart)) cart = [];
  let profile = read(profileKey, { name: '' });
  const byId = id => document.getElementById(id);
  const money = n => Number(n).toLocaleString('uk-UA', { maximumFractionDigits: 2 }) + ' грн';
  const cartPanel = byId('cartPanel');
  const profilePanel = byId('profilePanel');
  const cartButton = byId('cartToggle');
  const profileButton = byId('profileToggle');
  function panels(which) {
    cartPanel.hidden = which !== 'cart';
    profilePanel.hidden = which !== 'profile';
    cartButton.setAttribute('aria-expanded', String(which === 'cart'));
    profileButton.setAttribute('aria-expanded', String(which === 'profile'));
  }
  function render() {
    save(key, cart);
    byId('cartCount').textContent = cart.reduce((n,p) => n + p.qty, 0);
    const list = byId('cartItems');
    list.replaceChildren();
    let total = 0;
    cart.forEach((p, index) => {
      total += p.price * p.qty;
      const row = document.createElement('div');
      row.className = 'cart-row';
      const info = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = p.title;
      const price = document.createElement('small');
      price.textContent = money(p.price * p.qty);
      info.append(title, price);
      const controls = document.createElement('div');
      controls.className = 'cart-controls';
      for (const [label, delta] of [['−',-1], ['+',1]]) {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = label;
        b.setAttribute('aria-label', delta < 0 ? 'Зменшити кількість' : 'Збільшити кількість');
        b.onclick = () => { p.qty = Math.min(99, p.qty + delta); if (p.qty <= 0) cart.splice(index,1); render(); };
        controls.append(b);
        if (delta < 0) { const qty = document.createElement('span'); qty.textContent = p.qty; controls.append(qty); }
      }
      row.append(info, controls); list.append(row);
    });
    if (!cart.length) { const p = document.createElement('p'); p.textContent = 'Кошик порожній.'; list.append(p); }
    byId('cartTotal').textContent = money(total);
    byId('cartCheckout').disabled = !cart.length;
  }
  cartButton.onclick = () => panels(cartPanel.hidden ? 'cart' : '');
  profileButton.onclick = () => panels(profilePanel.hidden ? 'profile' : '');
  byId('cartClose').onclick = byId('profileClose').onclick = () => panels('');
  document.addEventListener('keydown', e => { if (e.key === 'Escape') panels(''); });
  document.addEventListener('click', e => {
    if (!e.target.closest('.shop-tools')) panels('');
    const button = e.target.closest('[data-cart-add]');
    if (!button) return;
    const p = (window.lozyaProducts || []).find(x => String(x.id) === button.dataset.cartAdd);
    if (!p) return;
    const existing = cart.find(x => x.id === p.id);
    if (existing) existing.qty = Math.min(99, existing.qty + 1);
    else cart.push({ id:p.id, title:p.title, price:Number(p.price), qty:1 });
    render(); panels('cart');
  });
  byId('cartCheckout').onclick = () => {
    if (!cart.length) return;
    const form = byId('requestForm');
    form.elements.name.value = profile.name || form.elements.name.value;
    form.elements.item.value = cart.map(p => p.title + ' × ' + p.qty).join(', ');
    form.elements.details.value = 'Разом: ' + money(cart.reduce((n,p) => n + p.price*p.qty, 0));
    panels('');
    if (location.hash === '#contact') showRequestSection();
    else location.hash = 'contact';
  };
  byId('buyerName').value = profile.name || '';
  byId('profileForm').onsubmit = e => {
    e.preventDefault();
    profile = { name: byId('buyerName').value.trim() };
    save(profileKey, profile);
    byId('profileStatus').textContent = 'Профіль збережено на цьому пристрої.';
  };
  render();
})();
