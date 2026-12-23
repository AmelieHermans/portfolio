(() => {
  const phoneStatus = document.querySelector('.contact-phone-status');
  const phoneMessage = phoneStatus.querySelector('.contact-phone-message');
  const phoneAnnouncement = document.querySelector('.contact-phone-announcement');
  const phoneFallback = phoneStatus.querySelector('.contact-phone-fallback');
  const phoneTrigger = document.querySelector('.contact-phone-trigger');
  let statusTimer;

  phoneStatus.querySelector('.contact-phone-dismiss').addEventListener('click', () => {
    clearTimeout(statusTimer);
    phoneStatus.hidden = true;
    phoneTrigger.focus();
  });

  phoneTrigger.addEventListener('click', async () => {
    let copied = false;
    clearTimeout(statusTimer);
    phoneAnnouncement.textContent = '';
    phoneFallback.hidden = true;
    try {
      await navigator.clipboard.writeText('+32 468 59 01 55');
      phoneMessage.textContent = 'Nummer gekopieerd.';
      copied = true;
    } catch {
      phoneMessage.textContent = 'Kopiëren lukt niet. Kopieer het geselecteerde nummer zelf.';
      phoneFallback.hidden = false;
    }
    const navBottom = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
    phoneStatus.style.top = `${Math.max(0, navBottom) + 8}px`;
    phoneStatus.hidden = false;
    phoneAnnouncement.textContent = phoneMessage.textContent;
    if (!copied) {
      phoneFallback.focus();
      phoneFallback.select();
    }
    if (copied) statusTimer = setTimeout(() => {
      if (!phoneStatus.contains(document.activeElement)) phoneStatus.hidden = true;
    }, 4000);
  });
})();
