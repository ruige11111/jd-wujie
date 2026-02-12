import React, { useState, useEffect, useCallback, useRef } from 'react'
import { Input, InputNumber, message } from 'antd'

const noop = () => {}

const LabelInput = ({
  value: propValue,
  index = 0,
  labelKey = '',
  onBlur = noop,
  onChange = noop,
  onPressEnter = noop,
  style = {},
  type = 'text',
  allowClear = false,
  allowEmpty = true,
  autoFocus = false,
  disabled = false,
  id,
  className,
  placeholder,
  ...rags
}) => {
  const [innerValue, setInnerValue] = useState(propValue)
  const compositionRef = useRef(false)

  // 同步外部传入的 value
  useEffect(() => {
    setInnerValue(propValue)
  }, [propValue])

  // 输入法状态管理
  const handleComposition = useCallback((e) => {
    if (e.type === 'compositionstart' || e.type === 'compositionupdate') {
      compositionRef.current = true
    } else if (e.type === 'compositionend') {
      compositionRef.current = false
    }
  }, [])

  // 失焦处理
  const handleBlur = useCallback(
    async (e) => {
      const rawValue = e.target.value
      const v = type === 'number' ? +rawValue : rawValue
      if (compositionRef.current) return

      if (!allowEmpty && (typeof v === 'string' ? v.trim() === '' : v === 0)) {
        message.error('空')
        return
      }

      try {
        await onBlur(v, index, labelKey)
      } catch (error) {
        setInnerValue(propValue)
      }
    },
    [onBlur, index, labelKey, allowEmpty, type, propValue],
  )

  // 输入处理
  const handleChange = useCallback(
    (e) => {
      const rawValue = e.target.value
      const newValue = type === 'number' ? rawValue : e?.target?.value

      setInnerValue(newValue)
      onChange(e, index)
    },
    [onChange, index, type],
  )

  // 自动聚焦
  useEffect(() => {
    if (autoFocus) {
      const input = document.getElementById(id)
      input?.focus()
    }
  }, [autoFocus, id])

  const inputProps = {
    value: innerValue,
    style,
    onBlur: handleBlur,
    onChange: handleChange,
    onKeyDown: (e) => e.key === 'Enter' && e.currentTarget.blur(),
    disabled,
    id,
    className,
    placeholder,
    autoFocus,
    ...rags,
  }

  if (onPressEnter) {
    inputProps.onPressEnter = onPressEnter
  }

  return type === 'number' ? (
    <InputNumber {...inputProps} />
  ) : (
    <Input {...inputProps} allowClear={allowClear} />
  )
}

export default React.memo(LabelInput)
