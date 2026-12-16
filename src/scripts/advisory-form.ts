// Keep the draft in memory only. Analytics, URLs and browser storage never get the answers.
for (const form of document.querySelectorAll<HTMLFormElement>('form[data-intake]')) {
  const status = form.querySelector<HTMLElement>('[role=status]')!;
  const send = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const recovery = form.querySelector<HTMLElement>('[data-recovery]')!;
  const draft = recovery.querySelector('textarea')!;
  const answers = [...form.querySelectorAll<HTMLTextAreaElement>('textarea[name]')];
  const copy = form.dataset;

  recovery.querySelector('button')!.addEventListener('click', async () => {
    draft.value = answers.map(field => field.labels[0].querySelector('span')!.textContent + '\n' + field.value).join('\n\n');
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = copy.copied!;
    } catch {
      status.textContent = copy.copyFail!;
      draft.hidden = false;
      draft.select();
    }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled) return;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.set(key, String(value)));
    // The site can switch languages in place while retaining all input values.
    body.set('lang', document.documentElement.lang);
    const fields = [form.querySelector<HTMLInputElement>('[type=email]')!, ...answers];
    send.disabled = true;
    fields.forEach(field => field.readOnly = true);
    recovery.hidden = draft.hidden = true;
    status.textContent = copy.pending!;
    try {
      const response = await fetch(form.action, {
        method: 'POST', body, headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(25000)
      });
      if (!response.ok || (await response.json()).saved !== true) throw new Error();
      form.reset();
      draft.value = '';
      status.textContent = copy.success!;
    } catch {
      recovery.hidden = false;
      status.textContent = copy.failure!;
    } finally {
      send.disabled = false;
      fields.forEach(field => field.readOnly = false);
    }
  });
}
