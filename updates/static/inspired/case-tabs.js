(() => {
  const nav = document.querySelector('#portfolio-case-study .case-nav');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  if (!links.length || sections.some(section => !section)) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const chipLayout = matchMedia('(max-width: 600px)');
  const hover = document.createElement('span');
  const indicator = document.createElement('span');
  hover.className = 'case-tab-hover';
  indicator.className = 'case-tab-indicator';
  hover.setAttribute('aria-hidden', 'true');
  indicator.setAttribute('aria-hidden', 'true');
  nav.prepend(hover, indicator);
  nav.classList.add('sliding-tabs');
  let active = -1;
  let hovered;
  let frame;
  let scrollTarget;
  let sectionAtEnd;
  let unlock;
  const atPageEnd = () => scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  const scrollPadding = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const scrollMargin = section => parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
  function updateScrollEdges() {
    nav.toggleAttribute('data-more-before', nav.scrollLeft > 1);
    nav.toggleAttribute('data-more-after', nav.scrollWidth - nav.clientWidth - nav.scrollLeft > 1);
  }
  function place(element, link, underline = false) {
    element.style.width = `${link.offsetWidth}px`;
    element.style.height = underline ? '2px' : `${link.offsetHeight}px`;
    element.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop + (underline ? link.offsetHeight - 2 : 0)}px)`;
    element.style.opacity = '1';
  }
  function showActive(index) {
    if (index !== active) {
      active = index;
      links.forEach((link, i) => i === index ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
      const link = links[index];
      const left = link.offsetLeft;
      if (left < nav.scrollLeft) nav.scrollLeft = left;
      else if (left + link.offsetWidth > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = left + link.offsetWidth - nav.clientWidth;
    }
    place(indicator, links[index], !chipLayout.matches);
  }
  function update() {
    frame = undefined;
    let index = 0;
    const padding = scrollPadding();
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= Math.max(120, padding + scrollMargin(section) + 8)) index = i;
    });
    if (atPageEnd()) index = sectionAtEnd ?? links.length - 1;
    else if (scrollTarget === undefined) sectionAtEnd = undefined;
    showActive(scrollTarget ?? index);
    updateScrollEdges();
    if (hovered) place(hover, hovered);
  }
  function queue() { if (!frame) frame = requestAnimationFrame(update); }
  function release() {
    clearTimeout(unlock);
    if (scrollTarget !== undefined && atPageEnd()) sectionAtEnd = scrollTarget;
    scrollTarget = undefined;
    queue();
  }
  links.forEach((link, index) => {
    link.addEventListener('pointerenter', () => { if (finePointer.matches) { hovered = link; place(hover, link); } });
    link.addEventListener('focus', () => { if (link.matches(':focus-visible')) { hovered = link; place(hover, link); } });
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      clearTimeout(unlock);
      sectionAtEnd = undefined;
      scrollTarget = index;
      showActive(index);
      history.pushState(null, '', link.hash);
      const target = sections[index];
      if (event.detail === 0) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({preventScroll: true});
      }
      target.scrollIntoView({behavior: reduced.matches ? 'instant' : 'smooth', block: 'start'});
      unlock = setTimeout(release, reduced.matches ? 0 : 1600);
    });
  });
  nav.addEventListener('pointerleave', () => { hovered = undefined; hover.style.opacity = '0'; });
  nav.addEventListener('focusout', event => { if (!nav.contains(event.relatedTarget)) { hovered = undefined; hover.style.opacity = '0'; } });
  nav.addEventListener('scroll', updateScrollEdges, {passive: true});
  addEventListener('scroll', queue, {passive: true});
  addEventListener('scrollend', () => {
    if (scrollTarget === undefined) return;
    const section = sections[scrollTarget];
    if (atPageEnd() || Math.abs(section.getBoundingClientRect().top - scrollPadding() - scrollMargin(section)) <= 4) release();
  });
  addEventListener('wheel', release, {passive: true});
  addEventListener('touchstart', release, {passive: true});
  addEventListener('hashchange', () => {
    release();
    const index = links.findIndex(link => link.hash === location.hash);
    sectionAtEnd = atPageEnd() && index >= 0 ? index : undefined;
  });
  chipLayout.addEventListener('change', queue);
  new ResizeObserver(queue).observe(document.querySelector('#case-content'));
  new ResizeObserver(queue).observe(nav);
  document.fonts.ready.then(queue);
  update();
})();
