import vue from 'eslint-plugin-vue'
import tsPlugin from '@typescript-eslint/eslint-plugin'

export default [
  {
    ignores: ['**/*.test.ts', '**/*.test.tsx', '**/*.spec.ts', '**/*.spec.tsx'],
  },
  {
    files: ['**/*.{js,ts,vue,jsx,tsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    plugins: {
      vue,
      '@typescript-eslint': tsPlugin,
    },
    extends: [
      'plugin:vue/vue3-essential',
      'plugin:@typescript-eslint/recommended',
      '@vue/eslint-config-typescript',
      'plugin:prettier/recommended',
    ],
    rules: {
      'vue/multi-word-component-names': [
        'error',
        { ignores: ['App', 'router-view', 'router-link'] },
      ],
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    },
  },
]
