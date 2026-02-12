import React from 'react'
import { useEffect } from 'react'

const JsonEditor = ({ value = '', onChange, status, ...props }) => {
  const handleChange = (e) => {
    onChange(e.target.value)
  }

  const handleBlur = (e) => {
    const val = e.target.value.trim()
    if (val) {
      try {
        const formatted = JSON.stringify(JSON.parse(val), null, 2)
        onChange(formatted)
      } catch (e) {
        onChange(val)
      }
    }
  }
  useEffect(() => {
    if (value) {
      handleBlur({
        target: {
          value,
        },
      })
    }
  }, [])

  return (
    <textarea
      value={value}
      onChange={handleChange}
      onBlur={handleBlur}
      spellCheck={false}
      style={{
        width: '100%',
        height: '200px',
        fontFamily: 'Menlo, Monaco, "Courier New", monospace',
        fontSize: '14px',
        padding: '8px',
        border: status === 'error' ? '1px solid red' : '1px solid #d9d9d9',
        borderRadius: '4px',
        lineHeight: 1.5,
        resize: 'vertical',
        ...props.style,
      }}
      placeholder="请输入 JSON"
      {...props}
    />
  )
}

export default React.memo(JsonEditor)
