module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@components': './src/components',
          '@contexts': './src/contexts',
          '@stores': './src/stores',
          '@assets': './src/assets',
          '@services': './src/services',
          '@gtypes': './src/gtypes',
          '@hooks': './src/hooks',
          '@pages': './src/pages',
          '@envs': './src/envs',
          '@utils': './src/utils',
        },
      },
    ],
    'react-native-reanimated/plugin',
  ],
};
