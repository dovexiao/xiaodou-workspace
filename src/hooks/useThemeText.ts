import { useMemo } from 'react';
import { useResponsiveSize } from './useResponsiveSize';

// 字号标准定义（基于标准屏幕宽度 375px）
// 包含 fontSize 和 lineHeight
export const TEXT_SIZE_STANDARDS = {
    xs: {
        fontSize: 10,      // 超小号
        lineHeight: 14,    // 行高
    },
    sm: {
        fontSize: 12,      // 小号
        lineHeight: 16,    // 行高
    },
    base: {
        fontSize: 14,      // 基础号
        lineHeight: 20,    // 行高
    },
    md: {
        fontSize: 16,      // 中号
        lineHeight: 24,    // 行高
    },
    lg: {
        fontSize: 18,      // 大号
        lineHeight: 26,    // 行高
    },
    xl: {
        fontSize: 20,      // 超大号
        lineHeight: 28,    // 行高
    },
    '2xl': {
        fontSize: 24,      // 2倍超大号
        lineHeight: 32,    // 行高
    },
    '3xl': {
        fontSize: 30,      // 3倍超大号
        lineHeight: 40,    // 行高
    },
    '4xl': {
        fontSize: 36,      // 4倍超大号
        lineHeight: 48,    // 行高
    },
    '5xl': {
        fontSize: 48,      // 5倍超大号
        lineHeight: 64,    // 行高
    },
} as const;

// 文本尺寸版本类型
export type TextSizeVariant = keyof typeof TEXT_SIZE_STANDARDS;

// 字体颜色标准定义（深主题）
export const TEXT_COLOR_STANDARDS = {
    primary: '#FFFFFF',      // 主色（白色）
    secondary: '#B3B3B3',    // 次要色（浅灰）
    tertiary: '#808080',     // 第三色（中灰）
    disabled: '#4D4D4D',     // 禁用色（深灰）
    error: '#FF4444',        // 错误色（红色）
    warning: '#FFAA00',      // 警告色（橙色）
    success: '#00CC66',      // 成功色（绿色）
    info: '#0099FF',         // 信息色（蓝色）
} as const;

// 字体颜色版本类型
export type TextColorVariant = keyof typeof TEXT_COLOR_STANDARDS;

// 字号样式对象类型
export type FontSizeStyles = {
    [K in TextSizeVariant]: { fontSize: number; lineHeight: number } & { value: number };
};

// 字体颜色样式对象类型
export type FontColorStyles = {
    [K in TextColorVariant]: { color: string } & { value: string };
};

export type ThemeTextStyleProp = {
    fontSize: FontSizeStyles;
    fontColor: FontColorStyles;
}

/**
 * 主题文本样式 Hook
 * 负责定义文本相关样式标准，根据标准屏幕宽度 375px 创建多版文本样式
 * 使用 useResponsiveSize 的 adaptValue 进行尺寸适配
 * @returns 文本样式对象, 目前包括 字号样式对象
 */
export const useThemeText = (): ThemeTextStyleProp => {
    const { adaptValue } = useResponsiveSize();

    // 使用 useMemo 缓存计算结果，避免每次渲染都重新计算
    const fontSizeStyles = useMemo(() => {
        const styles: FontSizeStyles = {} as FontSizeStyles;

        // 遍历所有文本尺寸版本，使用 adaptValue 进行适配
        (Object.keys(TEXT_SIZE_STANDARDS) as TextSizeVariant[]).forEach((variant) => {
            const standard = TEXT_SIZE_STANDARDS[variant];
            const adaptedFontSize = adaptValue(standard.fontSize, true); // 默认扣除 insets
            const adaptedLineHeight = adaptValue(standard.lineHeight, true); // 默认扣除 insets

            styles[variant] = {
                fontSize: adaptedFontSize,
                lineHeight: adaptedLineHeight,
                value: adaptedFontSize,
            };
        });

        return styles;
    }, [adaptValue]);

    // 字体颜色样式（深主题）
    const fontColorStyles = useMemo(() => {
        const styles: FontColorStyles = {} as FontColorStyles;

        // 遍历所有颜色版本
        (Object.keys(TEXT_COLOR_STANDARDS) as TextColorVariant[]).forEach((variant) => {
            const color = TEXT_COLOR_STANDARDS[variant];
            styles[variant] = { color, value: color };
        });

        return styles;
    }, []);

    return {
        fontSize: fontSizeStyles,
        fontColor: fontColorStyles,
    };
};

