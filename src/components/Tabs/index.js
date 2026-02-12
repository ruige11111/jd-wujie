import React, { useState, useMemo } from 'react'
import classNames from 'classnames'
import css from './index.less'

const Tabs = (props) => {
  const {
    items = [],
    defaultActiveKey,
    activeKey,
    onChange,
    className,
    ...restProps
  } = props

  const [internalActiveKey, setInternalActiveKey] = useState(
    activeKey || defaultActiveKey || (items.length > 0 ? items[0].key : '')
  )

  const currentActiveKey = useMemo(() => {
    return activeKey !== undefined ? activeKey : internalActiveKey
  }, [activeKey, internalActiveKey])

  const handleTabClick = (key, item) => {
    if (item.disabled) return
    
    if (activeKey === undefined) {
      setInternalActiveKey(key)
    }
    
    onChange?.(key)
  }

  const renderTabNav = () => {
    return (
      <div className={css.tabsNav}>
        <div className={css.tabsList}>
          {items.map((item) => {
            const tabClass = classNames(
              css.tabsTab,
              {
                [css.tabsTabActive]: item.key === currentActiveKey,
                [css.tabsTabDisabled]: item.disabled,
              }
            )
            
            return (
              <div
                key={item.key}
                className={tabClass}
                onClick={() => handleTabClick(item.key, item)}
              >
                {item.label}
                {item.key === currentActiveKey && <span className={css.activeBorder}></span>}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className={css.tabs} {...restProps}>
      {renderTabNav()}
    </div>
  )
}

export default React.memo(Tabs)
