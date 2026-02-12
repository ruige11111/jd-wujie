import React, { useState } from 'react'
import { Input } from 'antd'
import { useAtom } from 'jotai'
import { SearchOutlined } from '@ant-design/icons'
import { keyWordAtom } from '@/store/home.js'
import classNames from 'classnames'
import LabelInput from '@/components/LabelInput'
import css from './index.less'

const Search = (props) => {
  const { onSearch = () => {}, className = '', placeholder } = props
  const [deepSeek, setDeepSeek] = useState(false)
  const [keyWordStore, setKeyWordStore] = useAtom(keyWordAtom)
  const [isFocus, setIsFocus] = useState(false)

  return (
    <div className={classNames(css['search-wrapper'], className, isFocus ? css.focus : '')}>
      {/* <SearchOutlined /> */}
      <LabelInput
        className={css['search-wrapper-input']}
        allowClear
        value={keyWordStore}
        onChange={(e) => {
          const { value: val } = e.target
          setKeyWordStore(val)
        }}
        onBlur={() => {
          setIsFocus(false)
        }}
        onFocus={() => {
          setIsFocus(true)
        }}
        onPressEnter={(e) => {
          const { value } = e.target
          onSearch({
            value,
            type: deepSeek,
          })
          setKeyWordStore(value)
        }}
        placeholder={placeholder}
      />
      <span
        onClick={() => {
          onSearch({
            value: keyWordStore,
            type: deepSeek,
          })
        }}
        className={css['search-wrapper-bg']}
      >
        <SearchOutlined />
      </span>
    </div>
  )
}

export default React.memo(Search)
