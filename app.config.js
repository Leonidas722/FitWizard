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

  jsEngine: 'hermes', // ✅ ensure Hermes is always used (needed for MMKV)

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
        icon: './assets/notification-icon.png', // 96x96 monochrome recommended
        color: '#2563eb',
        mode: 'production',
      },
    ],
  ],

  extra: {
    eas: {
      projectId: 'ed6a6e44-181a-4c27-a26c-99c51bd5045a', // ✅ link to your EAS project
    },
  },
});
