import React, { useState } from 'react'
import { Button, Modal } from 'antd'
import { PlusOutlined, BarsOutlined, UserOutlined, TeamOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import styles from './index.less'
import total from '@/less/index.less'

const Create = ({ workflowList, setWorkflowList }) => {
  const navigate = useNavigate()
  const [modalVisible, setModalVisible] = useState(false)

  // 处理立即创建按钮点击事件
  const handleCreateClick1 = () => {
    const now = new Date()
    const hours = String(now.getHours()).padStart(2, '0')
    const minutes = String(now.getMinutes()).padStart(2, '0')
    const timeString = `${hours}:${minutes}`

    const newWorkflow = {
      id: Date.now(), // 使用时间戳作为唯一ID
      name: `新工作流 ${workflowList.length + 1}`,
      description: '这是一个新创建的工作流',
      icon: <BarsOutlined />,
      tags: ['新建'],
      lastEdited: timeString,
      status: 'stopped',
    }

    setWorkflowList([...workflowList, newWorkflow])
  }

  const handleCreateWork = () => {
    setModalVisible(true)
  }

  const handleCreateClick2 = () => {
    navigate('/work/workflow/new')
  }

  const handleSelectPersonal = () => {
    // 处理选择个人工作流的逻辑
    setModalVisible(false)
    // navigate('/work/workflow/new')
  }

  const handleSelectTeam = () => {
    // 处理选择团队工作流的逻辑
    setModalVisible(false)
    // navigate('/work/workflow/new')
  }

  const handleCancel = () => {
    setModalVisible(false)
  }

  return (
    <>
      <div className={`${styles.workflow} ${total.work}`}>
        <div className={styles.emptyPage}>
          <div className={styles.emptyHeader}>
            <h1 className={styles.emptyTitle} onClick={handleCreateClick1}>
              创建工作流
            </h1>
            <p className={styles.emptySubtitle} onClick={handleCreateClick2}>
              通过模型和工具重构流程
            </p>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              className={styles.createButton}
              size="large"
              onClick={handleCreateWork}
            >
              立即创建
            </Button>
          </div>
        </div>
      </div>
      <Modal
        title="选择工作流类型"
        open={modalVisible}
        onCancel={handleCancel}
        footer={null}
        centered
        width={600}
        className={styles.createModal}
      >
        <div className={styles.workflowTypeContainer}>
          <div className={styles.workflowTypeOption} onClick={handleSelectPersonal}>
            <div className={styles.optionIcon}>
              <UserOutlined />
            </div>
            <div className={styles.optionTitle}>个人工作流</div>
            <div className={styles.optionDesc}>创建个人使用的工作流</div>
          </div>
          <div className={styles.workflowTypeOption} onClick={handleSelectTeam}>
            <div className={styles.optionIcon}>
              <TeamOutlined />
            </div>
            <div className={styles.optionTitle}>团队工作流</div>
            <div className={styles.optionDesc}>创建团队共享的工作流</div>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default Create
