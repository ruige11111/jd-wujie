import React, { useEffect } from 'react'
import WujieReact from 'wujie-react'
import styles from './index.less'
import { selectedSpaceAtom } from '@/store/common.js'
import { useAtom } from 'jotai';
import { useNavigate } from 'react-router-dom'
const { bus, destroyApp } = WujieReact
const MCP = () => {
  const evalURL = process.env.EVAL_URL
  const [selectedSpace] = useAtom(selectedSpaceAtom)
  const navigate = useNavigate()
  if (!evalURL) {
    return (
      <div className={styles.mcp}>
        <div className={styles.mcpContainer}>
          <h1 className={styles.title}>评估标注</h1>
          <p className={styles.subtitle}>环境配置未找到</p>
        </div>
      </div>
    )
  }
  // 组件卸载时销毁无界子应用，避免遗留页面与监听
  useEffect(() => {
    return () => {
      destroyApp?.('eval')
    }
  }, [])

  // 当 selectedSpace?.type !== 1 时，跳转到 window.location.origin，防止页面报错
  useEffect(() => {
    if (selectedSpace && selectedSpace.type !== 1) {
      window.location.href = window.location.origin
    }
  }, [selectedSpace])

  // 监听子应用发送的事件
  useEffect(() => {
    const handleWorkflowOpen = (data) => {
      // 根据子应用传递的 href 进行路由跳转
      if (data?.href) {
        window.open(window.location.origin + window.location.pathname + '?eval=%2F' + encodeURIComponent(data.href), '_blank')
      }
    }
    bus.$on('workflow:open', handleWorkflowOpen)
    // 组件卸载时取消事件监听
    return () => {
      bus.$off('workflow:open', handleWorkflowOpen)
    }
  }, [navigate, selectedSpace])

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {
        selectedSpace?.uuid && 
          <WujieReact
            name="eval"
            url={evalURL}
            sync={true}
            width="100%"
            // 减去8px是因为有滚动条
            style={{ height: 'calc(100% - 8px)' }}
            degrade={false}
            props={{
              // selectedSpaceId: selectedSpace,
              siteCode: `DEV_${selectedSpace.uuid}`,
              url: window.location.href,
              topBody: window.document.body
            }}
          />
      }
    </div>
  )
}

export default MCP
