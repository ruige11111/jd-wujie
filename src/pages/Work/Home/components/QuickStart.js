import css from '../index.less'
import React, { useState, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { RightOutlined, ArrowRightOutlined } from '@ant-design/icons'
import { ReactComponent as Workflow } from '@/assets/workflow.svg'
import { ReactComponent as Assistant } from '@/assets/assistant.svg'
import { ReactComponent as Multimodal } from '@/assets/multimodal.svg'
import { ReactComponent as Prompt } from '@/assets/prompt.svg'
import { ReactComponent as MCP } from '@/assets/mcp.svg'
import { ReactComponent as Knowledge } from '@/assets/knowledge.svg'
import { ReactComponent as ActiveIcon } from '@/assets/work-home/active.svg'
// import IconImg from '@/assets/work-home/icon.png'
import IconImg from '@/assets/nodeDemo.gif'
import assistantImg from '@/assets/assistantImg.gif'
import workflowImg from '@/assets/workflowImg.gif'
import multimodalImg from '@/assets/multimodalImg.gif'
import promptImg from '@/assets/promptImg.gif'
import MCPImg from '@/assets/MCPImg.gif'
import knowledgeImg from '@/assets/knowledgeImg.gif'
import ArrowIcon from '@/assets/work-home/right-icon.png'
import classNames from 'classnames'
/* ------------------------------------------------------------------ */
/*                           静态常量数据                              */
/* ------------------------------------------------------------------ */
// const [hoverCardTitle, setHoverCardTitle] = useState(null);
const AGENT_CARD_LIST = [
  {
    title: '对话助手',
    // desc: '单模型驱动的对话系统，适合咨询问答、简单业务受理等场景，支持根据话术和规则快速配置',
    desc: '敬请期待~',
    iconCpt: () => <Assistant />,
    img: assistantImg,
  },
  {
    title: '工作流',
    desc: '通过可视化节点式编排，串联模型、知识库与外部等多接口，适合复杂逻辑或多步骤任务自动化',
    iconCpt: () => <Workflow />,
    path: '/work/workflow/new',
    img: workflowImg,
  },
  {
    title: '多模态开发',
    // desc: '在工作流里集成 Stable Diffusion 等能力，支持图生图、文生图等多模态效果，方便搭建图片相关应用',
    desc: '敬请期待~',
    iconCpt: () => <Multimodal />,
    img: multimodalImg,
  },
]

const COMPONENT_CARD_LIST = [
  {
    title: 'Prompt',
    // desc: '输入业务任务自动生成专业 Prompt，可在线修改和调试，帮助快速得到更稳定的模型输出',
    desc: '敬请期待~',
    iconCpt: () => <Prompt />,
    img: promptImg,
  },
  {
    title: 'MCP',
    desc: '提供多种协议类型和组合方式，把外部服务或内部系统作为“工具”挂接进来，并且支持在线调试调用',
    iconCpt: () => <MCP />,
    path: '/work/mcp',
    img: MCPImg,
  },
  {
    title: '知识库',
    desc: '上传文档后自动解析、切片并入库，供对话或工作流检索调用，实现企业私有知识问答',
    iconCpt: () => <Knowledge />,
    path: '/work/kb',
    img: knowledgeImg,
  },
]

/* ------------------------------------------------------------------ */
/*                           快速开始板块                              */
/* ------------------------------------------------------------------ */
const QuickStartSection = () => {
  const navigate = useNavigate()
  const [currentImage, setCurrentImage] = useState(IconImg)
  const [showAgentImage, setShowAgentImage] = useState(false)
  const [showComponentImage, setShowComponentImage] = useState(false)
  // 当页面隐藏时重置图片显示状态
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setShowAgentImage(false)
        setShowComponentImage(false)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  // 当组件卸载时重置状态
  useEffect(() => {
    return () => {
      setShowAgentImage(false)
      setShowComponentImage(false)
    }
  }, [])

  /**
   * 定义hover文案映射规则
   */
  const getHoverDesc = (title, desc) => {
    switch (title) {
      case '工作流':
      case 'MCP':
      case '知识库':
        return '去创建'
      case '对话助手':
      case '多模态开发':
      case 'Prompt':
        return '敬请期待~'
      default:
        return desc
    }
  }

  const handleCardClick = (path) => {
    if (path) {
      navigate(path)
    }
  }

  /**
   * 可复用的"能力卡片"
   * 同时用于"创建智能体"与"组件库"两部分，避免重复 JSX
   */
  const CapabilityCard = ({ iconCpt, title, desc, path, getHoverDesc, handleCardClick, img }) => {
    const [isHover, setIsHover] = useState(false)

    // 内部处理hover逻辑，不依赖上层状态
    const isAgentCard = AGENT_CARD_LIST.some((card) => card.title === title)
    const isComponentCard = COMPONENT_CARD_LIST.some((card) => card.title === title)
    const handleMouseEnter = useCallback(() => {
      setIsHover(true)
      setCurrentImage(img || IconImg)
      // if (isAgentCard) {
      //   // 更新显示的图片
      //   setCurrentImage(img || IconImg)
      //   // 显示图片
      //   setShowImage(true)
      // }
      if (isAgentCard) {
        setShowAgentImage(true)
        setShowComponentImage(false)
      } else if (isComponentCard) {
        setShowComponentImage(true)
        setShowAgentImage(false)
      }
    }, [img, isAgentCard, isComponentCard])

    const handleMouseLeave = useCallback(() => {
      setIsHover(false)
      requestAnimationFrame(() => {
        setTimeout(() => {
          if (isAgentCard) {
            // 检查是否有其他Agent卡片处于hover状态
            const hasOtherAgentHover = AGENT_CARD_LIST.some(
              (card) =>
                card.title !== title &&
                document.querySelector(`[data-card-title="${card.title}"]:hover`),
            )

            // 只有当没有其他Agent卡片处于hover状态时才隐藏图片
            if (!hasOtherAgentHover) {
              setShowAgentImage(false)
            }
          } else if (isComponentCard) {
            // 检查是否有其他Component卡片处于hover状态
            const hasOtherComponentHover = COMPONENT_CARD_LIST.some(
              (card) =>
                card.title !== title &&
                document.querySelector(`[data-card-title="${card.title}"]:hover`),
            )

            // 只有当没有其他Component卡片处于hover状态时才隐藏图片
            if (!hasOtherComponentHover) {
              setShowComponentImage(false)
            }
          }
        }, 50)
      })
    }, [isAgentCard, isComponentCard, title])

    return (
      <div
        className={css.capabilityCard}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={() => handleCardClick?.(path)}
        style={{ cursor: path ? 'pointer' : 'default' }}
      >
        <div
          className={css.cardIcon}
          style={
            title !== '工作流' && title !== 'MCP' && title !== '知识库' ? { color: '#8c8c8c' } : {}
          }
        >
          {iconCpt()}
        </div>
        <div className={css.cardCtx}>
          <div
            className={css.cardTitle}
            style={
              title !== '工作流' && title !== 'MCP' && title !== '知识库'
                ? { color: '#8c8c8c' }
                : {}
            }
          >
            {title}
          </div>
          {isHover && (title === '工作流' || title === 'MCP' || title === '知识库') && (
            <div className={css.activeIcon}>
              <ActiveIcon />
            </div>
          )}
          <div
            className={classNames([
              css.cardDesc,
              {
                [css.hoverActive]:
                  isHover && (title === '工作流' || title === 'MCP' || title === '知识库'),
              },
            ])}
          >
            <div> {isHover ? getHoverDesc(title, desc) : desc}</div>
            {isHover && (title === '工作流' || title === 'MCP' || title === '知识库') && (
              <div className={css.rightIcon}>
                <ArrowRightOutlined />
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
  const MemoizedCapabilityCard = React.memo(CapabilityCard)

  /**
   * “轻松创建智能体”面板
   */
  const CreateAgentPanel = React.memo(() => {
    return (
      <div className={classNames([css.qsPanel, css.createPanel])}>
        <div className={css.gridOverlay}></div>
        {/* <div className={css.cpImg}><img src={IconImg} alt='' /></div> */}

        {showAgentImage && (
          <div className={css.cpTop}>
            {/* <div className={css.cpImg}> */}
            <div
              className={`${css.cpImg} ${
                currentImage.includes('assistant')
                  ? css.assistantBg
                  : currentImage.includes('workflow')
                    ? css.workflowBg
                    : currentImage.includes('multimodal')
                      ? css.multimodalBg
                      : ''
              }`}
            >
              {/* <img src={currentImage} alt="" /> */}
              <img src={`${currentImage}?t=${Date.now()}`} alt="" />
            </div>
          </div>
        )}
        {/* <div className={css.cpImg}><img src={currentImage} alt='' /></div> */}
        <div className={css.panelTitle}>轻松创建智能体</div>
        <div className={css.panelDesc}>预置丰富节点，可视化编排工作流，快速打造 AI 智能体</div>
        <div className={css.qsCards}>
          {AGENT_CARD_LIST.map((card) => (
            <MemoizedCapabilityCard
              key={card.title}
              {...card}
              getHoverDesc={getHoverDesc}
              handleCardClick={handleCardClick}
            />
          ))}
        </div>
      </div>
    )
  })

  /**
   * "海量组件随心用"面板
   */
  const ComponentLibraryPanel = React.memo(() => {
    return (
      <div className={classNames([css.qsPanel, css.componentPanel])}>
        <div className={css.gridOverlay}></div>

        {showComponentImage && (
          <div className={css.cpTop}>
            <div
              className={`${css.cpImg} ${
                currentImage.includes('prompt')
                  ? css.promptBg
                  : currentImage.includes('MCP')
                    ? css.mcpBg
                    : currentImage.includes('knowledge')
                      ? css.knowledgeBg
                      : ''
              }`}
            >
              {/* <img src={currentImage} alt="" /> */}
              <img src={`${currentImage}?t=${Date.now()}`} alt="" />
            </div>
          </div>
        )}
        <div className={css.panelTitle}>海量组件随心用</div>
        <div className={css.panelDesc}>精选业务组件，搭配智能调试，应用落地快人一步</div>
        <div className={css.qsCards}>
          {COMPONENT_CARD_LIST.map((card) => (
            <MemoizedCapabilityCard
              key={card.title}
              {...card}
              getHoverDesc={getHoverDesc}
              handleCardClick={handleCardClick}
            />
          ))}
        </div>
      </div>
    )
  })

  return (
    <section className={css.quickStart}>
      <div className={css.label}>快速开始</div>

      <div className={css.quickStartBody}>
        {/* 左侧：创建智能体 */}
        <CreateAgentPanel />

        {/* 右侧：海量组件 */}
        <ComponentLibraryPanel />
      </div>
    </section>
  )
}

export default QuickStartSection
