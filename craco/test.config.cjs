const webpack = require('webpack');
const baseConfig = require('./base.config.cjs');
// const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

const mergeResult = {
  plugins: [...(baseConfig.plugins || [])],
  webpack: {
    alias: baseConfig.webpack.alias,
    configure: (webpackConfig) => {
      // return baseConfig.webpack.configure(webpackConfig, '//oxygen.jd.com/mcp/')
      return baseConfig.webpack.configure(webpackConfig, '/')
    },
    plugins: [
      new webpack.DefinePlugin({
        'process.env.APP_API_URL': JSON.stringify('//api.jdtest.net'),
        'process.env.APP_ENV': JSON.stringify('production'),
        'process.env.WORKFLOW_URL': JSON.stringify('http://workflows.jdtest.net'),
        'process.env.MCP_URL': JSON.stringify('https://test-oxygen-mcp.jdtest.net/mcp/hub'),
        'process.env.SSO_BASE_URL': JSON.stringify('https://ssa.jdtest.net'),
        'process.env.EVAL_URL': JSON.stringify('http://oxygen-label-test.jdtest.net'),
      }),
      // new BundleAnalyzerPlugin({
      //   analyzerMode: 'server',      // 启动本地服务查看报告
      //   openAnalyzer: true,          // 自动打开浏览器
      //   reportFilename: 'report.html',
      //   defaultSizes: 'gzip',        // 显示 gzip 后体积（更真实）
      // })
    ],
  },
}
module.exports = mergeResult