import { renderHook, act } from '@testing-library/react'
import { useTheme } from './useTheme'

describe('useTheme', () => {
  // 保存原始的 matchMedia
  const originalMatchMedia = window.matchMedia

  beforeEach(() => {
    // 每个测试前清空 localStorage
    localStorage.clear()
    // 清除 documentElement 上的 class
    document.documentElement.classList.remove('light', 'dark')
  })

  afterEach(() => {
    // 恢复原始的 matchMedia
    window.matchMedia = originalMatchMedia
  })

  // 模拟 matchMedia
  const mockMatchMedia = (prefersDark) => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: prefersDark && query === '(prefers-color-scheme: dark)',
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }))
  }

  describe('初始化', () => {
    it('应该从 localStorage 读取已保存的主题', () => {
      localStorage.setItem('theme', 'dark')
      mockMatchMedia(false)

      const { result } = renderHook(() => useTheme())

      expect(result.current.theme).toBe('dark')
      expect(result.current.isDark).toBe(true)
    })

    it('localStorage 为空且系统偏好为深色时，应该默认使用 dark 主题', () => {
      mockMatchMedia(true)

      const { result } = renderHook(() => useTheme())

      expect(result.current.theme).toBe('dark')
      expect(result.current.isDark).toBe(true)
    })

    it('localStorage 为空且系统偏好为浅色时，应该默认使用 light 主题', () => {
      mockMatchMedia(false)

      const { result } = renderHook(() => useTheme())

      expect(result.current.theme).toBe('light')
      expect(result.current.isDark).toBe(false)
    })
  })

  describe('toggleTheme', () => {
    it('应该能够从 light 切换到 dark', () => {
      mockMatchMedia(false)

      const { result } = renderHook(() => useTheme())

      expect(result.current.theme).toBe('light')

      act(() => {
        result.current.toggleTheme()
      })

      expect(result.current.theme).toBe('dark')
      expect(result.current.isDark).toBe(true)
    })

    it('应该能够从 dark 切换到 light', () => {
      localStorage.setItem('theme', 'dark')
      mockMatchMedia(false)

      const { result } = renderHook(() => useTheme())

      expect(result.current.theme).toBe('dark')

      act(() => {
        result.current.toggleTheme()
      })

      expect(result.current.theme).toBe('light')
      expect(result.current.isDark).toBe(false)
    })

    it('连续切换应该正确交替主题', () => {
      mockMatchMedia(false)

      const { result } = renderHook(() => useTheme())

      expect(result.current.theme).toBe('light')

      act(() => {
        result.current.toggleTheme()
      })
      expect(result.current.theme).toBe('dark')

      act(() => {
        result.current.toggleTheme()
      })
      expect(result.current.theme).toBe('light')

      act(() => {
        result.current.toggleTheme()
      })
      expect(result.current.theme).toBe('dark')
    })
  })

  describe('DOM 更新', () => {
    it('应该在 documentElement 上添加正确的 class', () => {
      mockMatchMedia(false)

      renderHook(() => useTheme())

      expect(document.documentElement.classList.contains('light')).toBe(true)
      expect(document.documentElement.classList.contains('dark')).toBe(false)
    })

    it('切换主题时应该更新 documentElement 的 class', () => {
      mockMatchMedia(false)

      const { result } = renderHook(() => useTheme())

      expect(document.documentElement.classList.contains('light')).toBe(true)

      act(() => {
        result.current.toggleTheme()
      })

      expect(document.documentElement.classList.contains('dark')).toBe(true)
      expect(document.documentElement.classList.contains('light')).toBe(false)
    })

    it('切换主题时应该移除旧的 class', () => {
      localStorage.setItem('theme', 'dark')
      mockMatchMedia(false)

      const { result } = renderHook(() => useTheme())

      expect(document.documentElement.classList.contains('dark')).toBe(true)

      act(() => {
        result.current.toggleTheme()
      })

      expect(document.documentElement.classList.contains('light')).toBe(true)
      expect(document.documentElement.classList.contains('dark')).toBe(false)
    })
  })

  describe('localStorage 持久化', () => {
    it('应该将主题保存到 localStorage', () => {
      mockMatchMedia(false)

      renderHook(() => useTheme())

      expect(localStorage.getItem('theme')).toBe('light')
    })

    it('切换主题后应该更新 localStorage', () => {
      mockMatchMedia(false)

      const { result } = renderHook(() => useTheme())

      expect(localStorage.getItem('theme')).toBe('light')

      act(() => {
        result.current.toggleTheme()
      })

      expect(localStorage.getItem('theme')).toBe('dark')
    })
  })

  describe('isDark 属性', () => {
    it('当主题为 dark 时 isDark 应该为 true', () => {
      localStorage.setItem('theme', 'dark')
      mockMatchMedia(false)

      const { result } = renderHook(() => useTheme())

      expect(result.current.isDark).toBe(true)
    })

    it('当主题为 light 时 isDark 应该为 false', () => {
      localStorage.setItem('theme', 'light')
      mockMatchMedia(false)

      const { result } = renderHook(() => useTheme())

      expect(result.current.isDark).toBe(false)
    })

    it('切换主题后 isDark 应该正确更新', () => {
      mockMatchMedia(false)

      const { result } = renderHook(() => useTheme())

      expect(result.current.isDark).toBe(false)

      act(() => {
        result.current.toggleTheme()
      })

      expect(result.current.isDark).toBe(true)
    })
  })
})
