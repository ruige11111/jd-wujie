import { renderHook, act } from '@testing-library/react'
import useDebounce, { useDebounceFn } from './useDebounce'

describe('useDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  describe('初始化', () => {
    it('应该立即返回初始值', () => {
      const { result } = renderHook(() => useDebounce('initial', 500))

      expect(result.current).toBe('initial')
    })

    it('应该使用默认的 500ms 延迟', () => {
      const { result, rerender } = renderHook(
        ({ value }) => useDebounce(value),
        { initialProps: { value: 'initial' } },
      )

      rerender({ value: 'updated' })

      // 499ms 后值不应该更新
      act(() => {
        jest.advanceTimersByTime(499)
      })
      expect(result.current).toBe('initial')

      // 500ms 后值应该更新
      act(() => {
        jest.advanceTimersByTime(1)
      })
      expect(result.current).toBe('updated')
    })
  })

  describe('防抖行为', () => {
    it('值变化后应该在指定延迟后更新', () => {
      const { result, rerender } = renderHook(
        ({ value, delay }) => useDebounce(value, delay),
        { initialProps: { value: 'initial', delay: 300 } },
      )

      rerender({ value: 'updated', delay: 300 })

      // 延迟前值不应该更新
      expect(result.current).toBe('initial')

      // 延迟后值应该更新
      act(() => {
        jest.advanceTimersByTime(300)
      })
      expect(result.current).toBe('updated')
    })

    it('在延迟内多次变化应该只返回最后一次的值', () => {
      const { result, rerender } = renderHook(
        ({ value }) => useDebounce(value, 500),
        { initialProps: { value: 'v1' } },
      )

      rerender({ value: 'v2' })
      act(() => {
        jest.advanceTimersByTime(200)
      })

      rerender({ value: 'v3' })
      act(() => {
        jest.advanceTimersByTime(200)
      })

      rerender({ value: 'v4' })
      act(() => {
        jest.advanceTimersByTime(200)
      })

      // 此时还是初始值，因为每次变化都重置了计时器
      expect(result.current).toBe('v1')

      // 等待 500ms 后应该是最后一次的值
      act(() => {
        jest.advanceTimersByTime(300)
      })
      expect(result.current).toBe('v4')
    })

    it('delay 参数变化应该生效', () => {
      const { result, rerender } = renderHook(
        ({ value, delay }) => useDebounce(value, delay),
        { initialProps: { value: 'initial', delay: 1000 } },
      )

      rerender({ value: 'updated', delay: 200 })

      act(() => {
        jest.advanceTimersByTime(200)
      })
      expect(result.current).toBe('updated')
    })
  })

  describe('不同数据类型', () => {
    it('应该正确处理对象类型', () => {
      const obj1 = { name: 'test1' }
      const obj2 = { name: 'test2' }

      const { result, rerender } = renderHook(
        ({ value }) => useDebounce(value, 300),
        { initialProps: { value: obj1 } },
      )

      expect(result.current).toBe(obj1)

      rerender({ value: obj2 })
      act(() => {
        jest.advanceTimersByTime(300)
      })

      expect(result.current).toBe(obj2)
    })

    it('应该正确处理数字类型', () => {
      const { result, rerender } = renderHook(
        ({ value }) => useDebounce(value, 300),
        { initialProps: { value: 0 } },
      )

      expect(result.current).toBe(0)

      rerender({ value: 100 })
      act(() => {
        jest.advanceTimersByTime(300)
      })

      expect(result.current).toBe(100)
    })

    it('应该正确处理 null 和 undefined', () => {
      const { result, rerender } = renderHook(
        ({ value }) => useDebounce(value, 300),
        { initialProps: { value: null } },
      )

      expect(result.current).toBe(null)

      rerender({ value: undefined })
      act(() => {
        jest.advanceTimersByTime(300)
      })

      expect(result.current).toBe(undefined)
    })
  })
})

