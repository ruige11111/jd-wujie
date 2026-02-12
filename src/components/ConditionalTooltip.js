import React, { useState, useEffect } from 'react'
import { Tooltip, Space } from '@jd/jdesign-react'

// 创建一个自定义Hook来检测文本是否溢出
const useIsTextTruncated = () => {
  const [isTruncated, setIsTruncated] = useState(false)
  const [element, setElement] = useState(null)

  useEffect(() => {
    if (element) {
      // 检查元素是否具有滚动条或内容是否超出容器
      const isOverflowing =
        element.scrollWidth > element.clientWidth || element.scrollHeight > element.clientHeight
      setIsTruncated(isOverflowing)
    }
  }, [element])

  return [isTruncated, setElement]
}

// 通用的条件Tooltip组件
// 1. 对于文本元素：当文本溢出时显示tooltip
// 2. 对于标签元素：当标签数量超过指定数量时显示tooltip
const ConditionalTooltip = ({ 
  text, 
  tags, 
  maxTags = 2,
  className, 
  tagClassName,
  tooltipPlacement = 'top',
  ...rest 
}) => {
  // 文本模式
  if (text !== undefined) {
    const [isTruncated, setTextElement] = useIsTextTruncated()
    
    return (
      <Tooltip title={isTruncated ? text : null} size="small" placement={tooltipPlacement}>
        <div ref={setTextElement} className={className} {...rest}>
          {text}
        </div>
      </Tooltip>
    )
  }
  
  // 标签模式
  if (tags && Array.isArray(tags)) {
    const displayTags = tags.slice(0, maxTags)
    const remainingCount = tags.length - maxTags
    
    return (
      <>
        {remainingCount > 0 ? (
          // 当标签数量超过限制时，显示tooltip
          <Tooltip
            title={tags.join(',')}
            mouseEnterDelay={0.1}
            size="small"
            placement={tooltipPlacement}
          >
            <Space wrap size="small">
              {displayTags.map((feature, index) => (
                <div className={tagClassName} key={index}>{feature}</div>
              ))}
              {remainingCount > 0 && (
                <div className={tagClassName}>+{remainingCount}</div>
              )}
            </Space>
          </Tooltip>
        ) : (
          // 当标签数量未超过限制时，不显示tooltip
          <Space wrap size="small">
            {displayTags.map((feature, index) => (
              <div className={tagClassName} key={index}>{feature}</div>
            ))}
          </Space>
        )}
      </>
    )
  }
  
  // 默认返回空
  return null
}

export default ConditionalTooltip