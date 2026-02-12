import React, { useState, useEffect } from 'react'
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
  message,
  Tag,
} from 'antd'
import {
  PlusOutlined,
  SearchOutlined,
  MoreOutlined,
  ZapOutlined,
  DatabaseOutlined,
  FileTextOutlined,
  CreditCardOutlined,
} from '@ant-design/icons'

const { Title, Text } = Typography
const { TabPane } = Tabs

const WorkflowDashboard = () => {
  const [activeTab, setActiveTab] = useState('myWorkflows')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [workflowStates, setWorkflowStates] = useState({
    AI发品: true,
    算法数据流加工: false,
    JS文档问答助手: false,
    商详MCP卡片接口: true,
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
      title: '近7天处理量',
      value: 45234,
      trend: '+1.81%',
      trendType: 'up',
    },
    {
      title: '近7天省时时间',
      value: 68946,
      trend: '-1.76%',
      trendType: 'down',
    },
    {
      title: '近7天平均执行时间',
      value: 68946,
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
      icon: <ZapOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'running',
    },
    {
      id: 2,
      name: '算法数据流加工',
      description: '根据SKU ID查询商品类目信息',
      icon: <DatabaseOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'stopped',
    },
    {
      id: 3,
      name: 'AI发品',
      description: '根据SKU ID查询商品类目信息',
      icon: <ZapOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'running',
    },
    {
      id: 4,
      name: '算法数据流加工',
      description: '根据SKU ID查询商品类目信息',
      icon: <DatabaseOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'stopped',
    },
    {
      id: 5,
      name: 'JS文档问答助手',
      description: '根据SKU ID查询商品类目信息',
      icon: <FileTextOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'stopped',
    },
    {
      id: 6,
      name: 'JS文档问答助手',
      description: '根据SKU ID查询商品类目信息',
      icon: <FileTextOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'running',
    },
    {
      id: 7,
      name: '商详MCP卡片接口',
      description: '根据SKU ID查询商品类目信息',
      icon: <CreditCardOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'running',
    },
    {
      id: 8,
      name: '商详MCP卡片接口',
      description: '根据SKU ID查询商品类目信息',
      icon: <CreditCardOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'running',
    },
    {
      id: 9,
      name: '商详MCP卡片接口',
      description: '根据SKU ID查询商品类目信息',
      icon: <CreditCardOutlined />,
      tags: ['网页搜索', '商品'],
      lastEdited: '08:20',
      status: 'running',
    },
  ]

  // 切换工作流状态
  const handleWorkflowToggle = (workflowName, checked) => {
    setWorkflowStates((prev) => ({
      ...prev,
      [workflowName]: checked,
    }))

    message.success(checked ? '工作流已启用' : '工作流已停用')
  }

  // 创建工作流卡片
  const WorkflowCard = ({ workflow }) => {
    const isEnabled = workflowStates[workflow.name] || false

    return (
      <Card
        className={`workflow-card ${!isEnabled ? 'opacity-50' : ''}`}
        actions={[
          <Switch
            key="toggle"
            checked={isEnabled}
            onChange={(checked) => handleWorkflowToggle(workflow.name, checked)}
          />,
          <Button
            key="more"
            type="text"
            icon={<MoreOutlined />}
            onClick={() => message.info('更多操作功能开发中...')}
          />,
        ]}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center text-white">
              {workflow.icon}
            </div>
            <div>
              <Title level={4} className="!mb-0">
                {workflow.name}
              </Title>
              <Text type="secondary">{workflow.description}</Text>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Space>
            {workflow.tags.map((tag) => (
              <Tag key={tag} color="blue">
                {tag}
              </Tag>
            ))}
          </Space>
          <Text type="secondary">最近编辑 {workflow.lastEdited}</Text>
        </div>
      </Card>
    )
  }

  // 过滤工作流
  const filteredWorkflows = workflows.filter((workflow) => {
    const matchesSearch =
      workflow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      workflow.description.toLowerCase().includes(searchTerm.toLowerCase())

    let matchesStatus = true
    if (statusFilter !== 'all') {
      matchesStatus = workflow.status === statusFilter
    }

    let matchesCategory = true
    if (categoryFilter !== 'all') {
      matchesCategory = workflow.tags.includes(categoryFilter)
    }

    return matchesSearch && matchesStatus && matchesCategory
  })

  return (
    <div
      className="workflow-dashboard"
      style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}
    >
      {/* Header Section */}
      <div className="mb-8">
        <Row justify="space-between" align="middle" className="mb-6">
          <Col>
            <Title level={1}>工作流</Title>
            <Text type="secondary">通过制作和管理工具链构建程序</Text>
          </Col>
          <Col>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => message.info('创建新工作流功能开发中...')}
            >
              立即创建
            </Button>
          </Col>
        </Row>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[16, 16]} className="mb-8">
        {statistics.map((stat, index) => (
          <Col key={index} xs={24} sm={12} lg={8} xl={4.8}>
            <Card>
              <Statistic
                title={stat.title}
                value={stat.value}
                valueStyle={{
                  color: stat.trendType === 'up' ? '#3f8600' : '#cf1322',
                  fontSize: '24px',
                }}
                suffix={
                  <Text type={stat.trendType === 'up' ? 'success' : 'danger'}>
                    同比 {stat.trend}
                  </Text>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Navigation Tabs */}
      <Tabs activeKey={activeTab} onChange={setActiveTab} className="mb-6">
        <TabPane tab="我的工作流" key="myWorkflows" />
        <TabPane tab="模板" key="templates" />
        <TabPane tab="执行记录" key="executionLog" />
        <TabPane tab="变量" key="variables" />
      </Tabs>

      {/* Filters and Search */}
      <Row justify="space-between" align="middle" className="mb-6">
        <Col>
          <Space>
            <Text type="secondary">共 {filteredWorkflows.length} 条</Text>
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: 120 }}
              placeholder="全部状态"
            >
              <Select.Option value="all">全部状态</Select.Option>
              <Select.Option value="running">运行中</Select.Option>
              <Select.Option value="stopped">已停止</Select.Option>
              <Select.Option value="error">错误</Select.Option>
            </Select>
            <Select
              value={categoryFilter}
              onChange={setCategoryFilter}
              style={{ width: 120 }}
              placeholder="全部类别"
            >
              <Select.Option value="all">全部类别</Select.Option>
              <Select.Option value="AI发品">AI发品</Select.Option>
              <Select.Option value="算法数据流加工">算法数据流加工</Select.Option>
              <Select.Option value="JS文档问答助手">JS文档问答助手</Select.Option>
              <Select.Option value="商详MCP卡片接口">商详MCP卡片接口</Select.Option>
            </Select>
          </Space>
        </Col>
        <Col>
          <Input
            placeholder="请输入工作流名称"
            prefix={<SearchOutlined />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: 300 }}
          />
        </Col>
      </Row>

      {/* Workflow Grid */}
      <Row gutter={[16, 16]}>
        {filteredWorkflows.map((workflow) => (
          <Col key={workflow.id} xs={24} sm={12} lg={8}>
            <WorkflowCard workflow={workflow} />
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default WorkflowDashboard
