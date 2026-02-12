import React, { useState, useEffect } from 'react'
import { Modal, InputNumber, Button, Form } from 'antd'

const AdjustLimitModal = ({ visible, onCancel, onOk, currentLimit }) => {
  const [limitValue, setLimitValue] = useState(currentLimit)

  const handleOk = () => {
    onOk(limitValue) // 将新限流值传回父组件
  }
  useEffect(() => {
    if (visible) {
      setTimeout(() => {
        document.querySelector('.ant-input-number-input').focus()
      }, 100)
    }
  }, [visible])
  useEffect(() => {
    if (currentLimit) {
      setLimitValue(currentLimit)
    }
  }, [currentLimit])

  return (
    <Modal
      title="调整调用限流值"
      open={visible}
      onCancel={onCancel}
      footer={[
        // <Button key="cancel" onClick={onCancel}>
        //   取消
        // </Button>,
        <Button
          key="ok"
          type="primary"
          style={{ backgroundColor: '#000', borderColor: '#000' }}
          onClick={handleOk}
        >
          提交修改
        </Button>,
      ]}
      centered
      width={400}
    >
      <Form layout="horizontal" labelCol={{ span: 0 }} wrapperCol={{ span: 24 }}>
        <Form.Item>
          <InputNumber
            value={limitValue}
            onChange={setLimitValue}
            rules={[
              { required: true, message: '请输入限流值' },
              { type: 'integer', min: 1, message: '限流值必须大于0' },
            ]}
            min={1}
            max={999999}
            style={{ width: '100%' }}
            addonAfter="qps"
            placeholder="请输入限流值"
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AdjustLimitModal
