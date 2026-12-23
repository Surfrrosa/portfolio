import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'

const config = [
  ...nextVitals,
  ...nextTypescript,
  // The sidebar sets state on mount on purpose (entrance animation, first-visit drawer).
  { rules: { 'react-hooks/set-state-in-effect': 'warn' } },
  {
    ignores: ['.next/**', 'next-env.d.ts', 'generate-favicons.js', 'next.config.js', 'tailwind.config.ts'],
  },
]

export default config
