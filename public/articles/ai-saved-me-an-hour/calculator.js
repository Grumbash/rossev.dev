(() => {
  function compare(rows) {
    let saved = 0, added = 0, before = 0, after = 0;
    for (const [a, b] of rows) {
      before += a;
      after += b;
      added += Math.max(0, b - a);
      saved += Math.max(0, a - b);
    }
    return { before, after, added, saved, ratio: saved > 0 ? added / saved : null };
  }

  for (const el of document.querySelectorAll('[data-wtr]')) {
    const ru = el.dataset.wtr === 'ru';
    const t = (en, r) => ru ? r : en;
    const get = selector => el.querySelector(selector);
    const inputs = get('.inputs');
    const original = inputs.cloneNode(true);
    const total = [...get('.tot').children];
    const [ratio, saved, added] = el.querySelectorAll('.metric b');
    const note = get('.note');
    const delta = (cell, n) => {
      cell.textContent = n == null ? '—' : (n < 0 ? '−' : n > 0 ? '+' : '') + Math.abs(n);
      cell.dataset.change = n < 0 ? 'down' : n > 0 ? 'up' : '';
    };
    function update() {
      const pairs = [];
      for (const [idx, row] of [...inputs.children].entries()) {
        const [name, a, b, d] = row.children;
        const id = name.value.trim() || String(idx + 1);
        name.setAttribute('aria-label', t('Person ', 'Участник ') + (idx + 1));
        a.setAttribute('aria-label', t('Before', 'До') + ' · ' + id);
        b.setAttribute('aria-label', t('After', 'После') + ' · ' + id);
        for (const input of [a, b]) input.setAttribute('aria-invalid', String(!input.validity.valid));
        const ok = a.validity.valid && b.validity.valid;
        if (ok) pairs.push([a.valueAsNumber, b.valueAsNumber]);
        delta(d, ok ? b.valueAsNumber - a.valueAsNumber : null);
      }
      if (pairs.length !== inputs.children.length) {
        for (const cell of [ratio,saved,added,total[1],total[2]]) cell.textContent = '—';
        delta(total[3], null);
        note.textContent = t('Use whole minutes from 0 to 999999 in each field. An empty field is unknown.', 'Введите целые минуты от 0 до 999999. Пустое поле означает, что время неизвестно.');
        return;
      }
      const c = compare(pairs);
      total[1].textContent = c.before;
      total[2].textContent = c.after;
      const change = c.after - c.before;
      delta(total[3], change);
      ratio.textContent = c.ratio == null ? '—' : c.ratio.toLocaleString(ru ? 'ru' : 'en', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      saved.textContent = c.saved;
      added.textContent = c.added;
      const net = Math.abs(change);
      note.textContent = (c.ratio == null ? t('No minutes saved. WTR is undefined. ', 'Экономии ни у кого нет. WTR не определён. ') : '') +
        (change === 0 ? t('Total effort stayed the same.', 'Общие трудозатраты не изменились.') :
          change > 0 ? t('Extra team effort · ' + net + ' min', 'Трудозатраты команды выросли на ' + net + ' мин.') :
          t('Net team saving · ' + net + ' min', 'Команда сэкономила ' + net + ' мин.'));
    }
    inputs.addEventListener('input', update);
    get('.add').addEventListener('click', () => {
      const row = original.firstElementChild.cloneNode(true);
      const [name, a, b] = row.children;
      name.value = t('Person ', 'Участник ') + (inputs.children.length + 1);
      a.value = b.value = '0';
      inputs.appendChild(row);
      update();
      name.select();
    });
    get('.reset').addEventListener('click', () => {
      inputs.replaceChildren(...original.cloneNode(true).children);
      update();
    });
    update();
  }
})();
