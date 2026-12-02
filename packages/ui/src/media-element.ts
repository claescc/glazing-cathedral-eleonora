export type MediaDimensions = Readonly<Record<string, readonly [number, number]>>;
export interface MediaProps {src?: string; alt?: string; size?: string; shape?: string; position?: string; placeholder?: string}

export function dimensionsForSource(src: string, dimensions: MediaDimensions) {
  const path = src.split(/[?#]/, 1)[0].replace(/^\.\//, '').replace(/^\//, '');
  return Object.prototype.hasOwnProperty.call(dimensions, path) ? dimensions[path] : undefined;
}

export function createMediaElement(dimensions: MediaDimensions = {}) {
return class CathedralMedia extends HTMLElement {
  image?: HTMLImageElement;
  placeholder?: HTMLSpanElement;
  static observedAttributes = ['src', 'alt', 'size', 'shape', 'position', 'loading', 'placeholder'];
  constructor() {
    super();
    const root = this.attachShadow({mode: 'open'});
    root.innerHTML = `<style>
      :host { display:block; box-sizing:border-box; flex:none; width:100%; height:auto; aspect-ratio:auto; padding:0; overflow:visible; border-radius:var(--cathedral-card-radius, 6px); background:transparent; }
      :host([shape="rectangle"]) { padding-top:0; border-radius:0; }
      img { display:block; width:100%; height:auto; max-width:none; margin:0; padding:0; border:0; border-radius:0; object-fit:contain; }
      .placeholder { display:grid; place-items:center; box-sizing:border-box; width:100%; height:100%; padding:var(--cathedral-card-space, 1rem); text-align:center; font:inherit; color:var(--text); }
      [hidden] { display:none; }
    </style><img><span class="placeholder" hidden></span>`;
    this.image = root.querySelector('img')!;
    this.placeholder = root.querySelector<HTMLSpanElement>('.placeholder')!;
    this.image.addEventListener('error', () => this.showPlaceholder('Photograph unavailable'));
  }
  connectedCallback() { this.update(); }
  attributeChangedCallback() { this.update(); }
  showPlaceholder(text: string) { if (!this.image || !this.placeholder) return; this.image.hidden = true; this.placeholder.hidden = false; this.placeholder.textContent = text; }
  update() {
    if (!this.image || !this.placeholder) return;
    const src = this.getAttribute('src');
    if (!src) { this.showPlaceholder(this.getAttribute('placeholder') || 'Photograph not yet documented'); return; }
    this.image.hidden = false; this.placeholder.hidden = true;
    this.image.alt = this.getAttribute('alt') || '';
    this.image.loading = this.getAttribute('loading') === 'eager' ? 'eager' : 'lazy';
    this.image.decoding = 'async';
    this.image.style.objectPosition = this.getAttribute('position') || 'center';
    const size = dimensionsForSource(src, dimensions);
    if (size) { this.image.width = size[0]; this.image.height = size[1]; }
    else { this.image.removeAttribute('width'); this.image.removeAttribute('height'); }
    if (this.image.getAttribute('src') !== src) this.image.src = src;
  }
}
}

export function renderMedia({src='', alt='', size='standard', shape='arch', position='center', placeholder=''}: MediaProps = {}, nativeImages = false) {
  const escape = (value: string) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
  // These routes retain their original rendered image structure and behaviour.
  if (nativeImages) {
    return src ? `<img loading="lazy" src="${escape(src)}" alt="${escape(alt)}">` : `<div class="image-missing">${escape(placeholder)}</div>`;
  }
  return `<cathedral-media src="${escape(src)}" alt="${escape(alt)}" size="${escape(size)}" shape="${escape(shape)}" position="${escape(position)}" placeholder="${escape(placeholder)}"></cathedral-media>`;
};
