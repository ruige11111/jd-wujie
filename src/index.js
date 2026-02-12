import '@/less/base.less'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'jotai'
import App from './App'
// import '@ant-design/v5-patch-for-react-19'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { ConfigProvider as AntdConfigProvider } from 'antd'
import zhCNAntd from 'antd/lib/locale/zh_CN'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import store from './store/index.js'

import { ConfigProvider } from '@jd/jdesign-react'
import zhCN from '@jd/jdesign-react/es/locale/zh_CN'
import '@jd/jdesign-react/dist/jdr.min.css'
import '@/less/jdesign-theme-overrides.less'
import '@jd/jdesign-react-pro/dist/jdesign-pro.min.css'
import microApp from '@/assets/index.min.js'
dayjs.locale('zh-cn')
microApp.start()

// 全局处理运行时错误，仅提示不显示覆盖层
window.addEventListener(
  'error',
  (event) => {
    // 阻止默认的错误覆盖层显示
    event.preventDefault()

    // 忽略 ResizeObserver 循环错误
    if (
      event.message === 'ResizeObserver loop completed with undelivered notifications.' ||
      event.message === 'ResizeObserver loop limit exceeded'
    ) {
      return false
    }

    if (event.message && event.message.includes('Loading chunk')) {
      console.error('Chunk load error detected:', event.message)
      // 可以在这里添加上报逻辑
    } else {
      // 其他运行时错误仅输出到控制台
      console.error('Runtime error:', event.error || event.message)
    }
    return false // 阻止错误冒泡
  },
  true,
)

// 处理未捕获的 Promise 错误（包括 chunk 加载错误）
window.addEventListener('unhandledrejection', (event) => {
  // 阻止默认的错误覆盖层显示
  event.preventDefault()

  if (
    event.reason &&
    (event.reason.name === 'ChunkLoadError' || event.reason.message?.includes('Loading chunk'))
  ) {
    console.error('Unhandled chunk load error:', event.reason)
    // 可以在这里添加重试逻辑或上报
  } else {
    // 其他 Promise 错误仅输出到控制台
    console.error('Unhandled promise rejection:', event.reason)
  }
  return false // 阻止错误冒泡
})

let root = null
function render(props) {
  const { container } = props

  root = ReactDOM.createRoot(
    container ? container.querySelector('#root') : document.querySelector('#root'),
  )
  root.render(
    <Provider store={store}>
      <AntdConfigProvider locale={zhCNAntd}>
        <ConfigProvider locale={zhCN}>
          <App {...props} />
        </ConfigProvider>
      </AntdConfigProvider>
    </Provider>,
  )
}

if (!window.__POWERED_BY_QIANKUN__) {
  render({})
}

export async function bootstrap() {
  console.log('[react16] react app bootstraped')
}

export async function mount(props) {
  // console.log('[react16] props from main framework', props);
  render(props)
}

export async function unmount(props) {
  if (root) {
    root.unmount()
  }
  // ReactDOM.unmountComponentAtNode(
  //   container ? container.querySelector('#root') : document.querySelector('#root')
  // );
}
