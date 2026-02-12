import React, { useState, useEffect } from 'react'
import { Select, Tag } from 'antd'
import { useAtom } from 'jotai'
import { userInfoAtom } from '@/store/common.js'
import { searchUsers } from '@/api/common'

const { Option } = Select

const FixedOrderMultiSelect = ({ value, onChange }) => {
  const [userInfo] = useAtom(userInfoAtom)
  const [options, setOptions] = useState([])
  const [loading, setLoading] = useState(false)

  // 所有选中的值（包含默认值 + 用户选择）
  const [valueArray, setValueArray] = useState([userInfo.userName]) // 初始化默认值
  const handleSearch = (keyword) => {
    setLoading(true)
    searchUsers({
      keyword,
    })
      .then((data) => {
        setOptions(data || [])
        setLoading(false)
      })
      .catch((error) => {
        console.error('加载站点用户出错:', error)
        setLoading(false)
      })
  }
  useEffect(() => {
    if (!value) {
      onChange && onChange([userInfo.userName].join(','))
    } else {
      setValueArray(value.split(','))
    }
  }, [value])

  const handleChange = (newValue) => {
    const userSelected = newValue.filter((v) => v !== userInfo.userName)
    const nextValue = [userInfo.userName, ...userSelected]
    // setValue(nextValue);
    onChange && onChange(nextValue.join(','))
  }

  // 自定义过滤函数，同时匹配用户名和真实姓名
  const filterOption = (input, option) => {
    if (!input) return true

    const userName = option.value.toLowerCase()
    const realName =
      option.children && typeof option.children === 'string' ? option.children.toLowerCase() : ''

    // 从 "realName(userName)" 格式中提取信息
    const optionText = option.children ? String(option.children).toLowerCase() : ''

    return (
      userName.includes(input.toLowerCase()) ||
      realName.includes(input.toLowerCase()) ||
      optionText.includes(input.toLowerCase())
    )
  }

  // 自定义 tag 渲染：受保护项不可关闭
  const tagRender = (props) => {
    const { label, value, closable, onClose } = props
    const isProtected = userInfo.userName === value
    if (isProtected) {
      return (
        <Tag
          style={{
            marginRight: 4,
            backgroundColor: '#d6e3fd',
            color: '#102d68',
            border: '1px solid #d6e3fd',
          }}
        >
          我
        </Tag>
      )
    } else {
      return (
        <Tag
          closable={closable && !isProtected}
          onClose={onClose}
          style={{
            marginRight: 4,
            backgroundColor: '#f0f0f0',
            color: '#8c8c8c',
            border: '1px solid #d9d9d9',
          }}
          // style={{
          //   marginRight: 4,
          //   backgroundColor: '#e6f7ff',
          //   color: '#1890ff',
          //   border: '1px solid #91d5ff',
          // }}
        >
          {label}
        </Tag>
      )
    }
  }

  return (
    <Select
      mode="multiple"
      placeholder="请输入用户ERP搜索"
      value={valueArray}
      onChange={handleChange}
      onSearch={handleSearch}
      notFoundContent={loading ? '加载中...' : '无匹配结果'}
      optionFilterProp="children"
      filterOption={filterOption}
      showSearch={true}
      loading={loading}
      maxCount={5}
      tagRender={tagRender}
      style={{ width: '100%' }}
    >
      {options.map((option) => (
        <Option key={option.userName} value={option.userName}>
          {option.realName}({option.userName})
        </Option>
      ))}
    </Select>
  )
}

export default FixedOrderMultiSelect
