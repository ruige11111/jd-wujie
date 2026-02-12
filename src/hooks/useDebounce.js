import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * 防抖值 Hook
 * @param {any} value - 需要防抖的值
 * @param {number} delay - 延迟时间（毫秒），默认 500ms
 * @returns {any} 防抖后的值
 */
const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(timer)
    }
  }, [value, delay])

  return debouncedValue
}

/**
 * 防抖函数 Hook
 * @param {Function} fn - 需要防抖的函数
 * @param {number} delay - 延迟时间（毫秒），默认 500ms
 * @returns {{ run: Function, cancel: Function, flush: Function }}
 */
export const useDebounceFn = (fn, delay = 500) => {
  const fnRef = useRef(fn)
  const timerRef = useRef(null)

  // 保持 fn 引用最新
  useEffect(() => {
    fnRef.current = fn
  }, [fn])

  // 取消防抖
  const cancel = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  // 立即执行
  const flush = useCallback((...args) => {
    cancel()
    fnRef.current(...args)
  }, [cancel])

  // 执行防抖函数
  const run = useCallback(
    (...args) => {
      cancel()
      timerRef.current = setTimeout(() => {
        fnRef.current(...args)
      }, delay)
    },
    [delay, cancel],
  )

  // 组件卸载时清除定时器
  useEffect(() => {
    return () => {
      cancel()
    }
  }, [cancel])

  return {
    run,
    cancel,
    flush,
  }
}

export default useDebounce
