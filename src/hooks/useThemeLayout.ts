import { useMemo } from 'react';
import { StyleSheet, StatusBar, ViewStyle } from 'react-native';
import { useResponsiveSize } from './useResponsiveSize';

// 命名映射
const PREFIX_MAP = {
    left: 'left',
    right: 'right',
    top: 'top',
    bottom: 'btm',
    horizontal: 'horz',
    vertical: 'vrt',
} as const;

// 间距标准定义（基于标准屏幕宽度 375px）
export const SPACING_STANDARDS = {
    xs: 4,      // 超小间距
    sm: 8,      // 小间距
    md: 12,     // 中间距
    base: 16,   // 基础间距
    lg: 20,     // 大间距
    xl: 24,     // 超大间距
    '2xl': 32,  // 2倍超大间距
    '3xl': 48,  // 3倍超大间距
    '4xl': 64,  // 4倍超大间距
} as const;

// 间距版本类型
export type SpacingVariant = keyof typeof SPACING_STANDARDS;

// 外边距样式对象类型
export type MarginKey = 
    | SpacingVariant
    | `${typeof PREFIX_MAP[keyof typeof PREFIX_MAP]}${Capitalize<SpacingVariant>}`
    | `topBar`;

export type MarginStyles = {
    [K in MarginKey]: ViewStyle & { value: number };
};

// 内边距样式对象类型
type PaddingKey =
    | SpacingVariant
    | `${typeof PREFIX_MAP[keyof typeof PREFIX_MAP]}${Capitalize<SpacingVariant>}`
    | `topBar`;

export type PaddingStyles = {
    [K in PaddingKey]: ViewStyle & { value: number };
};

export type ThemeLayoutStyleProp = {
    margin: MarginStyles; // StyleSheet.NamedStyles<MarginStyles> 最精确, MarginStyles 更简洁;
    padding: PaddingStyles; // StyleSheet.NamedStyles<PaddingStyles> 最精确, PaddingStyles 更简洁;
}

/**
 * 创建布局样式对象的辅助函数
 * @param styleType - 样式类型：'margin' 或 'padding'
 * @param adaptValue - 尺寸适配函数
 * @param prefixCapitalized - 前缀大写映射对象
 * @returns 样式对象
 */
const createLayoutStyles = (
    styleType: 'margin' | 'padding',
    adaptValue: (value: number, excludeInsets?: boolean) => number,
    prefixCapitalized: Record<keyof typeof PREFIX_MAP, { prefix: string; capitalized: string }>
): MarginStyles | PaddingStyles => {
    return Object.assign({
        topBar: {
            [`${styleType}Top`]: StatusBar.currentHeight ?? 0,
            value: StatusBar.currentHeight ?? 0,
        },
    }, Object.entries(SPACING_STANDARDS).reduce((acc, [key, value]) => {
        const adaptedValue = adaptValue(value, true); // 默认扣除 insets
        const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
        return Object.assign(acc, Object.assign({
            [`${key}`]: {
                [styleType]: adaptedValue,
                value: adaptedValue,
            },
        }, Object.entries(PREFIX_MAP).reduce((prefixAcc, [prefixKey, prefixValue]) => {
            const capitalizedPrefixKey = prefixCapitalized[prefixKey as keyof typeof PREFIX_MAP].capitalized;
            return Object.assign(prefixAcc, {
                [`${prefixValue}${capitalizedKey}`]: {
                    [`${styleType}${capitalizedPrefixKey}`]: adaptedValue,
                    value: adaptedValue,
                },
            });
        }, {} as MarginStyles | PaddingStyles)));
    }, {} as MarginStyles | PaddingStyles));
};

/**
 * 主题布局样式 Hook
 * 负责定义布局相关样式标准（外边距、内边距），根据标准屏幕宽度 375px 创建多版间距样式
 * 使用 useResponsiveSize 的 adaptValue 进行尺寸适配
 * @returns 布局样式对象，包括外边距和内边距样式对象
 */
export const useThemeLayout = (): ThemeLayoutStyleProp => {
    const { adaptValue } = useResponsiveSize();

    const PREFIX_CAPITALIZED = useMemo(() => Object.fromEntries(
        Object.entries(PREFIX_MAP).map(([key, value]) => [
            key,
            {
                prefix: value,
                capitalized: key.charAt(0).toUpperCase() + key.slice(1),
            },
        ])
    ) as Record<keyof typeof PREFIX_MAP, { prefix: string; capitalized: string }>, []);

    // 使用 useMemo 缓存计算结果，避免每次渲染都重新计算
    const marginStyles = useMemo(() => {
        return StyleSheet.create(
            createLayoutStyles('margin', adaptValue, PREFIX_CAPITALIZED) as MarginStyles
        );
    }, [adaptValue, PREFIX_CAPITALIZED]);

    // 使用 useMemo 缓存计算结果，避免每次渲染都重新计算
    const paddingStyles = useMemo(() => {
        return StyleSheet.create(
            createLayoutStyles('padding', adaptValue, PREFIX_CAPITALIZED) as PaddingStyles
        );
    }, [adaptValue, PREFIX_CAPITALIZED]);

    return {
        margin: marginStyles,
        padding: paddingStyles,
    };
};
