/* ==============================================
   Click tracking: sends a Google Analytics event for any element with data-event
   e.g. <a data-event="whatsapp_click" data-location="hero">
   ============================================== */
type Gtag = (...args: unknown[]) => void;

document.addEventListener('click', (event) => {
  // The click may land on the icon inside the link, so look up to the nearest tracked element
  const tracked = (event.target as Element).closest<HTMLElement>('[data-event]');
  if (!tracked) return;

  const gtag = (window as Window & { gtag?: Gtag }).gtag;
  gtag?.('event', tracked.dataset.event, {
    click_location: tracked.dataset.location ?? 'unknown',
  });
});