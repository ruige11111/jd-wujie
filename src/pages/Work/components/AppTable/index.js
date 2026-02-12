import React from 'react'
import { Table, Input, Button, Tag, Tooltip } from 'antd'
import { SearchOutlined, PlusOutlined, ImportOutlined, MoreOutlined } from '@ant-design/icons'
import styles from './index.less'
import classNames from 'classnames'

const { Search } = Input

const AppTable = ({ onCreateApp }) => {
  // 表格列配置
  const columns = [
    {
      title: '应用名称',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div className={styles.appNameCell}>
          <div className={styles.appName}>{text}</div>
          <div className={styles.appId}>ID: {record.id}</div>
        </div>
      ),
    },
    {
      title: 'Agent类型',
      dataIndex: 'agentType',
      key: 'agentType',
      render: (text, record) => (
        <div className={styles.agentTypeCell}>
          <div className={classNames(styles.agentTypeIcon, styles[record.agentTypeClass])}></div>
          <span>{text}</span>
        </div>
      ),
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '唯一标识',
      dataIndex: 'uniqueId',
      key: 'uniqueId',
    },
    {
      title: '最近编辑',
      dataIndex: 'lastEdit',
      key: 'lastEdit',
    },
    {
      title: '版本',
      dataIndex: 'version',
      key: 'version',
    },
    {
      title: '负责人',
      dataIndex: 'owner',
      key: 'owner',
      render: (text) => (
        <div className={styles.ownerCell}>
          <div className={styles.ownerAvatar}>{text.substring(0, 1)}</div>
          <span>{text}</span>
        </div>
      ),
    },
    {
      title: '发布状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'default'
        if (status === '已发布') {
          color = 'success'
        } else if (status === '开发中') {
          color = 'processing'
        } else if (status === '审核中') {
          color = 'warning'
        }
        return <Tag color={color}>{status}</Tag>
      },
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Tooltip title="更多操作">
          <Button type="text" icon={<MoreOutlined />} className={styles.actionButton} />
        </Tooltip>
      ),
    },
  ]

  // 表格数据
  const data = [
    {
      key: '1',
      name: '商品标题生成',
      id: 'xxxxxxxxxxxx',
      agentType: 'single-agent',
      agentTypeClass: 'singleAgent',
      description: '-',
      uniqueId: 'xxxxxx',
      lastEdit: '2025-08-07 13:55:40',
      version: '0.0.1',
      owner: '张三',
      status: '已发布',
    },
    {
      key: '2',
      name: '点评文案生成',
      id: 'xxxxxxxxxxxx',
      agentType: 'workflow',
      agentTypeClass: 'workflow',
      description: '-',
      uniqueId: '-',
      lastEdit: '2025-08-07 13:55:40',
      version: '0.0.1',
      owner: '张三',
      status: '已发布',
    },
    {
      key: '3',
      name: '智能客服助手',
      id: 'xxxxxxxxxxxx',
      agentType: 'multi-agent',
      agentTypeClass: 'multiAgent',
      description: '-',
      uniqueId: '-',
      lastEdit: '2025-08-07 13:55:40',
      version: '0.0.1',
      owner: '张三',
      status: '审核中',
    },
  ]

  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableHeader}>
        <div className={styles.tableSearch}>
          <Search
            placeholder="Search"
            allowClear
            className={styles.searchInput}
            prefix={<SearchOutlined />}
          />
        </div>
        <div className={styles.tableActions}>
          <Button icon={<ImportOutlined />} className={styles.importButton}>
            导入应用
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className={styles.addButton}
            onClick={onCreateApp}
          >
            新增应用
          </Button>
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={data}
        className={styles.appTable}
        pagination={false}
        size="middle"
      />
    </div>
  )
}

export default AppTable
