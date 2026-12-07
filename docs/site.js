const controls = document.querySelector('.switch');
if (controls) {
  const buttons = [...controls.querySelectorAll('button')];
  const status = document.getElementById('chart-status');
  function select(button, announce) {
    for (const b of buttons) {
      const selected = b === button;
      b.setAttribute('aria-pressed', String(selected));
      document.getElementById(b.dataset.panel).hidden = !selected;
    }
    if (announce) status.textContent = button.dataset.panel === 'price'
      ? 'Median nightly price: Minato 29,564 yen. Ota 14,500 yen.'
      : 'Estimated occupancy: Koto 38 percent. Sumida 37 percent.';
  }
  select(buttons[0], false);
  controls.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => select(button, true)));
}
