import type { StorybookConfig } from '@storybook/react-vite'
const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.@(ts|tsx|mdx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  staticDirs: ['../public'],
  typescript: { reactDocgen: false },
  async viteFinal(config) {
    return {...config, resolve: {...config.resolve, dedupe: ['react','react-dom','react-router-dom']}}
  },
}
export default config
