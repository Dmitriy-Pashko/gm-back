/** @type {import('eslint').Linter.Config} */
module.exports = {
  root: true,

  env: {
    node: true,
    es2022: true,
  },

  parser: '@typescript-eslint/parser',

  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },

  plugins: ['@typescript-eslint', 'import', 'promise'],

  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended-requiring-type-checking',
    'plugin:@typescript-eslint/recommended',
    'plugin:import/recommended',
    'plugin:promise/recommended',
    'prettier',
  ],

  rules: {
    // 🔒 Code quality
    'no-console': 'warn',
    'no-debugger': 'error',
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['warn'],

    // 🔄 Async safety
    'promise/always-return': 'off',
    'promise/catch-or-return': 'error',

    // 📦 Imports
    'import/no-cycle': 'error',
    'import/no-unresolved': 'error',
    'import/order': [
      'warn',
      {
        groups: ['builtin', 'external', 'internal'],
        'newlines-between': 'always',
      },
    ],

    // 🧠 Best practices
    eqeqeq: ['error', 'always'],
    curly: ['error', 'all'],

    // 🧹 Style (leave formatting to Prettier)
    semi: ['error', 'always'],
  },

  settings: {
    'import/resolver': {
      node: true,
      typescript: {},
    },
  },
};
