/* ==============================================
   Copy-to-clipboard buttons (licenses, phone number)
   Markup:
     <span class="copy-wrap">
       <button data-copy="VALUE">...</button>
       <span class="copy-status" role="status"></span>
     </span>
   ============================================== */

document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
  const status = button.closest('.copy-wrap')?.querySelector<HTMLElement>('.copy-status');
  let timer: number | undefined;

  const showStatus = (message: string, copied: boolean) => {
    button.classList.toggle('is-copied', copied);
    if (status) status.textContent = message;

    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      button.classList.remove('is-copied');
      if (status) status.textContent = '';
    }, 2000);
  };

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? '');
      showStatus('تم النسخ', true);
    } catch {
      showStatus('تعذّر النسخ', false);
    }
  });
});