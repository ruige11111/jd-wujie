import React, { useState } from 'react'
import { Layout } from 'antd'
import styles from './index.less'
import classNames from 'classnames'
import SideMenu from '../components/SideMenu/index.js'
import AppTable from '../components/AppTable/index.js'
import CreateDrawer from '../../Create'

const { Content } = Layout

const Work = () => {
  const [activeTab, setActiveTab] = useState('all')
  const [createDrawerVisible, setCreateDrawerVisible] = useState(false)

  // 打开创建抽屉
  const showCreateDrawer = () => {
    setCreateDrawerVisible(true)
  }

  // 关闭创建抽屉
  const closeCreateDrawer = () => {
    setCreateDrawerVisible(false)
  }

  // 标签页配置
  const tabItems = [
    {
      key: 'all',
      label: '全部',
    },
    {
      key: 'created',
      label: '已创建',
    },
    {
      key: 'applied',
      label: '已申请',
    },
  ]

  return (
    <Layout className={styles.workLayout}>
      <SideMenu />
      <Content className={styles.content}>
        <div className={styles.header}>
          <div className={styles.title}>Agent应用开发</div>
          <div className={styles.tabsContainer}>
            <div className={styles.tabsWrapper}>
              {tabItems.map((item) => (
                <div
                  key={item.key}
                  className={classNames(styles.tabItem, {
                    [styles.activeTab]: activeTab === item.key,
                  })}
                  onClick={() => setActiveTab(item.key)}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        <AppTable onCreateApp={showCreateDrawer} />

        {/* 创建应用抽屉 */}
        <CreateDrawer visible={createDrawerVisible} onClose={closeCreateDrawer} />
      </Content>
    </Layout>
  )
}

export default Work
