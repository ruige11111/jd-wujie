import React, { useState } from 'react'
import { Modal, Button, Tree } from 'antd'
import { CloseOutlined } from '@ant-design/icons'
import styles from './index.less'
import classNames from 'classnames'

const CodePreview = ({ visible, onClose }) => {
  // 文件树数据
  const treeData = [
    {
      title: '.github',
      key: 'github',
      children: [],
    },
    {
      title: 'backend',
      key: 'backend',
      children: [],
    },
    {
      title: 'common',
      key: 'common',
      children: [],
    },
    {
      title: 'frontend',
      key: 'frontend',
      children: [],
    },
    {
      title: 'docs',
      key: 'docs',
      children: [],
    },
    {
      title: 'frontend',
      key: 'frontend2',
      children: [],
    },
    {
      title: 'test',
      key: 'test',
      children: [],
    },
    {
      title: 'ui',
      key: 'ui',
      children: [],
    },
    {
      title: '.gitattributes',
      key: 'gitattributes',
      isLeaf: true,
    },
    {
      title: '.gitignore',
      key: 'gitignore',
      isLeaf: true,
    },
    {
      title: 'AUTHORS',
      key: 'AUTHORS',
      isLeaf: true,
    },
    {
      title: 'CODE_OF_CONDUCT.md',
      key: 'CODE_OF_CONDUCT',
      isLeaf: true,
    },
    {
      title: 'CONTRIBUTING.md',
      key: 'CONTRIBUTING',
      isLeaf: true,
    },
    {
      title: 'LICENSE',
      key: 'LICENSE',
      isLeaf: true,
    },
    {
      title: 'LICENSE-APACHE',
      key: 'LICENSE-APACHE',
      isLeaf: true,
    },
    {
      title: 'Makefile',
      key: 'Makefile',
      isLeaf: true,
    },
    {
      title: 'README.md',
      key: 'README',
      isLeaf: true,
    },
    {
      title: 'README_CN.md',
      key: 'README_CN',
      isLeaf: true,
    },
    {
      title: 'rust.json',
      key: 'rust',
      isLeaf: true,
    },
  ]

  // 当前选中的文件
  const [selectedFile, setSelectedFile] = useState('package.json')

  // 示例代码内容
  const codeContent = `{
  "name": "my-project",
  "version": "1.0.0",
  "description": "This is a sample project",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "test": "jest",
    "build": "webpack"
  },
  "keywords": [
    "sample",
    "project",
    "demo"
  ],
  "author": "",
  "license": "MIT",
  "dependencies": {
    "express": "^4.17.1",
    "react": "^17.0.2",
    "react-dom": "^17.0.2"
  },
  "devDependencies": {
    "jest": "^27.0.6",
    "webpack": "^5.44.0",
    "webpack-cli": "^4.7.2"
  }
}`

  // 处理文件选择
  const handleFileSelect = (selectedKeys, info) => {
    if (selectedKeys.length > 0) {
      setSelectedFile(selectedKeys[0])
    }
  }

  // 步骤数据
  const steps = [
    {
      id: 1,
      title: '获取变化代码并创建代码库',
      status: 'done',
    },
    {
      id: 2,
      title: '创建应用',
      status: 'current',
    },
  ]

  return (
    <Modal
      title="详情"
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
      className={styles.codePreviewModal}
      closeIcon={<CloseOutlined />}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.title}>硬编码创建步骤</div>
        </div>

        <div className={styles.content}>
          <div className={styles.sidebar}>
            <div className={styles.steps}>
              {steps.map((step) => (
                <div
                  key={step.id}
                  className={classNames(styles.step, {
                    [styles.done]: step.status === 'done',
                    [styles.current]: step.status === 'current',
                  })}
                >
                  <div className={styles.stepDot}></div>
                  <div className={styles.stepTitle}>{step.title}</div>
                </div>
              ))}
            </div>

            <div className={styles.fileTree}>
              <Tree
                treeData={treeData}
                onSelect={handleFileSelect}
                defaultExpandedKeys={['github']}
                selectedKeys={[selectedFile]}
                showLine={{ showLeafIcon: false }}
                showIcon={false}
              />
            </div>
          </div>

          <div className={styles.codeView}>
            <div className={styles.codeHeader}>
              <span>{selectedFile}</span>
            </div>
            <pre className={styles.codeContent}>
              <code>{codeContent}</code>
            </pre>
          </div>
        </div>

        <div className={styles.footer}>
          <Button onClick={onClose}>下载代码</Button>
        </div>
      </div>
    </Modal>
  )
}

export default CodePreview
