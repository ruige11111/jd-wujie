import React, { useEffect, useMemo } from 'react'
import { Modal, Radio, Input, Form, Button, message } from '@jd/jdesign-react'
import styles from './index.less'
import { getUserInfo } from '@/api/common'

const AddMember = ({ showModal, setShowModal, onChange }) => {
  const [form] = Form.useForm()

  useEffect(() => {
    if (showModal) {
      form.resetFields()
      form.setFieldsValue({
        erp: '',
        role: 1,
      })
    }
  }, [showModal])

  const onFinish = async (values) => {
    const { erp, role } = values
    try {
      const REG = new RegExp(',|，')
      const res = await getUserInfo({
        erpList: [...new Set(erp.split(REG).map((item) => item.trim()))],
      })
      // 正确用户
      const correct = res.filter((ele) => ele.email)
      // 不存在用户
      const error = res.filter((ele) => !ele.email).map((ele) => ele.userName)
      if (error.length) {
        message.error(error.join(',') + '不存在')
        return
      }
      onChange(
        correct.map((ele) => ({
          erp: ele.userName,
          userType: role,
          name: ele.realName,
        })),
      )
      setShowModal(false)
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <Modal
      title="添加成员"
      footer={null}
      onCancel={() => {
        setShowModal(false)
      }}
      open={showModal}
      width={506}
    >
      <Form
        name="basic"
        initialValues={{}}
        className={styles.form}
        form={form}
        onFinish={onFinish}
        labelCol={{ span: 5 }}
      >
        <Form.Item label="角色" name="role" rules={[{ required: true, message: '请选择角色' }]}>
          <Radio.Group
            options={[
              { label: '普通成员', value: 1 },
              { label: '管理员', value: 0 },
            ]}
          ></Radio.Group>
        </Form.Item>
        <Form.Item label="成员" name="erp" rules={[{ required: true, message: '请输入成员' }]}>
          <Input  placeholder="输入ERP，多个用,分隔" />
        </Form.Item>
        <div className={styles.footer}>
          <Button htmlType="submit" type="primary">
            确认
          </Button>
          <Button
            onClick={() => {
              form.resetFields()
              setShowModal(false)
            }}
            ghost
          >
            取消
          </Button>
        </div>
      </Form>
    </Modal>
  )
}

export default AddMember
