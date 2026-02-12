const CracoLessPlugin = require('craco-less')
const path = require('path')
const { name } = require('../package.json')
const crypto = require('crypto')

module.exports = {
  plugins: [
    {
      plugin: CracoLessPlugin,
      options: {
        cssLoaderOptions: {
          modules: {
            localIdentName: '[local]_[hash:base64:5]',
            getLocalIdent: (context, _, localName) => {
              const filePath = context.resourcePath
              const hash = crypto
                .createHash('md5')
                .update(filePath + localName)
                .digest('base64')
                .substr(0, 5)
              return `Oxygen-${localName}-${hash}`
            },
          },
        },
        lessLoaderOptions: {
          lessOptions: {
            javascriptEnabled: true,
          },
          sourceMap: true, // 始终启用 sourceMap 以支持 resolve-url-loader
        },
      },
    },
  ],
  webpack: {
    alias: {
      '@': path.resolve(__dirname, '../src'),
    },
    configure: (webpackConfig, publicPath) => {
      const oneOf = webpackConfig.module.rules.find((rule) => rule.oneOf).oneOf
      const lessRule = oneOf.find((rule) => rule.test && rule.test.toString().includes('less'))

      if (lessRule) {
        lessRule.test = /\.less$/
        lessRule.exclude = /\.module\.less$/
      }

      // 禁用 ESLint loader 以避免插件冲突
      const eslintRuleIndex = oneOf.findIndex(
        (rule) =>
          rule.use &&
          rule.use.some &&
          rule.use.some((use) => use && use.loader && use.loader.includes('eslint-loader')),
      )
      if (eslintRuleIndex !== -1) {
        oneOf.splice(eslintRuleIndex, 1)
      }

      // 禁用 ESLint Webpack Plugin 以避免插件冲突
      if (webpackConfig.plugins) {
        webpackConfig.plugins = webpackConfig.plugins.filter(
          (plugin) => !(plugin.constructor && plugin.constructor.name === 'ESLintWebpackPlugin'),
        )
      }

      webpackConfig.output = {
        ...webpackConfig.output,
        path: path.resolve(__dirname, '../build/'),
        filename: '[name].js',
        // 微前端配置
        library: `${name}-[name]`,
        libraryTarget: 'umd',
        chunkLoadingGlobal: `webpackJsonp_${name}`,
        publicPath,
      }
      // 配置 source-map 以修复 resolve-url-loader 警告
      if (process.env.NODE_ENV === 'production') {
        // 生产环境使用 source-map 但不在最终输出中包含（hidden-source-map）
        // 这样 resolve-url-loader 可以使用，但不会增加最终包体积
        webpackConfig.devtool = 'hidden-source-map'
      } else {
        // 开发环境启用 source-map 以支持 resolve-url-loader
        webpackConfig.devtool = 'eval-source-map'
      }

      // 确保 monaco-editor 被正确打包
      webpackConfig.module.rules.push({
        test: /\.js$/,
        include: /node_modules[/\\]monaco-editor/,
        sideEffects: false,
      })

      return webpackConfig
    },
  },
}
