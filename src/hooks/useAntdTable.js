import { useAntdTable } from 'ahooks'
import { useRef } from 'react'

const useTable = (api, options) => {
  const formValue = useRef({})
  const { form, ...otherOptions } = options || {}

  // 设置默认分页参数
  const defaultOptions = {
    defaultPageSize: 20,
    defaultCurrent: 1,
    ...otherOptions,
  }

  const { tableProps, search, ...otherProps } = useAntdTable(
    (pageParams) => api(pageParams, formValue.current || {}),
    defaultOptions,
  )

  // 确保分页配置正确传递到Table组件
  const enhancedTableProps = {
    ...tableProps,
    pagination: {
      ...tableProps.pagination,
      showTotal: (total) => `共 ${total} 条`,
      pageSizeOptions: [20, 50, 100],
      showSizeChanger: true,
    },
  }

  const submit = (formData) => {
    if (formData) {
      formValue.current = { ...formData }
    } else {
      formValue.current = { ...(form?.values || {}) }
    }
    search.submit()
    setTimeout(() => {
      formValue.current = {}
    }, 300)
  }
  return {
    ...otherProps,
    tableProps: enhancedTableProps,
    search: {
      ...search,
      submit,
    },
  }
}

export default useTable
