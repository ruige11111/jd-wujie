import React, { useState } from 'react'
import {
  Card,
  Button,
  Row,
  Col,
  Statistic,
  Tabs,
  Select,
  Input,
  Space,
  Switch,
  Typography,
  Tag,
  Dropdown,
} from 'antd'
import {
  PlusOutlined,
  SearchOutlined,
  MoreOutlined,
  BarsOutlined,
  AppstoreOutlined,
  FileTextOutlined,
  CreditCardOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons'
import styles from './WorkflowList.less'
import total from '@/less/index.less'

const { Title, Text } = Typography
const { Option } = Select

const WorkflowList = () => {
  const [activeTab, setActiveTab] = useState('myWorkflows')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [workflowStates, setWorkflowStates] = useState({
    AI发品: true,
    算法数据流加工: false,
    JS文档问答助手: false,
    商详MCP卡片接口: true,
    商品素材生成: true,
    商品标题生成器: false,
  })

  // 统计数据
  const statistics = [
    {
      title: '近7天执行次数',
      value: 86,
      trend: '+3.56%',
      trendType: 'up',
    },
    {
      title: '近7天执行失败',
      value: 37,
      trend: '+5.44%',
      trendType: 'up',
    },
    {
      title: '近7天故障率',
      value: '45,234',
      trend: '+1.81%',
      trendType: 'up',
    },
    {
      title: '近7天节省时间',
      value: '68,946',
      trend: '-1.76%',
      trendType: 'down',
    },
    {
      title: '近7天平均运行时间',
      value: '68,946',
      trend: '-1.76%',
      trendType: 'down',
    },
  ]

  // 工作流数据
  const workflows = [
    {
      id: 1,
      name: 'AI发品',
      description: '根据SKU ID查询商品类目信息',
      icon: <BarsOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'running',
    },
    {
      id: 2,
      name: '算法数据流加工',
      description: '根据SKU ID查询商品类目信息',
      icon: <AppstoreOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'stopped',
    },
    {
      id: 3,
      name: 'JS文档问答助手',
      description: '根据SKU ID查询商品类目信息',
      icon: <FileTextOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'stopped',
    },
    {
      id: 4,
      name: '商详MCP卡片接口',
      description: '根据SKU ID查询商品类目信息',
      icon: <CreditCardOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'running',
    },
    {
      id: 5,
      name: '商品素材生成',
      description: '根据SKU ID查询商品类目信息',
      icon: <AppstoreOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'running',
    },
    {
      id: 6,
      name: '商品标题生成器',
      description: '根据SKU ID查询商品类目信息',
      icon: <BarsOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'stopped',
    },
  ]

  // 切换工作流状态
  const handleWorkflowToggle = (workflowName, checked) => {
    setWorkflowStates((prev) => ({
      ...prev,
      [workflowName]: checked,
    }))
  }

  // 更多操作菜单
  const getMoreMenuItems = (workflow) => [
    {
      key: 'edit',
      label: '编辑',
    },
    {
      key: 'duplicate',
      label: '复制',
    },
    {
      key: 'delete',
      label: '删除',
      danger: true,
    },
  ]

  // 过滤工作流
  const filteredWorkflows = workflows.filter((workflow) => {
    const matchesSearch = workflow.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || workflow.status === statusFilter
    const matchesCategory = categoryFilter === 'all' || workflow.tags.includes(categoryFilter)
    return matchesSearch && matchesStatus && matchesCategory
  })

  // 工作流卡片组件
  const WorkflowCard = ({ workflow }) => {
    const isEnabled = workflowStates[workflow.name] || false

    return (
      <Card className={styles.workflowCard} hoverable>
        <div className={styles.cardHeader}>
          <div className={styles.cardIcon}>{workflow.icon}</div>
          <div className={styles.cardTitleSection}>
            <Title level={5} className={styles.cardTitle}>
              {workflow.name}
            </Title>
            <Text type="secondary" className={styles.cardDescription}>
              {workflow.description}
            </Text>
          </div>
        </div>

        <div className={styles.cardFooter}>
          <div className={styles.cardTags}>
            {workflow.tags.map((tag, index) => (
              <Tag key={index} className={styles.tag}>
                {tag}
              </Tag>
            ))}
          </div>
          <div className={styles.cardActions}>
            <Switch
              checked={isEnabled}
              onChange={(checked) => handleWorkflowToggle(workflow.name, checked)}
              className={styles.cardSwitch}
            />
            <Dropdown menu={{ items: getMoreMenuItems(workflow) }} trigger={['click']}>
              <Button type="text" icon={<MoreOutlined />} className={styles.moreButton} />
            </Dropdown>
          </div>
        </div>

        <div className={styles.cardBottom}>
          <Text type="secondary" className={styles.lastEdited}>
            最近编辑 {workflow.lastEdited}
          </Text>
        </div>
      </Card>
    )
  }

  // 标签页配置
  const tabItems = [
    {
      key: 'myWorkflows',
      label: '我的工作流',
    },
    {
      key: 'templates',
      label: '模板',
    },
    {
      key: 'executionRecords',
      label: '执行记录',
    },
    {
      key: 'variables',
      label: '变量',
    },
  ]

  return (
    <div className={`${styles.workflowList} ${total.work}`}>
      <Row gutter={24} className={styles.topSection}>
        <Col span={3}>
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <Title level={3} className={styles.pageTitle}>
                工作流
              </Title>
              <Text type="secondary" className={styles.pageSubtitle}>
                通过模型和工具重构流程
              </Text>
            </div>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              className={styles.createButton}
              size="large"
            >
              立即创建
            </Button>
          </div>
        </Col>
        <Col span={21}>
          {/* 统计指标 */}
          <Row gutter={16} className={styles.statisticsRow}>
            {statistics.map((stat, index) => (
              <Col flex={1} key={index}>
                <Card className={styles.statCard}>
                  <Statistic
                    title={stat.title}
                    value={stat.value}
                    valueStyle={{ fontSize: '20px', fontWeight: 500 }}
                    suffix={
                      <span className={stat.trendType === 'up' ? styles.trendUp : styles.trendDown}>
                        {stat.trendType === 'up' ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                        {stat.trend}
                      </span>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>

      {/* 标签页和筛选 */}
      <Card className={styles.contentCard}>
        <Tabs
          activeKey={activeTab}
          items={tabItems}
          onChange={setActiveTab}
          className={styles.tabs}
        />

        <div className={styles.filters}>
          <Space>
            <Text type="secondary">共{filteredWorkflows.length}条</Text>
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: 120 }}
              placeholder="全部状态"
            >
              <Option value="all">全部状态</Option>
              <Option value="running">运行中</Option>
              <Option value="stopped">已停止</Option>
            </Select>
            <Select
              value={categoryFilter}
              onChange={setCategoryFilter}
              style={{ width: 120 }}
              placeholder="全部类别"
            >
              <Option value="all">全部类别</Option>
              <Option value="网页搜索">网页搜索</Option>
              <Option value="商品">商品</Option>
            </Select>
          </Space>
          <Input
            placeholder="请输入工作流名称"
            prefix={<SearchOutlined />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: 300 }}
            allowClear
          />
        </div>

        {/* 工作流卡片网格 */}
        <Row gutter={[16, 16]} className={styles.workflowGrid}>
          {filteredWorkflows.map((workflow) => (
            <Col xs={24} sm={12} lg={8} key={workflow.id}>
              <WorkflowCard workflow={workflow} />
            </Col>
          ))}
        </Row>
      </Card>
    </div>
  )
}

export default WorkflowList
