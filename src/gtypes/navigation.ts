/**
 * 导航参数类型定义
 */

// Root 导航栈参数类型
export type RootStackParamList = {
  Test: undefined;
  // 后续可以添加更多页面
  // Home: undefined;
  // Details: { itemId: number };
};

// 声明全局导航类型（用于 useNavigation hook）
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

