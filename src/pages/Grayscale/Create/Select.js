import { Select } from 'antd'

const StringSelect = ({ value, onChange, ...restProps }) => {
  // 将字符串转为数组（处理 null/undefined/空字符串）
  const stringValue = value || ''
  const valueArray = stringValue ? stringValue.split(',').filter((item) => item.trim() !== '') : []

  // 将数组转回逗号分隔字符串
  const handleChange = (newValueArray) => {
    const newString = newValueArray.join(',')
    onChange?.(newString)
  }

  return <Select mode="multiple" value={valueArray} onChange={handleChange} {...restProps} />
}

export default StringSelect
