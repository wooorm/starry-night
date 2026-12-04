import globals from 'globals'

/** @type {import('xo').FlatXoConfig} */
const xoConfig = [
  {ignores: ['gems/', 'lang/']},
  {
    name: 'default',
    prettier: 'compat',
    rules: {
      'jsdoc/check-indentation': 'off',
      'jsdoc/check-line-alignment': 'off',
      'jsdoc/require-asterisk-prefix': 'off',
      'jsdoc/require-returns-type': 'off',
      'jsdoc/require-yields': 'off',
      'max-depth': 'off',
      'no-bitwise': 'off',
      'no-shadow': 'off',
      'no-template-curly-in-string': 'off',
      'require-unicode-regexp': 'off',
      'unicorn/consistent-boolean-name': 'off',
      'unicorn/no-array-sort': 'off',
      'unicorn/no-break-in-nested-loop': 'off',
      'unicorn/no-immediate-mutation': 'off',
      'unicorn/prefer-at': 'off',
      'unicorn/prefer-continue': 'off',
      'unicorn/prefer-iterator-to-array': 'off',
      'unicorn/prefer-string-raw': 'off',
      'unicorn/prefer-string-replace-all': 'off',
      'unicorn/prefer-ternary': 'off',
      'unicorn/require-array-sort-compare': 'off',
      'unicorn/require-module-specifiers': 'off',
      'unicorn/single-line-block-comment-style': 'off'
    },
    space: true
  },
  {
    languageOptions: {globals: globals.browser},
    files: ['lib/get-oniguruma.default.js']
  },
  {
    files: ['lang/*.js'],
    rules: {
      camelcase: 'off',
      'unicorn/no-thenable': 'off',
      'unicorn/prefer-https': 'off'
    }
  },
  {
    files: ['lang/*.js', 'lib/all.js', 'script/info.js'],
    rules: {
      'max-lines': 'off',
      'unicorn/prefer-unicode-code-point-escapes': 'off'
    }
  },
  {
    files: ['**/*.d.ts'],
    rules: {
      '@typescript-eslint/array-type': [
        'error',
        {
          default: 'generic'
        }
      ],
      '@typescript-eslint/no-restricted-types': 'off',
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface']
    }
  },
  {
    files: ['package.json'],
    rules: {
      'package-json/consistent-path-prefix': 'off',
      'package-json/no-orphan-types': 'off',
      'package-json/no-overrides-in-published-package': 'off',
      'package-json/no-typo-fields': 'off',
      'package-json/prefer-exports': 'off',
      'package-json/require-engines': 'off',
      'package-json/sort-files': 'off',
      'package-json/sort-properties': 'off'
    }
  },
  {
    files: ['script/**/*.js'],
    rules: {
      'no-await-in-loop': 'off',
      'unicorn/prefer-top-level-await': 'off'
    }
  }
]

export default xoConfig
