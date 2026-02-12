import React, { useState, useEffect } from 'react'
import { Menu } from 'antd'

import styles from './index.less'
import { Link, useLocation } from 'react-router-dom'
import { Persion } from '@jd/mcp-ui-components'
import { useAtom } from 'jotai'
import { userInfoAtom } from '@/store/common.js'
const items = [
  {
    label: <Link to="/">首页</Link>,
    key: 'index',
  },
  {
    label: <Link to="/work/agent">工作台</Link>,
    key: 'work',
  },
  {
    label: <Link to="/grayscale">灰度策略</Link>,
    key: 'grayscale',
  },
]

function Header() {
  const location = useLocation()
  const { pathname } = location
  const [current, setCurrent] = useState('index')
  const [userInfoStore] = useAtom(userInfoAtom)

  useEffect(() => {
    const pathReg = /\/([^\/]+)/i
    let key = 'index'

    if (pathReg.test(pathname)) {
      key = RegExp.$1
    }
    setCurrent(key)
  }, [pathname])

  return (
    <div className={styles.header}>
      <div className={styles['header-wrapper']}>
        <Menu selectedKeys={[current]} mode="horizontal" items={items} />
        <Persion userInfo={userInfoStore}></Persion>
      </div>
    </div>
  )
}

export default Header
