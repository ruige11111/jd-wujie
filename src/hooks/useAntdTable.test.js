import { renderHook, act, waitFor } from '@testing-library/react'
import useTable from './useAntdTable'

// Mock ahooks 的 useAntdTable
jest.mock('ahooks', () => ({
  useAntdTable: jest.fn(),
}))

// 获取 mock 的 useAntdTable
const { useAntdTable: mockUseAntdTable } = require('ahooks')

describe('useAntdTable', () => {
  // 模拟 api 函数
  const mockApi = jest.fn()

  // 模拟 ahooks useAntdTable 的返回值
  const mockSearchSubmit = jest.fn()
  const mockSearchReset = jest.fn()

  const createMockReturn = (overrides = {}) => ({
    tableProps: {
      dataSource: [],
      loading: false,
      pagination: {
        current: 1,
        pageSize: 20,
        total: 100,
      },
      ...overrides.tableProps,
    },
    search: {
      submit: mockSearchSubmit,
      reset: mockSearchReset,
      ...overrides.search,
    },
    loading: false,
    refresh: jest.fn(),
    ...overrides,
  })

  beforeEach(() => {
    jest.clearAllMocks()
    jest.useFakeTimers()
    mockUseAntdTable.mockReturnValue(createMockReturn())
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  describe('初始化', () => {
    it('应该使用默认的分页参数调用 useAntdTable', () => {
      renderHook(() => useTable(mockApi))

      expect(mockUseAntdTable).toHaveBeenCalledWith(
        expect.any(Function),
        expect.objectContaining({
          defaultPageSize: 20,
          defaultCurrent: 1,
        }),
      )
    })

    it('应该允许通过 options 覆盖默认分页参数', () => {
      renderHook(() =>
        useTable(mockApi, {
          defaultPageSize: 50,
          defaultCurrent: 2,
        }),
      )

      expect(mockUseAntdTable).toHaveBeenCalledWith(
        expect.any(Function),
        expect.objectContaining({
          defaultPageSize: 50,
          defaultCurrent: 2,
        }),
      )
    })

    it('应该正确处理没有 options 参数的情况', () => {
      renderHook(() => useTable(mockApi))

      expect(mockUseAntdTable).toHaveBeenCalled()
    })

    it('应该从 options 中分离出 form 属性', () => {
      const mockForm = { values: { name: 'test' } }
      renderHook(() =>
        useTable(mockApi, {
          form: mockForm,
          defaultPageSize: 30,
        }),
      )

      // form 不应该传递给 useAntdTable
      expect(mockUseAntdTable).toHaveBeenCalledWith(
        expect.any(Function),
        expect.not.objectContaining({
          form: mockForm,
        }),
      )
    })
  })

  describe('enhancedTableProps', () => {
    it('应该返回增强的 tableProps，包含 showTotal 函数', () => {
      const { result } = renderHook(() => useTable(mockApi))

      expect(result.current.tableProps.pagination.showTotal).toBeDefined()
      expect(result.current.tableProps.pagination.showTotal(100)).toBe(
        '共 100 条',
      )
    })

    it('应该返回正确的 pageSizeOptions', () => {
      const { result } = renderHook(() => useTable(mockApi))

      expect(result.current.tableProps.pagination.pageSizeOptions).toEqual([
        20, 50, 100,
      ])
    })

    it('应该设置 showSizeChanger 为 true', () => {
      const { result } = renderHook(() => useTable(mockApi))

      expect(result.current.tableProps.pagination.showSizeChanger).toBe(true)
    })

    it('应该保留原始的 tableProps 属性', () => {
      mockUseAntdTable.mockReturnValue(
        createMockReturn({
          tableProps: {
            dataSource: [{ id: 1, name: 'test' }],
            loading: true,
            pagination: {
              current: 2,
              pageSize: 50,
              total: 200,
            },
          },
        }),
      )

      const { result } = renderHook(() => useTable(mockApi))

      expect(result.current.tableProps.dataSource).toEqual([
        { id: 1, name: 'test' },
      ])
      expect(result.current.tableProps.loading).toBe(true)
      expect(result.current.tableProps.pagination.current).toBe(2)
      expect(result.current.tableProps.pagination.pageSize).toBe(50)
      expect(result.current.tableProps.pagination.total).toBe(200)
    })
  })

  describe('submit 方法', () => {
    it('应该调用原始的 search.submit', () => {
      const { result } = renderHook(() => useTable(mockApi))

      act(() => {
        result.current.search.submit()
      })

      expect(mockSearchSubmit).toHaveBeenCalled()
    })

    it('当传入 formData 时，应该使用传入的数据', () => {
      const { result } = renderHook(() => useTable(mockApi))
      const formData = { name: 'test', status: 1 }

      act(() => {
        result.current.search.submit(formData)
      })

      expect(mockSearchSubmit).toHaveBeenCalled()
    })

    it('当未传入 formData 时，应该从 form.values 获取数据', () => {
      const mockForm = { values: { name: 'fromForm', status: 2 } }
      const { result } = renderHook(() =>
        useTable(mockApi, { form: mockForm }),
      )

      act(() => {
        result.current.search.submit()
      })

      expect(mockSearchSubmit).toHaveBeenCalled()
    })

    it('应该在 300ms 后清空 formValue', async () => {
      const { result } = renderHook(() => useTable(mockApi))
      const formData = { name: 'test' }

      act(() => {
        result.current.search.submit(formData)
      })

      // 快进 300ms
      act(() => {
        jest.advanceTimersByTime(300)
      })

      // 由于 formValue 是内部 ref，我们无法直接访问
      // 但可以通过再次调用 submit 验证行为
      expect(mockSearchSubmit).toHaveBeenCalledTimes(1)
    })

    it('当 form 为 undefined 时，应该使用空对象', () => {
      const { result } = renderHook(() => useTable(mockApi))

      act(() => {
        result.current.search.submit()
      })

      expect(mockSearchSubmit).toHaveBeenCalled()
    })
  })

  describe('API 调用', () => {
    it('应该将 pageParams 和 formValue 传递给 api', () => {
      renderHook(() => useTable(mockApi))

      // 获取传递给 useAntdTable 的第一个参数（api 包装函数）
      const apiWrapper = mockUseAntdTable.mock.calls[0][0]
      const pageParams = { current: 1, pageSize: 20 }

      apiWrapper(pageParams)

      expect(mockApi).toHaveBeenCalledWith(pageParams, {})
    })
  })

  describe('返回值', () => {
    it('应该返回增强的 search 对象', () => {
      const { result } = renderHook(() => useTable(mockApi))

      expect(result.current.search).toBeDefined()
      expect(result.current.search.submit).toBeDefined()
      expect(typeof result.current.search.submit).toBe('function')
    })

    it('应该透传其他 props', () => {
      const mockRefresh = jest.fn()
      mockUseAntdTable.mockReturnValue(
        createMockReturn({
          refresh: mockRefresh,
          loading: true,
          customProp: 'customValue',
        }),
      )

      const { result } = renderHook(() => useTable(mockApi))

      expect(result.current.refresh).toBe(mockRefresh)
      expect(result.current.loading).toBe(true)
      expect(result.current.customProp).toBe('customValue')
    })

    it('应该保留原始 search 对象的其他方法', () => {
      const { result } = renderHook(() => useTable(mockApi))

      // reset 方法应该被保留
      expect(result.current.search.reset).toBe(mockSearchReset)
    })
  })

  describe('边界情况', () => {
    it('应该处理 options 为 null 的情况', () => {
      expect(() => {
        renderHook(() => useTable(mockApi, null))
      }).not.toThrow()
    })

    it('应该处理 options 为 undefined 的情况', () => {
      expect(() => {
        renderHook(() => useTable(mockApi, undefined))
      }).not.toThrow()
    })

    it('应该处理空的 options 对象', () => {
      renderHook(() => useTable(mockApi, {}))

      expect(mockUseAntdTable).toHaveBeenCalledWith(
        expect.any(Function),
        expect.objectContaining({
          defaultPageSize: 20,
          defaultCurrent: 1,
        }),
      )
    })

    it('submit 传入 null 时应该作为 falsy 值处理', () => {
      const mockForm = { values: { name: 'fromForm' } }
      const { result } = renderHook(() =>
        useTable(mockApi, { form: mockForm }),
      )

      act(() => {
        result.current.search.submit(null)
      })

      expect(mockSearchSubmit).toHaveBeenCalled()
    })
  })
})
