import {createMediaElement, renderMedia, type MediaDimensions, type MediaProps} from '@complexity-nexus/ui/media-element';

declare const __MEDIA_DIMENSIONS__: MediaDimensions;
declare global { interface Window { cathedralMedia: (props?: MediaProps) => string } }
customElements.define('cathedral-media', createMediaElement(__MEDIA_DIMENSIONS__));
window.cathedralMedia = props => renderMedia(props, ['atlas','glaze-families','reading'].includes(document.body.dataset.page || ''));
