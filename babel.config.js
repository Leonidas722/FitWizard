// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Optional: keep if you want '@' alias later
      ['module-resolver', {
        extensions: ['.tsx', '.ts', '.js', '.json'],
        alias: { '@': './src' },
      }],
      // IMPORTANT: Do NOT include 'react-native-reanimated/plugin' on SDK 54.
      // If/when you use Reanimated, use: 'react-native-worklets/plugin'
    ],
  };
};
