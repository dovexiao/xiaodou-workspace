import { useMemo, useCallback } from 'react';
import { useWindowDimensions, StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// 设计稿尺寸
const DESIGN_WIDTH_PORTRAIT = 375; // 竖屏宽度
const DESIGN_HEIGHT_PORTRAIT = 812; // 竖屏高度
const DESIGN_WIDTH_LANDSCAPE = 812; // 横屏宽度
const DESIGN_HEIGHT_LANDSCAPE = 375; // 横屏高度

const DESIGN_PORTRAIT = {
  width: DESIGN_WIDTH_PORTRAIT,
  height: DESIGN_HEIGHT_PORTRAIT,
};

const DESIGN_LANDSCAPE = {
  width: DESIGN_WIDTH_LANDSCAPE,
  height: DESIGN_HEIGHT_LANDSCAPE,
};

// 尺寸类型的样式属性列表
const SIZE_PROPERTIES = [
  // Padding
  'padding',
  'paddingTop',
  'paddingBottom',
  'paddingLeft',
  'paddingRight',
  'paddingHorizontal',
  'paddingVertical',
  // Margin
  'margin',
  'marginTop',
  'marginBottom',
  'marginLeft',
  'marginRight',
  'marginHorizontal',
  'marginVertical',
  // Size
  'width',
  'height',
  'minWidth',
  'maxWidth',
  'minHeight',
  'maxHeight',
  // Font
  'fontSize',
  'lineHeight',
  "letterSpacing",
  // Border
  'borderWidth',
  'borderTopWidth',
  'borderBottomWidth',
  'borderLeftWidth',
  'borderRightWidth',
  'borderRadius',
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomLeftRadius",
  "borderBottomRightRadius",
  // Position
  'top',
  'bottom',
  'left',
  'right',
  // Gap (if supported)
  'gap',
  "rowGap",
  "columnGap",
  // Shadow
  'shadowRadius',
  'shadowOffset',
  'elevation', // Android shadow
] as const;

type SizeProperty = typeof SIZE_PROPERTIES[number];

// 判断是否为尺寸属性
const isSizeProperty = (key: string): key is SizeProperty => {
  return SIZE_PROPERTIES.includes(key as SizeProperty);
};

// 判断值是否为数字（尺寸值）
const isNumericValue = (value: unknown): value is number => {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
};

// 判断是否为阴影偏移对象
const isShadowOffset = (value: unknown): value is { width: number; height: number } => {
  return (
    typeof value === 'object' &&
    value !== null &&
    'width' in value &&
    'height' in value &&
    isNumericValue((value as any).width) &&
    isNumericValue((value as any).height)
  );
};

// 样式表类型
type StyleSheetObject = {
  [key: string]: ViewStyle | TextStyle | ImageStyle;
};

/**
 * 尺寸适配 Hook
 * 根据设计稿尺寸和屏幕尺寸自动适配样式表中的尺寸值
 */
export const useResponsiveSize = () => {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // 计算可用尺寸（扣除安全区域）
  const availableWidth = windowWidth - insets.left - insets.right;
  const availableHeight = windowHeight - insets.top - insets.bottom;

  // 判断屏幕方向
  const isLandscape = windowWidth > windowHeight;

  /**
   * 计算缩放比例的工具函数
   */
  const getScale = useCallback(
    (excludeInsets: boolean): number => {
      // 确定使用的尺寸
      const usedWidth = excludeInsets ? availableWidth : windowWidth;
      const usedHeight = excludeInsets ? availableHeight : windowHeight;

      // 计算缩放比例
      // 竖屏：使用宽度比例
      // 横屏：使用高度比例
      return isLandscape
        ? usedHeight / DESIGN_LANDSCAPE.height
        : usedWidth / DESIGN_PORTRAIT.width;
    },
    [availableWidth, availableHeight, windowWidth, windowHeight, isLandscape]
  );

  /**
   * 单个数值尺寸适配方法
   * @param value - 需要适配的数值（设计稿尺寸）
   * @param excludeInsets - 是否扣除安全区域，默认为 true
   * @returns 适配后的数值
   */
  const adaptValue = useCallback(
    (value: number, excludeInsets: boolean = true): number => {
      const scale = getScale(excludeInsets);
      return value * scale;
    },
    [getScale]
  );

  /**
   * 重建样式表，适配尺寸
   * @param styles - StyleSheet 创建的样式表对象
   * @param excludeInsets - 是否扣除安全区域，默认为 true
   * @returns 适配后的样式表对象
   */
  const rebuildStyles = useCallback(
    (styles: StyleSheetObject, excludeInsets: boolean = true): StyleSheetObject => {
      const adaptedStyles: StyleSheetObject = {};

      // 遍历样式表中的每个样式
      Object.keys(styles).forEach((key) => {
        const originalStyle = styles[key];
        const adaptedStyle: ViewStyle | TextStyle | ImageStyle = {};

        // 遍历样式对象的每个属性
        Object.keys(originalStyle).forEach((propKey) => {
          const value = originalStyle[propKey as keyof typeof originalStyle];

          // 处理阴影偏移对象（特殊处理）
          if (propKey === 'shadowOffset' && isShadowOffset(value)) {
            (adaptedStyle as any)[propKey] = {
              width: adaptValue(value.width, excludeInsets),
              height: adaptValue(value.height, excludeInsets),
            };
          }
          // 如果是尺寸属性且值为数字，则进行适配
          else if (isSizeProperty(propKey) && isNumericValue(value)) {
            // 使用 adaptValue 方法进行适配
            const adaptedValue = adaptValue(value, excludeInsets);
            (adaptedStyle as any)[propKey] = adaptedValue;
          } else {
            // 非尺寸属性或非数字值，直接复制
            (adaptedStyle as any)[propKey] = value;
          }
        });

        adaptedStyles[key] = adaptedStyle;
      });

      return adaptedStyles;
    },
    [adaptValue]
  );

  return { rebuildStyles, adaptValue };
};

