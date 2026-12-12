import {observeFocusOverlap} from './floating-utilities';

export type ScrollToTopOptions = {
  threshold: number;
  footer?: Element | null;
  modal?: HTMLElement | null;
  content?: Element | null;
  yieldToReadingContent?: boolean;
  focusTarget: () => HTMLElement | undefined;
};

/** Attach optional return-to-top behaviour to an existing native Button. */
export function attachScrollToTop(button: HTMLButtonElement, options: ScrollToTopOptions) {
  const document = button.ownerDocument;
  const window = document.defaultView!;
  const {footer, modal} = options;
  let restoreFocusTarget: (() => void) | undefined;
  const update = () => {
    const bounds = footer?.getBoundingClientRect();
    const footerVisible = bounds && bounds.top < window.innerHeight && bounds.bottom > 0;
    button.hidden = window.scrollY < options.threshold || Boolean(footerVisible) || Boolean(modal && !modal.hidden);
  };
  const activate = () => {
    restoreFocusTarget?.();
    const target = options.focusTarget();
    if (target) {
      const previous = target.getAttribute('tabindex');
      target.setAttribute('tabindex', '-1');
      target.focus({preventScroll: true});
      const restore = () => {
        if (previous === null) target.removeAttribute('tabindex');
        else target.setAttribute('tabindex', previous);
        target.removeEventListener('blur', restore);
        restoreFocusTarget = undefined;
      };
      restoreFocusTarget = restore;
      target.addEventListener('blur', restore, {once: true});
    }
    window.scrollTo({top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  };
  const intersection = footer ? new window.IntersectionObserver(update) : undefined;
  if (footer) intersection?.observe(footer);
  const mutation = modal ? new window.MutationObserver(update) : undefined;
  if (modal) mutation?.observe(modal, {attributes: true, attributeFilter: ['hidden']});
  window.addEventListener('resize', update);
  window.addEventListener('scroll', update, {passive: true});
  button.addEventListener('click', activate);
  update();
  const stopOverlap = observeFocusOverlap(button, {content: options.content, viewportFit: true, unfocusedContent: options.yieldToReadingContent});
  return () => {
    intersection?.disconnect();
    mutation?.disconnect();
    window.removeEventListener('resize', update);
    window.removeEventListener('scroll', update);
    button.removeEventListener('click', activate);
    stopOverlap();
    restoreFocusTarget?.();
  };
}
