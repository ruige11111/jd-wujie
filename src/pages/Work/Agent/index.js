import { agentTabItems } from '@/config/common'
import { PlusOutlined } from '@jd/jdesign-icons-react'
import { Button, Tabs } from '@jd/jdesign-react'
import { useRef, useState, useEffect } from 'react'
import AgentManagement from './components/AgentManagement'
import AgentSquare from './components/AgentSquare'
import AgentApply from './components/AgentApply'
import css from './index.less'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAtom } from 'jotai'
import { searchLikeAtom } from '@/store/agentSquare.js'

/**
 * 智能体仓库
 */
const Agent = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [currentPage, setCurrentPage] = useState(() => {
    // 从 URL 参数中读取 tab 值，如果没有则默认为 'square'
    return searchParams.get('tab') || 'square'
  })
  const myModelRef = useRef(null)
  const [, setSearchLike] = useAtom(searchLikeAtom) // 用于清除搜索关键词

  // 监听 URL 参数变化
  useEffect(() => {
    const tabFromUrl = searchParams.get('tab')
    if (tabFromUrl && tabFromUrl !== currentPage) {
      setCurrentPage(tabFromUrl)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const handleTabChange = (activeKey) => {
    // 当离开智能体广场页面时，清除搜索关键词
    if (activeKey !== 'square' && currentPage === 'square') {
      setSearchLike('')
    }
    setCurrentPage(activeKey)
    // 更新 URL 参数
    setSearchParams({ tab: activeKey })
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'square':
        return <AgentSquare applyRef={myModelRef} />
      case 'myAgent':
        return <AgentManagement />
      default:
        return <AgentSquare />
    }
  }

  // 跳转到智能体注册页面
  const goAgentRegister = () => {
    navigate(`/work/agent/edit/`)
  }
  return (
    <div className={css.modelSquare}>
      <div className={css.header}>
        <div className={css.titleLeft}>智能体仓库</div>
        <Button
          type="primary"
          className={css.titleRight}
          icon={<PlusOutlined />}
          onClick={goAgentRegister}
        >
          注册新智能体
        </Button>
      </div>
      <div>
        {/* size="small" */}
        <Tabs
          defaultActiveKey={currentPage}
          type="card"
          items={agentTabItems}
          onChange={handleTabChange}
        />
        {renderCurrentPage()}
      </div>
      <AgentApply ref={myModelRef} />
    </div>
  )
}

export default Agent
