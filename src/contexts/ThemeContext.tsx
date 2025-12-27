import React, { createContext, useContext, ReactNode } from 'react';
import { StatusBar, Platform } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// 主题类型定义
export interface Theme {
  backgroundColor: string;
  statusBarStyle: 'light-content' | 'dark-content';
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

// 默认主题（写死）
const defaultTheme: Theme = {
  backgroundColor: '#000000', // 黑色背景
  statusBarStyle: 'light-content', // 浅色状态栏
};

// Provider Props
interface ThemeProviderProps {
  children: ReactNode;
}

// Theme Provider 组件
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // 状态暂时不实现，使用默认主题
  const theme = defaultTheme;

  const contextValue: ThemeContextType = {
    theme,
    // 方法暂时不实现
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.backgroundColor }} edges={['top', 'bottom', 'left', 'right']}>
          <StatusBar
            barStyle={theme.statusBarStyle}
            backgroundColor={Platform.OS === 'android' ? theme.backgroundColor : undefined}
            translucent={Platform.OS === 'android'}
          />
          {children}
        </SafeAreaView>
      </SafeAreaProvider>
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

