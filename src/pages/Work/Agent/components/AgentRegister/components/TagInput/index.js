import React from 'react'
import { Select, message } from 'antd'

const SmartTagSelect = ({ value = [],
  className,
  onChange, placeholder }) => {
  const MAX_COUNT = 5

  const handleChange = (newValue) => {
    if (newValue.length > MAX_COUNT) {
      message.warning(`最多只能添加 ${MAX_COUNT} 个标签`)
      onChange(newValue.slice(0, MAX_COUNT))
      return
    }
    onChange(newValue)
  }

  return (
    <Select
      mode="tags"
      value={value}
      className={className}
      onChange={handleChange}
      placeholder={placeholder || `请添加自定义标签，填写后按回车，最多${MAX_COUNT}个`}
      style={{ width: '100%' }}
      // showArrow={false}
      open={false}
    />
  )
}

export default SmartTagSelect
