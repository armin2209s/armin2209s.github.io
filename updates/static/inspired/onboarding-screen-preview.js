(() => {
  const dialog = document.querySelector('.onboarding-screen-preview');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const image = new Image();
  const status = dialog.querySelector('.onboarding-preview-status');
  const closeButton = dialog.querySelector('.onboarding-preview-close');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let opener;
  let animation;
  let returning = false;

  image.addEventListener('load', () => {
    image.hidden = false;
    status.textContent = '';
  });
  image.addEventListener('error', () => {
    image.hidden = true;
    status.textContent = 'This screenshot couldn’t load.';
  });

  function transformFrom(preview, bounds) {
    return `translate(${bounds.left - preview.left}px, ${bounds.top - preview.top}px) scale(${bounds.width / preview.width}, ${bounds.height / preview.height})`;
  }

  function dismiss() {
    opener.classList.remove('is-previewing');
    dialog.close();
  }

  function closePreview() {
    if (returning) return;
    if (reducedMotion.matches || !dialog.classList.contains('is-expanding')) {
      dismiss();
      return;
    }

    const currentBounds = image.getBoundingClientRect();
    animation.cancel();
    const previewBounds = image.getBoundingClientRect();
    const thumbnailBounds = opener.querySelector('img').getBoundingClientRect();
    returning = true;
    dialog.classList.add('is-returning');
    animation = image.animate([
      {transform: transformFrom(previewBounds, currentBounds)},
      {transform: transformFrom(previewBounds, thumbnailBounds)}
    ], {duration: 200, easing: 'cubic-bezier(.4, 0, .6, 1)', fill: 'both'});
    animation.finished.then(dismiss, dismiss);
  }

  document.querySelectorAll('.evidence-screen, .onboarding-flow-screen, .study-certificate a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      opener = link;
      const thumbnail = link.querySelector('img');
      image.alt = thumbnail.alt;
      image.src = link.href;
      const ready = image.complete && image.naturalWidth > 0;
      image.hidden = !ready;
      status.textContent = ready ? '' : 'Loading screenshot…';
      if (!image.isConnected) dialog.prepend(image);
      const expand = link.matches('.onboarding-flow-screen') && !reducedMotion.matches &&
        typeof image.animate === 'function' && ready;
      dialog.classList.toggle('is-expanding', Boolean(expand));
      dialog.classList.toggle('opened-with-pointer', event.detail > 0);
      dialog.showModal();
      if (!expand) return;

      const previewBounds = image.getBoundingClientRect();
      const thumbnailBounds = thumbnail.getBoundingClientRect();
      opener.classList.add('is-previewing');
      animation = image.animate([
        {transform: transformFrom(previewBounds, thumbnailBounds)},
        {transform: 'none'}
      ], {duration: 280, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'both'});
    });
  });

  closeButton.addEventListener('click', closePreview);
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab' || !dialog.classList.contains('opened-with-pointer')) return;
    dialog.classList.remove('opened-with-pointer');
    // Close already has focus. The first Tab reveals it before moving on.
    event.preventDefault();
  });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closePreview();
  });
  dialog.addEventListener('close', () => {
    animation?.cancel();
    animation = undefined;
    returning = false;
    dialog.classList.remove('is-expanding', 'is-returning', 'opened-with-pointer');
    opener?.focus({preventScroll: true});
  });
})();
