(() => {
  'use strict';
  const form = document.getElementById('filters');
  if (!form) return;
  const keys = ['q', 'category', 'kind', 'license'];
  const fields = Object.fromEntries(keys.map(k => [k, document.getElementById(k)]));
  const cards = [...document.querySelectorAll('.card[data-search]')];
  const params = new URLSearchParams(location.search);
  for (const key of keys) {
    const field = fields[key];
    if (!field || !params.has(key)) continue;
    const value = params.get(key);
    if (key === 'q' || [...field.options].some(o => o.value === value)) field.value = value;
  }
  function update() {
    const words = fields.q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const card of cards) {
      const visible = words.every(w => card.dataset.search.includes(w)) &&
        keys.slice(1).every(key => !fields[key]?.value || card.dataset[key] === fields[key].value);
      card.hidden = !visible;
      if (visible) count++;
    }
    document.querySelectorAll('section.cat').forEach(section => {
      section.hidden = !section.querySelector('.card:not([hidden])');
    });
    const active = keys.some(key => fields[key]?.value);
    const wanted = document.getElementById('wanted');
    if (wanted) wanted.hidden = active;
    document.getElementById('results').textContent = `${count} of ${cards.length} entries${active ? ' match your filters' : ''}`;
    document.getElementById('empty').hidden = count > 0;
    const next = new URLSearchParams();
    for (const key of keys) if (fields[key]?.value) next.set(key, fields[key].value);
    try { history.replaceState(null, '', location.pathname + (next.size ? '?' + next : '') + location.hash); } catch {}
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', e => { e.preventDefault(); update(); });
  form.addEventListener('reset', () => {
    for (const key of keys) if (fields[key]) fields[key].value = '';
    update();
  });
  document.getElementById('clear-empty').addEventListener('click', () => { form.reset(); fields.q.focus(); });
  update();
})();
