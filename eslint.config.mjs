import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      'id-length': ['warn', { min: 2, exceptions: ['i', 'j', 'x', 'y', '_'] }],
      'no-nested-ternary': 'warn',
      // a number in the code gets a name that says what it is
      '@typescript-eslint/no-magic-numbers': [
        'warn',
        {
          ignore: [-1, 0, 1, 2, 100],
          ignoreArrayIndexes: true,
          ignoreDefaultValues: true,
          ignoreNumericLiteralTypes: true,
          ignoreTypeIndexes: true,
          ignoreEnums: true,
          ignoreReadonlyClassProperties: true,
          detectObjects: false,
        },
      ],
    },
  },
  // the mac writes ._ files next to everything on the exfat ssd, they are junk
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', '**/._*']),
])

export default eslintConfig
