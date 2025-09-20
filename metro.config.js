// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// keep dev-only tools out of the app bundle
config.resolver.blockList = [
  /(^|\/)node_modules\/(?:eslint|@eslint|@humanwhocodes)(\/|$)/,
  /(^|\/)node_modules\/ajv(?:[-/]|$)/
];

module.exports = config;
