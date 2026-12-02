import {observeFocusOverlap} from '@complexity-nexus/ui/floating-utilities';
declare global {
  interface Window {
    cathedralFloatingUtilities: {observeFocusOverlap: typeof observeFocusOverlap};
  }
}
window.cathedralFloatingUtilities = {observeFocusOverlap};
