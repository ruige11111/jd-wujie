import { LeftOutlined, RightOutlined } from '@jd/jdesign-icons-react'
import { Typography } from '@jd/jdesign-react'
import { useEffect, useState, useRef } from 'react'
import styles from './index.less'

const { Text } = Typography

/**
 *  锚点导航组件
 */
const AnchorNav = ({ sections, wrapperId = 'work-wrapper' }) => {
  const [activeSection, setActiveSection] = useState('')
  const [collapsed, setCollapsed] = useState(false)
  const isClickScrolling = useRef(false)

  useEffect(() => {
    const handleScroll = () => {
      if (isClickScrolling.current) return

      const container = document.getElementById(wrapperId)
      if (!container) return

      const scrollTop = container.scrollTop + 150

      // 从后往前找第一个可见的section
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id)
        if (el && el.offsetTop <= scrollTop) {
          setActiveSection(sections[i].id)
          return
        }
      }
      setActiveSection(sections[0]?.id)
    }

    const container = document.getElementById(wrapperId)
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true })
      setTimeout(handleScroll, 100)
    }

    return () => container?.removeEventListener('scroll', handleScroll)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sections])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    const container = document.getElementById(wrapperId)
    if (!el || !container) return

    isClickScrolling.current = true
    setActiveSection(id)

    container.scrollTo({
      top: el.offsetTop - 100,
      behavior: 'smooth',
    })

    setTimeout(() => (isClickScrolling.current = false), 1000)
  }

  return (
    <div className={`${styles.anchorNav} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.toggleBtn} onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? <LeftOutlined /> : <RightOutlined />}
      </div>
      {!collapsed && (
        <div className={styles.navContent}>
          {sections.map((section) => (
            <div
              key={section.id}
              className={`${styles.navItem} ${activeSection === section.id ? styles.active : ''} anchorNavItem`}
              onClick={() => scrollToSection(section.id)}
            >
              <Text ellipsis={{ tooltip: section.title }}>{section.title}</Text>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AnchorNav
