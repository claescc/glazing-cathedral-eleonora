import {observeFocusOverlap} from '@complexity-nexus/ui/floating-utilities';
import {attachScrollToTop} from '@complexity-nexus/ui/scroll-to-top';
declare global {
  interface Window {
    cathedralFloatingUtilities: {observeFocusOverlap: typeof observeFocusOverlap; attachScrollToTop: typeof attachScrollToTop};
  }
}
window.cathedralFloatingUtilities = {observeFocusOverlap, attachScrollToTop};
