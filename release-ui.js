(() => {
  let active = null;
  function close() { if (!active) return false; const dialog = active; active = null; dialog.onOrbitDismiss?.(); dialog.close(); dialog.remove(); return true; }
  function modal(title, text, actions) {
    close();
    const dialog = document.createElement('dialog');
    dialog.className = 'release-dialog';
    const heading = document.createElement('h2'); heading.textContent = title; heading.id = 'releaseDialogTitle';
    dialog.setAttribute('aria-labelledby', heading.id);
    const copy = document.createElement('p'); copy.textContent = text;
    const buttons = document.createElement('div'); buttons.className = 'dialog-actions';
    dialog.append(heading, copy, buttons);
    for (const action of actions) {
      const button = document.createElement('button'); button.type = 'button'; button.textContent = action.label;
      if (action.primary) button.className = 'primary';
      button.addEventListener('click', () => { close(); action.run?.(); }); buttons.append(button);
    }
    dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
    document.body.append(dialog); active = dialog; dialog.showModal();
    return dialog;
  }
  window.orbitCloseDialog = close;
  // A local parent check before leaving the game; no age, answer or identity is saved.
  window.orbitParentGate = action => {
    const a = 6 + Math.floor(Math.random() * 7), b = 3 + Math.floor(Math.random() * 5);
    const dialog = modal('Ask a grown-up', 'A grown-up can continue to support or share a postcard.', [
      { label: 'Back', primary: true }, { label: 'Continue', run: () => {
        if (Number(answer.value) === a * b) action();
        else window.orbitParentGate(action);
      } }
    ]);
    const label = document.createElement('label'); label.className = 'parent-question'; label.textContent = `What is ${a} × ${b}?`;
    const answer = document.createElement('input'); answer.type = 'text'; answer.inputMode = 'numeric'; answer.autocomplete = 'off';
    answer.setAttribute('aria-label', `What is ${a} times ${b}?`); label.append(answer);
    dialog.querySelector('.dialog-actions').before(label);
  };
  const support = document.querySelector('.release-links a[href^="mailto:"]');
  support.addEventListener('click', event => {
    event.preventDefault(); window.orbitParentGate(() => { location.href = support.href; });
  });
  window.orbitPauseDialog = (resume, home, remainPaused) => {
    const dialog = modal('Flight paused', 'Resume your flight or return home. Leaving this flight gives no rewards.', [
      { label: 'Resume', primary: true, run: resume }, { label: 'Return home', run: home }
    ]);
    // Back dismisses the menu but keeps the flight paused until the player taps to continue.
    dialog.onOrbitDismiss = remainPaused;
  };
  window.orbitExitDialog = () => modal('Exit Orbit Shift?', 'Your saved progress will stay on this device.', [
    { label: 'Keep playing', primary: true }, { label: 'Exit game', run: () => window.orbitExitApp?.() }
  ]);
  document.querySelector('#exitGame').addEventListener('click', window.orbitExitDialog);
  for (const button of document.querySelectorAll('[data-legal]')) button.addEventListener('click', () => {
    const titles = { privacy: 'Privacy policy', terms: 'Terms of use', licenses: 'Open-source licenses' };
    const kind = button.dataset.legal;
    const dialog = modal(titles[kind], '', [{ label: 'Back', primary: true }]);
    dialog.classList.add('legal-dialog');
    const frame = document.createElement('iframe'); frame.className = 'legal-frame'; frame.title = titles[kind];
    frame.src = `legal/${kind}.html`; frame.setAttribute('sandbox', 'allow-popups allow-popups-to-escape-sandbox');
    dialog.querySelector('p').replaceWith(frame);
  });
  document.querySelector('#clearSave').addEventListener('click', () => modal('Reset saved progress?', 'This removes levels, stars, unlocks and preferences from this device. This cannot be undone.', [
    { label: 'Keep progress', primary: true }, { label: 'Reset', run: () => {
      try { localStorage.removeItem('orbit-shift-save'); location.reload(); }
      catch { modal('Could not reset', 'Device storage is unavailable. Try clearing the app storage in Android Settings.', [{ label: 'Back', primary: true }]); }
    } }
  ]));
  window.addEventListener('keydown', event => {
    if (event.code === 'Escape') { event.preventDefault(); window.orbitHandleBack?.(); }
  });
})();