describe('useDebounceFn', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  describe('run 函数', () => {
    it('应该在指定延迟后执行函数', () => {
      const mockFn = jest.fn()
      const { result } = renderHook(() => useDebounceFn(mockFn, 500))

      act(() => {
        result.current.run('arg1', 'arg2')
      })

      // 延迟前函数不应该被调用
      expect(mockFn).not.toHaveBeenCalled()

      // 延迟后函数应该被调用
      act(() => {
        jest.advanceTimersByTime(500)
      })
      expect(mockFn).toHaveBeenCalledTimes(1)
      expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2')
    })

    it('多次调用 run 应该只执行最后一次', () => {
      const mockFn = jest.fn()
      const { result } = renderHook(() => useDebounceFn(mockFn, 500))

      act(() => {
        result.current.run('call1')
        result.current.run('call2')
        result.current.run('call3')
      })

      act(() => {
        jest.advanceTimersByTime(500)
      })

      expect(mockFn).toHaveBeenCalledTimes(1)
      expect(mockFn).toHaveBeenCalledWith('call3')
    })

    it('多次调用 run 且间隔超过 delay 应该每次都执行', () => {
      const mockFn = jest.fn()
      const { result } = renderHook(() => useDebounceFn(mockFn, 300))

      act(() => {
        result.current.run('call1')
      })
      act(() => {
        jest.advanceTimersByTime(300)
      })
      expect(mockFn).toHaveBeenCalledWith('call1')

      act(() => {
        result.current.run('call2')
      })
      act(() => {
        jest.advanceTimersByTime(300)
      })
      expect(mockFn).toHaveBeenCalledWith('call2')

      expect(mockFn).toHaveBeenCalledTimes(2)
    })
  })

  describe('cancel 函数', () => {
    it('应该能取消待执行的函数', () => {
      const mockFn = jest.fn()
      const { result } = renderHook(() => useDebounceFn(mockFn, 500))

      act(() => {
        result.current.run('test')
      })

      act(() => {
        jest.advanceTimersByTime(200)
      })

      act(() => {
        result.current.cancel()
      })

      act(() => {
        jest.advanceTimersByTime(500)
      })

      expect(mockFn).not.toHaveBeenCalled()
    })

    it('多次调用 cancel 不应该报错', () => {
      const mockFn = jest.fn()
      const { result } = renderHook(() => useDebounceFn(mockFn, 500))

      act(() => {
        result.current.cancel()
        result.current.cancel()
        result.current.cancel()
      })

      expect(mockFn).not.toHaveBeenCalled()
    })
  })

  describe('flush 函数', () => {
    it('应该立即执行函数并取消待执行的调用', () => {
      const mockFn = jest.fn()
      const { result } = renderHook(() => useDebounceFn(mockFn, 500))

      act(() => {
        result.current.run('pending')
      })

      act(() => {
        result.current.flush('immediate')
      })

      expect(mockFn).toHaveBeenCalledTimes(1)
      expect(mockFn).toHaveBeenCalledWith('immediate')

      // 等待原来的延迟时间，不应该再次执行
      act(() => {
        jest.advanceTimersByTime(500)
      })
      expect(mockFn).toHaveBeenCalledTimes(1)
    })
  })

  describe('函数引用更新', () => {
    it('应该始终调用最新的函数引用', () => {
      const mockFn1 = jest.fn()
      const mockFn2 = jest.fn()

      const { result, rerender } = renderHook(
        ({ fn }) => useDebounceFn(fn, 500),
        { initialProps: { fn: mockFn1 } },
      )

      act(() => {
        result.current.run('test')
      })

      // 在延迟期间更新函数
      rerender({ fn: mockFn2 })

      act(() => {
        jest.advanceTimersByTime(500)
      })

      expect(mockFn1).not.toHaveBeenCalled()
      expect(mockFn2).toHaveBeenCalledWith('test')
    })
  })

  describe('组件卸载', () => {
    it('卸载时应该清除定时器', () => {
      const mockFn = jest.fn()
      const { result, unmount } = renderHook(() => useDebounceFn(mockFn, 500))

      act(() => {
        result.current.run('test')
      })

      unmount()

      act(() => {
        jest.advanceTimersByTime(500)
      })

      expect(mockFn).not.toHaveBeenCalled()
    })
  })

  describe('默认延迟', () => {
    it('应该使用默认的 500ms 延迟', () => {
      const mockFn = jest.fn()
      const { result } = renderHook(() => useDebounceFn(mockFn))

      act(() => {
        result.current.run()
      })

      act(() => {
        jest.advanceTimersByTime(499)
      })
      expect(mockFn).not.toHaveBeenCalled()

      act(() => {
        jest.advanceTimersByTime(1)
      })
      expect(mockFn).toHaveBeenCalledTimes(1)
    })
  })
})
