import React, { useEffect } from 'react'
import WujieReact from 'wujie-react'
import styles from './index.less'
import { selectedSpaceAtom } from '@/store/common.js'
import { useAtom } from 'jotai';

const { destroyApp } = WujieReact
const MCP = () => {
  const kbURL = process.env.KB_URL
  const [selectedSpace] = useAtom(selectedSpaceAtom)

  if (!kbURL) {
    return (
      <div className={styles.mcp}>
        <div className={styles.mcpContainer}>
          <h1 className={styles.title}>知识库 管理</h1>
          <p className={styles.subtitle}>环境配置未找到</p>
        </div>
      </div>
    )
  }
  // 组件卸载时销毁无界子应用，避免遗留页面与监听
  useEffect(() => {
    return () => {
      destroyApp?.('kb')
    }
  }, [])
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {
        selectedSpace?.uuid && 
          <WujieReact
            name="kb"
            url={kbURL}
            sync={true}
            width="100%"
            // 减去8px是因为有滚动条
            style={{ height: 'calc(100% - 8px)' }}
            degrade={false}
            props={{
              selectedSpaceId: selectedSpace,
            }}
          />
      }
    </div>
  )
}

export default MCP
