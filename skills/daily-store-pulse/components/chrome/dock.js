// Send or copy exactly the question shown in the clicked button.
(function () {
  var live = typeof window.sendPrompt === 'function';

  // Reflect the available action in each button's CTA chip on load.
  Array.prototype.forEach.call(document.querySelectorAll('.dock-link'), function (btn) {
    var cta = btn.querySelector('.dock-cta');
    if (cta) cta.textContent = live ? 'Send →' : 'Copy →';
  });

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('.dock-link');
    if (!btn) return;
    var prompt = btn.querySelector('.dock-desc')?.textContent || '';
    if (!prompt) return;
    var cta = btn.querySelector('.dock-cta');

    if (typeof window.sendPrompt === 'function') {
      try { window.sendPrompt(prompt); } catch (err) { console.warn('sendPrompt failed', err); }
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(prompt).then(function () {
        btn.classList.add('copied');
        if (cta) cta.textContent = 'Copied ✓';
        setTimeout(function () {
          btn.classList.remove('copied');
          if (cta) cta.textContent = 'Copy →';
        }, 1800);
      });
    }
  });
})();
