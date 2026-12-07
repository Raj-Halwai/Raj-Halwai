const map = document.querySelector('.map-canvas');
if (map) {
  const nodes = [...map.querySelectorAll('[data-node]')];
  const previews = [...document.querySelectorAll('.map-summary')];
  const inspector = document.querySelector('.map-inspector');
  const announcer = document.createElement('p');
  announcer.className = 'sr';
  announcer.setAttribute('role', 'status');
  inspector.prepend(announcer);
  function preview(key, announce) {
    for (const n of nodes) {
      if (n.dataset.node === key) n.setAttribute('aria-current', 'true');
      else n.removeAttribute('aria-current');
    }
    previews.forEach(p => { p.hidden = p.id !== 'preview-' + key; });
    map.dataset.active = key;
    if (announce) announcer.textContent = 'Showing preview: ' + document.querySelector('#preview-' + key + ' h2').textContent;
  }
  nodes.forEach(n => n.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    preview(n.dataset.node, true);
    if (event.detail === 0) inspector.querySelector('.map-summary:not([hidden]) a').focus();
  }));
  preview('tokyo', false);
}
