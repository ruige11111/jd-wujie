const webpack = require('webpack');
const baseConfig = require('./base.config.cjs');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const TerserPlugin = require('terser-webpack-plugin');
const CompressionWebpackPlugin = require('compression-webpack-plugin');

const mergeResult = {
  plugins: [...(baseConfig.plugins || [])],
  webpack: {
    alias: baseConfig.webpack.alias,
    configure: (webpackConfig) => {
      // return baseConfig.webpack.configure(webpackConfig, '//oxygen.jd.com/mcp/')
      const configured = baseConfig.webpack.configure(webpackConfig, '/');

      // 确保生产环境有 source map 供 resolve-url-loader 使用
      // 但使用 hidden-source-map 不会在最终输出中包含 source map 引用
      configured.devtool = 'hidden-source-map';

      // 增加代码压缩配置  todo  需要服务端nginx设置一下 配置优先返回压缩文件
      const existingMinimizers = (configured.optimization && configured.optimization.minimizer) || [];
      configured.optimization = {
        ...(configured.optimization || {}),
        minimize: true,
        minimizer: [
          // 保留默认的 CssMinimizerPlugin  移除已有的 TerserPlugin 实例并自己定义
          ...existingMinimizers.filter(m => m?.constructor?.name !== 'TerserPlugin'),
          new TerserPlugin({
            extractComments: false,
            terserOptions: {
              compress: {
                drop_console: true,
                drop_debugger: true,
                // 移除生产环境的 log/info/debug
                pure_funcs: ['console.log', 'console.info', 'console.debug'],
              },
              format: {
                comments: false,
              },
              keep_classnames: false,
              keep_fnames: false,
            },
          }),
        ],
      };

      return configured;
    },
    plugins: [
      new webpack.DefinePlugin({
        'process.env.APP_API_URL': JSON.stringify('//api.m.jd.com'),
        'process.env.APP_ENV': JSON.stringify('production'),
        // 'process.env.KB_URL': JSON.stringify('http://oxygen-kb.jd.com/kb/knowledge'),
        // 'process.env.KB_URL': JSON.stringify('http://beta-oxygen-kb.jd.com/kb/knowledge'),
        'process.env.KB_URL': JSON.stringify('https://oxygen-kb.jd.com/kb/knowledge'),
        'process.env.WORKFLOW_URL': JSON.stringify('http://oxygenflow.jd.com'),
        'process.env.MCP_URL': JSON.stringify('https://oxygen-mcp.jd.com/mcp/hub'),
        'process.env.SSO_BASE_URL': JSON.stringify('http://ssa.jd.com'),
        'process.env.EVAL_URL': JSON.stringify('https://oxygen-label.jd.com/'),
      }),
      // 生成 gzip 提供压缩文件
      new CompressionWebpackPlugin({
        algorithm: 'gzip',
        test: /\.(js|css|html|svg|json)$/,
        threshold: 10 * 1024, // 仅对 >10KB 的文件压缩
        minRatio: 0.8,
        deleteOriginalAssets: false,
      }),
      // 通过环境变量按需开启体积分析
      ...(process.env.ANALYZE === 'true'
        ? [
            new BundleAnalyzerPlugin({
              analyzerMode: 'server',
              openAnalyzer: true,
              reportFilename: 'report.html',
              defaultSizes: 'gzip',
            }),
          ]
        : []),
    ],
  },
}
module.exports = mergeResult