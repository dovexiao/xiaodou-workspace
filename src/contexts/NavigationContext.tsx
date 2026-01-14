import React, { ReactNode } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@gtypes/navigation';
import Home from '@pages/home';
import Test from '@pages/test';

// 创建堆栈导航器
const Stack = createNativeStackNavigator<RootStackParamList>();

// Navigation Provider Props
interface NavigationProviderProps {
  children?: ReactNode;
}

/**
 * 导航 Context Provider
 * 使用 @react-navigation/native-stack 创建堆栈式导航结构
 */
export const NavigationProvider: React.FC<NavigationProviderProps> = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false, // 可以根据需要显示/隐藏头部
        }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Test" component={Test} />
        {/* 后续可以添加更多页面 */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

