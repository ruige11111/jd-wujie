const path = require('path')
const fs = require('fs')
const baseConfig = require('./base.config.cjs')
const webpack = require('webpack')

const cracoConfig = {
  devServer: {
    host: '0.0.0.0',
    historyApiFallback: true,
    allowedHosts: 'all', // 允许所有主机（开发环境）
    // 或者使用数组形式添加特定域名：
    // allowedHosts: ['localhost', 'xx.jd.com', '127.0.0.1', '.jd.com'],
    hot: true,
    port: 8080,
    client: {
      // overlay: {
      //   errors: false, // 禁用错误覆盖层
      //   warnings: false, // 禁用警告覆盖层
      // },
      overlay: false,
      // webSocketURL: 'auto://0.0.0.0:0/ws',
    },
    proxy: {
      '/api': {
        // target: 'https://beta-api.m.jd.com',
        // target: 'https://api.m.jd.com',
        target: 'https://api.jdtest.net',
        changeOrigin: true,
        pathRewrite: { '^/api/': '/api' },
      },
    },
  },
  plugins: [...(baseConfig.plugins || [])],
  webpack: {
    plugins: [
      new webpack.DefinePlugin({
        'process.env.APP_API_URL': JSON.stringify('/api'),
        'process.env.APP_ENV': JSON.stringify('dev'),
        'process.env.KB_URL': JSON.stringify('http://xx.jd.com:8000/kb/knowledge'),
        'process.env.WORKFLOW_URL': JSON.stringify('http://workflows.jdtest.net'),
        'process.env.MCP_URL': JSON.stringify('https://test-oxygen-mcp.jdtest.net/mcp/hub'),
        'process.env.SSO_BASE_URL': JSON.stringify('https://ssa.jdtest.net'),
        'process.env.EVAL_URL': JSON.stringify('http://xx.jdtest.net:8000'),
      }),
    ],
    alias: baseConfig.webpack.alias,
    configure: (webpackConfig) => {
      // 忽略 source map 警告
      webpackConfig.ignoreWarnings = [/Failed to parse source map/, /source map/i]

      return baseConfig.webpack.configure(webpackConfig, '/')
    },
  },
}

module.exports = cracoConfig
