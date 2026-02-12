import React, { useState } from 'react'
import { Modal, Button, Space } from 'antd'
import { CloseOutlined } from '@ant-design/icons'
import styles from './index.less'
import classNames from 'classnames'

const StepDetail = ({ visible, onClose, onCodePreview }) => {
  // 步骤数据
  const steps = [
    {
      id: 1,
      title: '获取变化代码并并创建代码库',
      content: ['1.获取', '2.创建'],
    },
    {
      id: 2,
      title: '创建应用',
      content: ['1.创建', '2.应用'],
    },
    {
      id: 3,
      title: '创建应用分组',
      content: ['1.创建', '2.分组'],
    },
    {
      id: 4,
      title: '创建默认的构建任务及其配置',
      content: ['1.创建', '2.任务', '3.配置', '4.构建', '5.部署'],
    },
    {
      id: 5,
      title: '生成镜像，创建实例',
      content: ['1.生成', '2.创建'],
    },
  ]

  // 当前激活的步骤
  const [currentStep, setCurrentStep] = useState(1)

  return (
    <Modal
      title="详情"
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
      className={styles.stepDetailModal}
      closeIcon={<CloseOutlined />}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.title}>硬编码创建步骤</div>
        </div>

        <div className={styles.content}>
          <div className={styles.timeline}>
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={classNames(styles.timelineItem, {
                  [styles.active]: step.id <= currentStep,
                })}
              >
                <div className={styles.timelineDot}></div>
                {index < steps.length - 1 && <div className={styles.timelineLine}></div>}
                <div className={styles.timelineContent}>
                  <div className={styles.timelineTitle}>{step.title}</div>
                  <div className={styles.timelineDetail}>
                    {step.content.map((item, i) => (
                      <div key={i} className={styles.timelineDetailItem}>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.footer}>
          <Space>
            <Button type="primary" onClick={onClose}>
              确定
            </Button>
            <Button onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}>上一步</Button>
            <Button onClick={onCodePreview}>代码预览</Button>
          </Space>
        </div>
      </div>
    </Modal>
  )
}

export default StepDetail
