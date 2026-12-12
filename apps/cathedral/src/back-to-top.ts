export {};
declare global {
  interface Window { cathedralPageNavigation: {backToTopButton: string}; }
}
// Cathedral selectors and placement policy stay in the product adapter.
const template = document.createElement('template');
template.innerHTML = window.cathedralPageNavigation.backToTopButton;
const button = template.content.firstElementChild as HTMLButtonElement;
document.body.append(button);
window.cathedralFloatingUtilities.attachScrollToTop(button, {
  threshold: 400,
  yieldToReadingContent: true,
  footer: document.querySelector('.site-footer'),
  modal: document.querySelector<HTMLElement>('#modal'),
  content: document.querySelector('main'),
  focusTarget: () => Array.from(document.querySelectorAll<HTMLElement>('main h1, main h2, main')).find(element => element.getClientRects().length > 0),
});
