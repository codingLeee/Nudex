import path from 'path'

import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import svgr from 'vite-plugin-svgr'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import sitemap from 'vite-plugin-sitemap'

import blogs from './public/blogs.json'
import { generateSlug } from './src/utils/commonUtil'

const blogRoutes = blogs.map((blog) => `/blog/${generateSlug(blog)}`)

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const baseUrl = env.VITE_BASE_URL

  return {
    plugins: [
      react(),
      svgr({ include: '**/*.svg' }),
      createSvgIconsPlugin({
        iconDirs: [path.resolve(process.cwd(), 'src/components/public/icon/svg')],
        symbolId: 'icon-[dir]-[name]',
      }),
      sitemap({
        hostname: baseUrl,
        exclude: ['/403'],
        extensions: [''], // disable auto detect
        dynamicRoutes: [
          '/market',
          '/trade/:symbol',
          '/blog',
          ...blogRoutes,
          '/learn',
          '/learn/detail',
          '/notification',
          '/notification/:id',
          '/referral',
          '/dollar-1-for-1',
          '/trading-odyssey',
          '/galactic-competition',
          '/goat-one-piece',
          '/loyalty',
          '/loyalty/:inviteCode',
          '/referral/:inviteCode',
          '/trading-odyssey/:inviteCode',
          '/t/:media',
          '/terms-of-service',
          '/privacy-policy',
          '/affiliate',
          '/affiliate/join',
          '/affiliate-portal/*',
          '/about/litepaper',
          '/about/nuvox',
        ],
        lastmod: new Date(),
      }),
    ],
    css: {
      postcss: './postcss.config.js',
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
      extensions: ['.js', '.jsx', '.svg', '.ts', '.tsx'],
      mainFields: ['browser', 'module', 'main', 'exports'],
    },
    define: {
      'import.meta.env.VITE_BUILD_TIME': JSON.stringify(Date.now()),
    },
    assetsInclude: ['**/*.otf', '**/*.ttf', '**/*.woff', '**/*.woff2'],
    publicDir: 'public',
  }
})
