import React from 'react'
import { Button } from 'antd'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1 style={{ fontSize: 48, marginBottom: 16 }}>404</h1>
      <p style={{ color: '#666', marginBottom: 24 }}>页面不存在或没有访问权限</p>
      <Link to="/work/agent">
        <Button type="primary">返回工作台</Button>
      </Link>
    </div>
  )
}
