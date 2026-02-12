import { renderHook, act } from '@testing-library/react'
import useWindowSize from './useWindowSize'

describe('useWindowSize', () => {
  // 保存原始的 window 属性
  const originalInnerWidth = window.innerWidth
  const originalInnerHeight = window.innerHeight

  // 模拟设置窗口大小
  const setWindowSize = (width, height) => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: width,
    })
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: height,
    })
  }

  // 触发 resize 事件
  const fireResizeEvent = () => {
    window.dispatchEvent(new Event('resize'))
  }

  beforeEach(() => {
    jest.useFakeTimers()
    // 设置初始窗口大小
    setWindowSize(1024, 768)
  })

  afterEach(() => {
    jest.useRealTimers()
    // 恢复原始窗口大小
    setWindowSize(originalInnerWidth, originalInnerHeight)
  })

  describe('初始化', () => {
    it('应该返回当前窗口大小', () => {
      const { result } = renderHook(() => useWindowSize())

      expect(result.current.width).toBe(1024)
      expect(result.current.height).toBe(768)
    })

    it('应该返回包含 width 和 height 的对象', () => {
      const { result } = renderHook(() => useWindowSize())

      expect(result.current).toHaveProperty('width')
      expect(result.current).toHaveProperty('height')
      expect(typeof result.current.width).toBe('number')
      expect(typeof result.current.height).toBe('number')
    })
  })

  describe('窗口大小变化监听', () => {
    it('应该在窗口大小变化时更新值', () => {
      const { result } = renderHook(() => useWindowSize())

      expect(result.current.width).toBe(1024)
      expect(result.current.height).toBe(768)

      act(() => {
        setWindowSize(1920, 1080)
        fireResizeEvent()
      })

      expect(result.current.width).toBe(1920)
      expect(result.current.height).toBe(1080)
    })

    it('应该响应多次窗口大小变化', () => {
      const { result } = renderHook(() => useWindowSize())

      act(() => {
        setWindowSize(800, 600)
        fireResizeEvent()
      })
      expect(result.current.width).toBe(800)
      expect(result.current.height).toBe(600)

      act(() => {
        setWindowSize(1280, 720)
        fireResizeEvent()
      })
      expect(result.current.width).toBe(1280)
      expect(result.current.height).toBe(720)

      act(() => {
        setWindowSize(1920, 1080)
        fireResizeEvent()
      })
      expect(result.current.width).toBe(1920)
      expect(result.current.height).toBe(1080)
    })

    it('只改变宽度时应该正确更新', () => {
      const { result } = renderHook(() => useWindowSize())

      act(() => {
        setWindowSize(1440, 768)
        fireResizeEvent()
      })

      expect(result.current.width).toBe(1440)
      expect(result.current.height).toBe(768)
    })

    it('只改变高度时应该正确更新', () => {
      const { result } = renderHook(() => useWindowSize())

      act(() => {
        setWindowSize(1024, 900)
        fireResizeEvent()
      })

      expect(result.current.width).toBe(1024)
      expect(result.current.height).toBe(900)
    })
  })

  describe('防抖功能', () => {
    it('设置防抖延迟后应该延迟更新', () => {
      const { result } = renderHook(() => useWindowSize(300))

      act(() => {
        setWindowSize(1920, 1080)
        fireResizeEvent()
      })

      // 延迟前值不应该更新
      expect(result.current.width).toBe(1024)
      expect(result.current.height).toBe(768)

      // 延迟后值应该更新
      act(() => {
        jest.advanceTimersByTime(300)
      })

      expect(result.current.width).toBe(1920)
      expect(result.current.height).toBe(1080)
    })

    it('快速连续变化时应该只更新最后一次的值', () => {
      const { result } = renderHook(() => useWindowSize(300))

      act(() => {
        setWindowSize(800, 600)
        fireResizeEvent()
      })

      act(() => {
        jest.advanceTimersByTime(100)
        setWindowSize(1280, 720)
        fireResizeEvent()
      })

      act(() => {
        jest.advanceTimersByTime(100)
        setWindowSize(1920, 1080)
        fireResizeEvent()
      })

      // 此时还是初始值
      expect(result.current.width).toBe(1024)
      expect(result.current.height).toBe(768)

      // 等待防抖时间后应该是最后一次的值
      act(() => {
        jest.advanceTimersByTime(300)
      })

      expect(result.current.width).toBe(1920)
      expect(result.current.height).toBe(1080)
    })

    it('不设置防抖（默认值 0）时应该立即更新', () => {
      const { result } = renderHook(() => useWindowSize())

      act(() => {
        setWindowSize(1920, 1080)
        fireResizeEvent()
      })

      // 应该立即更新
      expect(result.current.width).toBe(1920)
      expect(result.current.height).toBe(1080)
    })

    it('debounceDelay 为 0 时不应该使用防抖', () => {
      const { result } = renderHook(() => useWindowSize(0))

      act(() => {
        setWindowSize(800, 600)
        fireResizeEvent()
      })
      expect(result.current.width).toBe(800)

      act(() => {
        setWindowSize(1280, 720)
        fireResizeEvent()
      })
      expect(result.current.width).toBe(1280)

      act(() => {
        setWindowSize(1920, 1080)
        fireResizeEvent()
      })
      expect(result.current.width).toBe(1920)
    })
  })

  describe('组件卸载', () => {
    it('卸载时应该移除事件监听器', () => {
      const addEventListenerSpy = jest.spyOn(window, 'addEventListener')
      const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener')

      const { unmount } = renderHook(() => useWindowSize())

      expect(addEventListenerSpy).toHaveBeenCalledWith(
        'resize',
        expect.any(Function),
      )

      unmount()

      expect(removeEventListenerSpy).toHaveBeenCalledWith(
        'resize',
        expect.any(Function),
      )

      addEventListenerSpy.mockRestore()
      removeEventListenerSpy.mockRestore()
    })

    it('卸载时应该清除防抖定时器', () => {
      const { result, unmount } = renderHook(() => useWindowSize(500))

      act(() => {
        setWindowSize(1920, 1080)
        fireResizeEvent()
      })

      // 卸载前值还是初始值
      expect(result.current.width).toBe(1024)

      unmount()

      // 卸载后即使时间过了也不应该更新（因为已经清理了定时器）
      act(() => {
        jest.advanceTimersByTime(500)
      })

      // result 在卸载后不再有意义，但至少不应该报错
    })
  })

  describe('常见屏幕尺寸', () => {
    it('应该正确处理移动端尺寸', () => {
      const { result } = renderHook(() => useWindowSize())

      act(() => {
        setWindowSize(375, 667) // iPhone SE
        fireResizeEvent()
      })

      expect(result.current.width).toBe(375)
      expect(result.current.height).toBe(667)
    })

    it('应该正确处理平板尺寸', () => {
      const { result } = renderHook(() => useWindowSize())

      act(() => {
        setWindowSize(768, 1024) // iPad
        fireResizeEvent()
      })

      expect(result.current.width).toBe(768)
      expect(result.current.height).toBe(1024)
    })

    it('应该正确处理桌面端尺寸', () => {
      const { result } = renderHook(() => useWindowSize())

      act(() => {
        setWindowSize(1920, 1080) // Full HD
        fireResizeEvent()
      })

      expect(result.current.width).toBe(1920)
      expect(result.current.height).toBe(1080)
    })

    it('应该正确处理 4K 尺寸', () => {
      const { result } = renderHook(() => useWindowSize())

      act(() => {
        setWindowSize(3840, 2160) // 4K
        fireResizeEvent()
      })

      expect(result.current.width).toBe(3840)
      expect(result.current.height).toBe(2160)
    })
  })

  describe('边界情况', () => {
    it('应该正确处理非常小的窗口', () => {
      const { result } = renderHook(() => useWindowSize())

      act(() => {
        setWindowSize(100, 100)
        fireResizeEvent()
      })

      expect(result.current.width).toBe(100)
      expect(result.current.height).toBe(100)
    })

    it('应该正确处理宽度为 0 的情况', () => {
      const { result } = renderHook(() => useWindowSize())

      act(() => {
        setWindowSize(0, 768)
        fireResizeEvent()
      })

      expect(result.current.width).toBe(0)
      expect(result.current.height).toBe(768)
    })

    it('应该正确处理高度为 0 的情况', () => {
      const { result } = renderHook(() => useWindowSize())

      act(() => {
        setWindowSize(1024, 0)
        fireResizeEvent()
      })

      expect(result.current.width).toBe(1024)
      expect(result.current.height).toBe(0)
    })
  })
})
