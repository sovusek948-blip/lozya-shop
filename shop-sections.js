// Додайте сюди справжні відгуки за згодою авторів та акції магазину.
const shopContent = {
  reviews: [
    // { name: 'Ім’я', text: 'Текст відгуку' }
  ],
  promotions: [
    // { title: 'Назва акції', description: 'Умови', start: '2026-12-01', end: '2026-12-31' }
  ]
};

(() => {
  const month = new Date();
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const days = new Date(year, monthIndex + 1, 0).getDate();
  const today = month.getDate();
  const monthName = new Intl.DateTimeFormat('uk-UA', { month: 'long', year: 'numeric' }).format(month);
  document.getElementById('promoMonth').textContent = monthName;
  const progress = document.getElementById('monthProgress');
  progress.style.width = (today / days * 100) + '%';
  progress.parentElement.setAttribute('aria-valuenow', String(today));
  progress.parentElement.setAttribute('aria-valuemax', String(days));
  document.getElementById('monthDates').textContent = today + ' / ' + days + ' днів';
  const localDate = d => d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  const first = localDate(new Date(year, monthIndex, 1));
  const last = localDate(new Date(year, monthIndex + 1, 0));
  const promos = shopContent.promotions.filter(p => p.start <= last && p.end >= first);
  const promoList = document.getElementById('promoList');
  function card(parent, title, text) {
    const article = document.createElement('article');
    article.className = 'info section-card';
    const heading = document.createElement('h3');
    heading.textContent = title;
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    article.append(heading, paragraph);
    parent.append(article);
  }
  if (promos.length) {
    promoList.replaceChildren();
    promos.forEach(p => card(promoList, p.title, p.description + ' · ' + p.start + ' — ' + p.end));
  }
  const reviewList = document.getElementById('reviewList');
  if (shopContent.reviews.length) {
    reviewList.replaceChildren();
    shopContent.reviews.forEach(r => card(reviewList, r.name, r.text));
  }
  document.getElementById('reviewForm').addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = 'Відгук про Lozya Shop\nІм’я: ' + String(data.get('name')).trim() + '\n' + String(data.get('review')).trim();
    document.getElementById('reviewWhatsapp').href = 'https://wa.me/380663976769?text=' + encodeURIComponent(message);
    document.getElementById('reviewWhatsapp').hidden = false;
    document.getElementById('reviewNote').textContent = 'Натисни «Надіслати у WhatsApp», щоб передати відгук магазину.';
  });
})();
