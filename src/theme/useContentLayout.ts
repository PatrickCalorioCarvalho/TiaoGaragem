import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MAX_CONTENT_WIDTH = 720;
const BASE_PADDING = 16;

/**
 * Keeps content readable on wide or landscape screens (tablets, gaming handhelds):
 * centers it with a max width and respects horizontal safe-area insets.
 */
export function useContentLayout(basePadding = BASE_PADDING) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const centering = Math.max(0, (width - MAX_CONTENT_WIDTH) / 2);
  const left = Math.max(basePadding, centering, insets.left + basePadding);
  const right = Math.max(basePadding, centering, insets.right + basePadding);
  return {
    padding: { paddingLeft: left, paddingRight: right },
    width,
    isWide: width >= 600,
    gridColumns: Math.max(2, Math.min(4, Math.floor(width / 200))),
  };
}
