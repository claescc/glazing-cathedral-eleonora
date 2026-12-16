export type FocusOverlapOptions = {
  content?: Element | null;
  viewportFit?: boolean;
  unfocusedContent?: boolean;
  target?: () => Element | null | undefined;
};

/** Check painted text, native task controls and media, rather than entire card boxes. */
function overlapsReadingContent(content: Element, bounds: DOMRect, utility: HTMLElement) {
  const document = content.ownerDocument;
  const window = document.defaultView!;
  const intersects = (rect: DOMRect) => rect.width > 0 && rect.height > 0 &&
    rect.left < bounds.right && rect.right > bounds.left && rect.top < bounds.bottom && rect.bottom > bounds.top;
  const walker = document.createTreeWalker(content, window.NodeFilter.SHOW_ELEMENT | window.NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (node.nodeType === window.Node.TEXT_NODE) return node.textContent?.trim() ? window.NodeFilter.FILTER_ACCEPT : window.NodeFilter.FILTER_REJECT;
      const element = node as Element;
      if (utility.contains(element)) return window.NodeFilter.FILTER_REJECT;
      const style = window.getComputedStyle(element);
      if (style.display === 'none' || style.visibility !== 'visible') return window.NodeFilter.FILTER_REJECT;
      // Visible text and positioned descendants can extend beyond an ancestor box.
      // Only visibility can prune a subtree; measure fragments independently.
      return element.matches('button, input, select, textarea, summary, img, video, canvas, cathedral-media, [role="button"], [contenteditable="true"]')
        ? window.NodeFilter.FILTER_ACCEPT : window.NodeFilter.FILTER_SKIP;
    },
  });
  const range = document.createRange();
  let node: Node | null;
  while ((node = walker.nextNode())) {
    if (node.nodeType === window.Node.TEXT_NODE) {
      range.selectNodeContents(node);
      if (Array.from(range.getClientRects()).some(intersects)) return true;
    } else if (intersects((node as Element).getBoundingClientRect())) return true;
  }
  return false;
}

/** Yield to focus and optional reading content without changing layout or hiding dialogs. */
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
    if (!overlaps && options.unfocusedContent && content && bounds && bounds.width > 0 && bounds.height > 0 && !utility.contains(active)) {
      overlaps = overlapsReadingContent(content, bounds, utility);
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
  const mutation = options.unfocusedContent && content ? new window.MutationObserver(schedule) : undefined;
  mutation?.observe(content!, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'hidden', 'open', 'style']});
  update();
  return () => {
    window.cancelAnimationFrame(frame);
    document.removeEventListener('focusin', schedule);
    document.removeEventListener('focusout', schedule);
    window.removeEventListener('scroll', schedule, true);
    window.removeEventListener('resize', schedule);
    resize.disconnect();
    mutation?.disconnect();
    utility.removeAttribute('data-content-overlap');
    utility.removeAttribute('data-viewport-clipped');
  };
}
