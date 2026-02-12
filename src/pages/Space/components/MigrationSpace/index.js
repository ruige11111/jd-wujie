import React, { useState, useCallback, useEffect } from 'react'
import { Modal, Button, Form, Input, message } from '@jd/jdesign-react'
import { useParams } from 'react-router-dom'
import { getUserInfo } from '@/api/common.js'
import { spaceChangeOwner, querySpaceMember } from '@/api/space'
import css from './index.less'

const MigrationSpace = ({ fetchList }) => {
  const [form] = Form.useForm()
  const [show, setShowModal] = useState(false)
  const { spaceId: id } = useParams()

  const onFinish = async (values) => {
    const { erp } = values
    try {
      const res = await getUserInfo({
        erpList: [erp],
      })
      const user = res?.[0]
      if (!user.realName) {
        message.error('该用户不存在, 请输入正确的ERP')
        return
      } else {
        await spaceChangeOwner({
          spaceId: id,
          newOwnerErp: erp,
        })
        await fetchList()
        setShowModal(false)
      }
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    if (show) {
      form.resetFields()
    }
  }, [show, form])

  return (
    <>
      <Button
        onClick={() => {
          setShowModal(true)
        }}
        type="link"
      >
        移交
      </Button>
      <Modal
        title="转交所有者"
        open={show}
        onCancel={() => {
          setShowModal(false)
        }}
        width={500}
        footer={null}
      >
        <Form form={form} name="migration-space" onFinish={onFinish} autoComplete="off" className={css.form}> 
          <Form.Item label="ERP" name="erp" rules={[{ required: true, message: '请输入erp' }]}>
            <Input placeholder="请输入erp" />
          </Form.Item>
          <div className={css.footer}>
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
    </>
  )
}

export default React.memo(MigrationSpace)
