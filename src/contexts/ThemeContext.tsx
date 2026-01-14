import React, { createContext, useContext, ReactNode } from 'react';
import { StatusBar, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeText, type FontSizeStyles, type FontColorStyles } from '@hooks/useThemeText';
import { useThemeLayout, type MarginStyles, type PaddingStyles } from '@hooks/useThemeLayout';

// 主题类型定义
export interface Theme {
  backgroundColor: string;
  statusBarStyle: 'light-content' | 'dark-content';
  fontSize: FontSizeStyles;
  fontColor: FontColorStyles;
  margin: MarginStyles;
  padding: PaddingStyles;
}

// Context 类型定义
interface ThemeContextType {
  theme: Theme;
  // 方法暂时不实现，但保留类型定义
  // setTheme?: (theme: Theme) => void;
  // toggleTheme?: () => void;
}

// 创建 Context
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 默认主题配置
const defaultThemeConfig = {
  backgroundColor: '#0F0F11',
  statusBarStyle: 'light-content' as const, // 浅色状态栏
};

// Provider Props
interface ThemeProviderProps {
  children: ReactNode;
}

// Theme Provider 组件
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // 获取文本样式
  const { fontSize, fontColor } = useThemeText();
  // 获取布局样式
  const { margin, padding } = useThemeLayout();

  // 合并主题配置
  const theme: Theme = {
    ...defaultThemeConfig,
    fontSize,
    fontColor,
    margin,
    padding,
  };

  const contextValue: ThemeContextType = {
    theme,
    // 方法暂时不实现
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.backgroundColor }} edges={['top', 'bottom', 'left', 'right']}>
        <StatusBar
          barStyle={theme.statusBarStyle}
          backgroundColor={Platform.OS === 'android' ? theme.backgroundColor : undefined}
          translucent={Platform.OS === 'android'}
        />
        {children}
      </SafeAreaView>
    </ThemeContext.Provider>
  );
};

// Hook 用于在组件中使用主题
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

