export type FocusOverlapOptions = {
  content?: Element | null;
  viewportFit?: boolean;
  target?: () => Element | null | undefined;
};

/** Yield floating controls to focused content without changing layout or hiding dialogs. */
export function observeFocusOverlap(utility: HTMLElement, options: FocusOverlapOptions = {}) {
  const document = utility.ownerDocument;
  const window = document.defaultView!;
  const content = options.content ?? document.querySelector('main');
  let frame = 0;
  const update = () => {
    const active = document.activeElement;
    const target = options.target ? options.target() : utility;
    const bounds = target?.getBoundingClientRect();
    const clipped = Boolean(options.viewportFit && bounds && bounds.width > 0 && bounds.height > 0 &&
      (bounds.left < 0 || bounds.top < 0 || bounds.right > window.innerWidth || bounds.bottom > window.innerHeight));
    utility.toggleAttribute('data-viewport-clipped', clipped);
    let overlaps = false;
    if (active && target && content?.contains(active) && !utility.contains(active)) {
      const a = active.getBoundingClientRect(), b = target.getBoundingClientRect();
      overlaps = a.width > 0 && a.height > 0 && b.width > 0 && b.height > 0 &&
        a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    }
    utility.toggleAttribute('data-content-overlap', overlaps);
  };
  const schedule = () => {
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(update);
  };
  document.addEventListener('focusin', schedule);
  document.addEventListener('focusout', schedule);
  window.addEventListener('scroll', schedule, {capture: true, passive: true});
  window.addEventListener('resize', schedule);
  const resize = new ResizeObserver(schedule);
  resize.observe(utility);
  if (content) resize.observe(content);
  update();
  return () => {
    window.cancelAnimationFrame(frame);
    document.removeEventListener('focusin', schedule);
    document.removeEventListener('focusout', schedule);
    window.removeEventListener('scroll', schedule, true);
    window.removeEventListener('resize', schedule);
    resize.disconnect();
    utility.removeAttribute('data-content-overlap');
    utility.removeAttribute('data-viewport-clipped');
  };
}
