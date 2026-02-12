import React, { forwardRef, useImperativeHandle, useState, useEffect, useCallback } from 'react'
import { Drawer, Form, Input, Cascader, Button, Space } from '@jd/jdesign-react'
import styles from './index.less'

const CreateModelDrawer = forwardRef(({ info, categoryList, onSubmit }, ref) => {
  const [visible, setVisible] = useState(false)
  const [form] = Form.useForm()

  useEffect(() => {
    if (form && info && visible) {
      form.setFieldsValue({
        ...info,
      })
    }
  }, [info, form, visible])

  const handleChangeOpen = (data) => {
    setVisible(data)
  }

  useImperativeHandle(ref, () => ({
    handleChangeOpen,
  }))

  const onFinish = (values) => {
    // console.log('提交的表单值:', values)
    let params = { ...values }
    if (info) {
      params = {
        ...info,
        ...values,
      }
    }
    onSubmit(params)
    onClose()
  }

  const onClose = () => {
    handleChangeOpen(false)
    form.resetFields()
  }

  return (
    <Drawer
      title={info?.id ? '编辑模型' : '创建新模型'}
      width={720}
      onClose={onClose}
      open={visible}
      bodyStyle={{ paddingBottom: 80 }}
      className={styles.drawer}
      footer={
        <Space>
          <Button
            type="primary"
            onClick={() => form.submit()}
            className={styles.subBtn}
          >
            {info?.id ? '编辑模型' : '创建模型'}
          </Button>
          <Button ghost onClick={onClose}>取消</Button>
        </Space>
      }
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          modelType: 'text-generation',
        }}
      >
        {/* 基本信息 */}
        <div className={styles.subTit}>基本信息</div>
        <Form.Item
          name="modelName"
          label="模型名称"
          rules={[
            { required: true, message: '请输入模型名称' },
            { max: 30, message: '模型名称最多不得超过30个字符' }
          ]}
        >
          <Input placeholder="请输入模型名称" />
        </Form.Item>

        <Form.Item
          name="description"
          label="模型描述"
          rules={[
            { required: true, message: '请输入模型功能描述' },
            { max: 100, message: '模型描述最多不得超过100个字符' }
          ]}
        >
          <Input.TextArea
            rows={4}
            showCount
            maxLength={100}
            placeholder="请输入模型功能描述"
            style={{ resize: 'none' }}
          />
        </Form.Item>

        <Form.Item
          name="category"
          label="模型类型"
          rules={[{ required: true, message: '请选择模型类型' }]}
        >
          <Cascader options={categoryList} placeholder="请选择模型类型" />
        </Form.Item>

        {/* 部署配置 */}
        <div className={styles.subTit}>部署配置</div>
        <Form.Item
          name="url"
          label="请求链接"
          rules={[{ required: true, message: '请输入请求链接' }]}
        >
          <Input placeholder="https://your-model-api.com/v1" />
        </Form.Item>
        {/* rules={[{ required: true, message: '请输入 API 密钥' }]} */}
        <Form.Item
          name="secretKey"
          label="API 密钥"
        >
          <Input.Password placeholder="请输入 API 密钥" autoComplete="current-password" />
        </Form.Item>
      </Form>
    </Drawer>
  )
})

export default CreateModelDrawer
