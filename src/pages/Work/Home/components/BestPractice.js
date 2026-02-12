import { useEffect, useState } from 'react'
import css from '../index.less'
import { ReactComponent as ActiveIcon } from '@/assets/work-home/active.svg'
import classNames from 'classnames'
import { AssistantTab, WorkflowTab, MultimodalTab, PromptTab, McpTab, KnowledgeTab } from './tabs'

const TAB_LIST = [
  // { value: "assistant", label: '对话助手' },
  { value: 'workflow', label: '工作流' },
  // // { value: "multimodal", label: '多模态' },
  // { value: "prompt", label: 'Prompt' },
  { value: 'mcp', label: 'MCP' },
  // { value: "knowledge", label: '知识库' }
]

// Tab 内容组件映射
const TAB_COMPONENTS = {
  assistant: AssistantTab,
  workflow: WorkflowTab,
  multimodal: MultimodalTab,
  prompt: PromptTab,
  mcp: McpTab,
  knowledge: KnowledgeTab,
}

/* ------------------------------------------------------------------ */
/*                           最佳实践板块                              */
/* ------------------------------------------------------------------ */
const BestPracticeSection = () => {
  const [active, setActive] = useState('workflow')
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200,
  )
  // 2. 防抖函数：避免resize频繁触发
  const debounce = (fn, delay) => {
    let timer
    return (...args) => {
      clearTimeout(timer)
      timer = setTimeout(() => fn.apply(this, args), delay)
    }
  }
  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth)
    }
    // 绑定防抖后的resize事件
    const debouncedHandleResize = debounce(handleResize, 100)
    window.addEventListener('resize', debouncedHandleResize)

    // 组件卸载时解绑事件（避免内存泄漏）
    return () => {
      window.removeEventListener('resize', debouncedHandleResize)
    }
  }, [])
  // 4. 动态计算Col的span和列宽规则
  const getColConfig = () => {
    console.log(screenWidth)
    if (screenWidth >= 1501) {
      return {
        colsPerRow: 4,
        span: 6,
        width: 'auto',
        minWidth: 'unset',
      }
    } else if (screenWidth >= 1220 && screenWidth <= 1500) {
      return {
        colsPerRow: 3,
        span: 8,
        width: 'auto',
        minWidth: 'unset',
      }
    } else {
      const minColWidth = `${(800 - 16 * 2) / 3}px` // 计算800px时的列宽
      return {
        colsPerRow: 3,
        span: 8,
        width: minColWidth,
        minWidth: minColWidth,
      }
    }
  }
  const {colsPerRow, span, width, minWidth } = getColConfig()

  // 获取当前激活的 Tab 组件
  const ActiveTabComponent = TAB_COMPONENTS[active]

  return (
    <section className={css.practice}>
      <div className={css.label}>最佳实践</div>

      {/* 标签栏 */}
      <div className={css.tabs}>
        {TAB_LIST.map((tab) => (
          <>
            <div
              onClick={() => setActive(tab.value)}
              key={tab.value}
              className={classNames([css.tabsItem, { [css.active]: active === tab.value }])}
            >
              <ActiveIcon />
              <span>{tab.label}</span>
            </div>
            {tab.value === 'multimodal' && <span className={css.tabDivider}></span>}
          </>
        ))}
        <div className={css.tabsItemLine} />
      </div>

      {/* 实践卡片列表 */}
      <div className={css.list}>
        {ActiveTabComponent && <ActiveTabComponent span={span} width={width} minWidth={minWidth} colsPerRow={colsPerRow} />}
      </div>
    </section>
  )
}

export default BestPracticeSection
