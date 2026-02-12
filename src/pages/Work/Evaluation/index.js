import React, { useEffect } from 'react'
import styles from './index.less'
import { useLocation } from 'react-router-dom'
import { selectedSpaceAtom } from '@/store/common.js'
import { useAtom } from 'jotai'
/** @jsxRuntime classic */
/** @jsx jsxCustomEvent */
import jsxCustomEvent from '@/assets/jsx-custom-event.js'

const Evaluation = () => {
  const evalURL = process.env.EVAL_URL
  const [selectedSpace] = useAtom(selectedSpaceAtom)
  const location = useLocation()
  // 点击「评估标注」时通过 state.subAppHome 变化触发 remount；从其他路由进入用 location.key
  const evalMountKey = location.state?.subAppHome ?? location.key

  // 当 selectedSpace?.type !== 1 时，跳转到 window.location.origin，防止页面报错
  useEffect(() => {
    if (selectedSpace && selectedSpace.type !== 1) {
      window.location.href = window.location.origin
    }
  }, [selectedSpace])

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
  const onDataChange = (e) => {
    const data = e.detail.data
    window.open(window.location.origin + window.location.pathname + '?eval=%2F' + encodeURIComponent(data.href), '_blank')
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {selectedSpace?.uuid && (
        <micro-app
          key={evalMountKey}
          name="eval"
          url={evalURL}
          data={{ siteCode: `DEV_${selectedSpace.uuid}` }}
          onDataChange={onDataChange}
          iframe
        />
      )}
    </div>
  )
}

export default Evaluation
