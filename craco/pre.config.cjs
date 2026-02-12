const { merge } = require('webpack-merge');
const webpack = require('webpack');
const baseConfig = require('./base.config.cjs');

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
        'process.env.APP_API_URL': JSON.stringify('//beta-api.m.jd.com'),
        'process.env.APP_ENV': JSON.stringify('preview'),
        'process.env.KB_URL': JSON.stringify('http://pre-oxygen-kb.jd.com/kb/knowledge'),
        'process.env.WORKFLOW_URL': JSON.stringify('http://oxygenflow-pre.jd.com'),
        'process.env.MCP_URL': JSON.stringify('https://pre-mcp-man.jd.com/mcp/hub'),
        'process.env.SSO_BASE_URL': JSON.stringify('http://ssa.jd.com'),
        'process.env.EVAL_URL': JSON.stringify('http://pre-oxygen-label.jd.com/'),
      }),
    ],
  },
}
module.exports = mergeResult