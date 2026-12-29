(() => {
  let manager = null, read = new Set(), latest = [], timer = null, busy = false, initialized = false;
  const el = id => document.getElementById(id);
  const key = () => 'lozya-read-orders:' + manager;
  function render() {
    const pending = latest.filter(o => o.status === 'new' && !read.has(String(o.id)));
    el('alertCount').textContent = String(pending.length);
    el('alertSummary').textContent = pending.length ? 'Непрочитані нові замовлення: ' + pending.length : 'Непрочитаних нових замовлень немає.';
    el('markAlertsRead').disabled = !pending.length;
  }
  window.startOrderAlerts = id => {
    if (manager === id) return;
    manager = id; latest = []; read = new Set(); initialized = false;
    try { read = new Set(JSON.parse(localStorage.getItem(key()) || '[]')); } catch {}
    if (timer) clearInterval(timer);
    timer = setInterval(check, 45000);
  };
  window.stopOrderAlerts = () => {
    if (timer) clearInterval(timer);
    timer = null; manager = null; latest = []; read = new Set(); initialized = false;
  };
  window.updateOrderAlerts = orders => {
    if (!manager) return;
    const old = new Set(latest.map(o => String(o.id)));
    if (initialized && orders.some(o => o.status === 'new' && !old.has(String(o.id)))) {
      el('alertAnnouncement').textContent = 'Надійшло нове замовлення.';
    }
    latest = orders; initialized = true; render();
  };
  async function check() {
    if (!manager || busy || document.hidden) return;
    const current = manager;
    busy = true;
    try {
      const { data, error } = await sb.from('orders').select('id,status');
      if (!error && manager === current) updateOrderAlerts(data || []);
    } catch {} finally { busy = false; }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  document.addEventListener('DOMContentLoaded', () => {
    el('markAlertsRead').addEventListener('click', () => {
      latest.filter(o => o.status === 'new').forEach(o => read.add(String(o.id)));
      try { localStorage.setItem(key(), JSON.stringify([...read])); } catch {}
      render();
    });
  });
})();
