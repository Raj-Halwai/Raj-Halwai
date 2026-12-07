document.querySelectorAll('[data-back]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const referrer = document.referrer;
    if (!referrer || history.length < 2) return;
    if (new URL(referrer).origin !== location.origin) return;
    event.preventDefault();
    history.back();
  });
});
const form = document.querySelector('.project-search');
if (form) {
  const input = form.querySelector('input');
  const items = [...document.querySelectorAll('[data-search]')];
  const status = document.querySelector('#search-count');
  const empty = document.querySelector('#no-projects');
  const normalize = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  const haystacks = items.map(r => normalize(r.textContent + ' ' + r.dataset.search));
  function filter() {
    const tokens = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    let visible = 0;
    items.forEach((r, i) => {
      r.hidden = !tokens.every(t => haystacks[i].includes(t));
      visible += Number(!r.hidden);
    });
    empty.hidden = visible > 0;
    status.textContent = visible + (visible === 1 ? ' project' : ' projects');
  }
  function persist() {
    const url = new URL(location.href);
    const query = input.value.trim();
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    if (url.href !== location.href) history.replaceState(history.state, '', url);
  }
  input.value = new URL(location.href).searchParams.get('q') || '';
  input.addEventListener('input', () => { filter(); persist(); });
  form.addEventListener('submit', event => { event.preventDefault(); filter(); persist(); input.blur(); });
  filter();
}
