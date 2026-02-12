import React, { useEffect, useState, forwardRef, useImperativeHandle } from 'react'
import { Modal, Form, Select, Button, message } from 'antd'
import { useAtom } from 'jotai'
import { selectedSpaceAtom } from '@/store/common.js'
import { importJdosApp } from '@/api/agentManage'
import { getJdosApp } from '@/api/common.js'

const SyncJodsModal = forwardRef(({ onOk, spaceId }, ref) => {
  const [appId, setAppId] = useState(undefined)
  const [jdosOptions, setJdosOptions] = useState('')
  const [selectedSpace] = useAtom(selectedSpaceAtom)
  const [visible, setVisible] = useState(false)
  const changeOpen = (data) => {
    setVisible(data)
  }
  useImperativeHandle(ref, () => ({
    changeOpen,
  }))

  const fetchJdosOptions = async () => {
    try {
      const res = await getJdosApp({
        pageNum: 1,
        pageSize: 100,
        // spaceId: selectedSpace?.id
      })
      const next = res?.content?.map((item) => {
        return {
          ...item,
          label: `${item.nickname}(${item.appName})`,
          value: item.id,
        }
      })
      setJdosOptions(next)
    } catch (error) {
      console.error(error)
    } finally {
    }
  }

  useEffect(() => {
    fetchJdosOptions()
  }, [])

  const handleOk = async () => {
    try {
      const current = jdosOptions.find((item) => item.value === appId)
      const data = await importJdosApp({
        spaceId: spaceId || selectedSpace?.id,
        appId,
        appName: current?.appName,
        nickName: current?.nickname,
      })
      if (data) {
        message.success('同步成功')
        onOk && onOk()
      }
    } catch (error) {
      console.error(error)
      message.error('同步失败')
    } finally {
      onCancel()
    }
  }
  const onCancel = () => {
    changeOpen(false)
    setAppId(undefined)
  }

  return (
    <Modal
      title="同步Jods应用"
      open={visible}
      onCancel={onCancel}
      footer={[
        <Button key="ok" type="primary"
          style={{ background: '#303030' }}
          onClick={handleOk}>
          确定
        </Button>,
        <Button key="cancel" onClick={onCancel}>
          取消
        </Button>,
      ]}
      centered
      width={500}
    >
      <Form layout="horizontal" style={{ marginTop: 20 }}>
        <Form.Item label="应用名称">
          <Select
            showSearch
            value={appId}
            filterOption={(input, option) =>
              (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
            }
            options={jdosOptions}
            placeholder="请选择应用"
            onChange={setAppId}
          ></Select>
        </Form.Item>
      </Form>
    </Modal>
  )
})

export default SyncJodsModal
