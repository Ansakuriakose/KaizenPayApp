import {useMemo} from 'react';
import {useWindowDimensions} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

export const FIGMA_FRAME = {width: 402, height: 874};

export function useResponsive() {
  const {width, height} = useWindowDimensions();
  const insets = useSafeAreaInsets();

  return useMemo(() => {
    const contentHeight = height - insets.top - insets.bottom;
    const scale = Math.min(width / FIGMA_FRAME.width, contentHeight / FIGMA_FRAME.height);
    const clampedScale = Math.min(Math.max(scale, 0.82), 1.12);

    const rs = (size: number) => Math.round(size * clampedScale);

    return {
      width,
      height,
      contentHeight,
      insets,
      scale: clampedScale,
      rs,
      horizontalPadding: rs(16),
    };
  }, [width, height, insets.top, insets.bottom]);
}
