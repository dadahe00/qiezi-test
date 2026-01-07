import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import prettierConfig from 'eslint-config-prettier'

export default tseslint.config(
  // 1. 应用推荐的基础规则
  js.configs.recommended,
  // 2. 应用TypeScript推荐规则
  ...tseslint.configs.recommended,
  // 3. 应用React Hooks和Refresh的规则
  {
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': 'warn',
    },
  },
  // 4. 设置全局变量和环境
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.es2020,
      },
    },
  },
  // 5. 关键：禁用所有与 Prettier 冲突的规则，这行必须放在最后[citation:10]
  prettierConfig,
  // 6. (可选) 忽略特定文件或目录
  {
    ignores: ['dist', 'node_modules', '**/*.config.*'],
  }
)