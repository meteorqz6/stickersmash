// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    rules: {
      'quotes':['error', 'single', { avoidEscape: true, allowTemplateLiterals: true }],
    },
    ignores: ['dist/*'],
  },
]);
