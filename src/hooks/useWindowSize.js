import { useState, useEffect, useCallback } from 'react'

/**
 * 获取当前窗口尺寸
 * @returns {{ width: number, height: number }}
 */
const getWindowSize = () => {
  if (typeof window === 'undefined') {
    return { width: 0, height: 0 }
  }
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  }
}

/**
 * 实时监听浏览器窗口大小 Hook
 * @param {number} debounceDelay - 防抖延迟时间（毫秒），默认 0 表示不防抖
 * @returns {{ width: number, height: number }}
 */
const useWindowSize = (debounceDelay = 0) => {
  const [windowSize, setWindowSize] = useState(getWindowSize)

  const handleResize = useCallback(() => {
    setWindowSize(getWindowSize())
  }, [])

  useEffect(() => {
    // 确保在浏览器环境下运行
    if (typeof window === 'undefined') {
      return
    }

    let timeoutId = null

    const debouncedResize = () => {
      if (debounceDelay > 0) {
        if (timeoutId) {
          clearTimeout(timeoutId)
        }
        timeoutId = setTimeout(handleResize, debounceDelay)
      } else {
        handleResize()
      }
    }

    // 初始化时设置一次
    handleResize()

    // 监听 resize 事件
    window.addEventListener('resize', debouncedResize)

    // 清理函数
    return () => {
      window.removeEventListener('resize', debouncedResize)
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [handleResize, debounceDelay])

  return windowSize
}

export default useWindowSize
