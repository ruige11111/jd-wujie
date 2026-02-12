import styles from './index.less'
import classNames from 'classnames'
import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

// 打印当前路由路径的函数
const printCurrentPath = (location) => {
  console.log('当前路由路径:', location.pathname)
  console.log('完整路由信息:', {
    pathname: location.pathname,
    search: location.search,
    hash: location.hash,
    state: location.state,
  })
}

const getDots = () => {
  const jaq = window.jaq || []
  jaq.push(['account', 'JA2025_125713'])
  jaq.push(['domain', 'jd.com'])
  window.jaq = jaq
  ;(function () {
    const ja = document.createElement('script')
    ja.type = 'text/javascript'
    ja.async = true
    ja.src = '//wl.jd.com/joya.js'
    const s = document.getElementsByTagName('script')[0]
    s.parentNode.insertBefore(ja, s)
  })()
}

function App(props) {
  const location = useLocation()

  useEffect(() => {
    // 打印当前路径
    printCurrentPath(location)
    getDots()
  }, [location])

  return (
    <div className={classNames(styles.layout)}>
      <div className={classNames(styles.layoutcontent)}>
        <Outlet></Outlet>
      </div>
    </div>
  )
}

export default App
