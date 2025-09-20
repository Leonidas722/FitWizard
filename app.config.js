// app.config.js
// (Optional) Load .env during local dev. Safe if dotenv isn't installed.
try {
  require('dotenv').config();
} catch (_) {}

module.exports = () => ({
  name: 'FitWizard',
  slug: 'fitwizard',
  scheme: 'fitwizard',
  version: '1.0.0',
  orientation: 'portrait',
  platforms: ['ios', 'android', 'web'],

  ios: {
    bundleIdentifier: 'com.leonidas999.fitwizard',
    supportsTablet: true,
    infoPlist: {
      NSUserNotificationUsageDescription:
        'We use notifications for workout/weight reminders.',
    },
  },

  android: {
    package: 'com.leonidas999.fitwizard',
    permissions: ['NOTIFICATIONS'],
  },

  web: {
    bundler: 'metro',
  },

  assetBundlePatterns: ['**/*'],

  plugins: [
    [
      'expo-notifications',
      {
        icon: './assets/notification-icon.png', // add a small monochrome icon (96x96 recommended)
        color: '#2563eb',
        mode: 'production',
      },
    ],
  ],
});
