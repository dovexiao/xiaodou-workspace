import Config from 'react-native-config';

/**
 * 环境配置类型定义
 */
export interface EnvConfig {
  API_URL: string;
  API_TIMEOUT: string;
  APP_NAME: string;
  APP_VERSION: string;
  ENV: string;
}

/**
 * 环境配置对象
 * 从 .env 文件加载配置
 */
export const envConfig: EnvConfig = {
  API_URL: Config.API_URL || 'https://api.example.com',
  API_TIMEOUT: Config.API_TIMEOUT || '30000',
  APP_NAME: Config.APP_NAME || 'XDKJ',
  APP_VERSION: Config.APP_VERSION || '0.0.1',
  ENV: Config.ENV || 'development',
};

/**
 * 判断是否为开发环境
 */
export const isDevelopment = (): boolean => {
  return envConfig.ENV === 'development';
};

/**
 * 判断是否为生产环境
 */
export const isProduction = (): boolean => {
  return envConfig.ENV === 'production';
};

/**
 * 获取 API 超时时间（毫秒）
 */
export const getApiTimeout = (): number => {
  return parseInt(envConfig.API_TIMEOUT, 10);
};

