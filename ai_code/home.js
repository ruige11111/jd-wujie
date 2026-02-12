import React, { useState, useEffect } from 'react'
import {
  Layout,
  Card,
  Button,
  Row,
  Col,
  Typography,
  Space,
  Avatar,
  Tag,
  Statistic,
  List,
  Divider,
} from 'antd'
import {
  Plus,
  MessageCircle,
  Layers,
  Zap,
  Cpu,
  BookOpen,
  Puzzle,
  Bookmark,
  Database,
  Share2,
  Users,
  AlertCircle,
} from 'lucide-react'

const { Header, Content } = Layout
const { Title, Text, Paragraph } = Typography

const WorkflowDashboardReact = () => {
  const [activeCategory, setActiveCategory] = useState('Prompt')
  const [activeTab, setActiveTab] = useState('工作流')

  // 工具卡片数据
  const toolCards = [
    {
      id: 1,
      title: '国外巡检助手',
      description: '实时监控国外服务器、文章、价格的问题并智能提醒优化',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=48&h=48&fit=crop',
      author: '活了一百',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=20&h=20&fit=crop&crop=face',
      userCount: 1733,
      tags: ['实例', '商家', '图像处理'],
    },
    {
      id: 2,
      title: '商品调研',
      description: '批量搜索设置对比商品信息价格信息',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=48&h=48&fit=crop',
      author: '小火阳',
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=20&h=20&fit=crop&crop=face',
      userCount: 3293,
      tags: ['实例', '商家', '效率工具'],
    },
    {
      id: 3,
      title: '货品上架助手',
      description: '智能批量上架货品，所有商品一键生成',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=48&h=48&fit=crop',
      author: '东爱您',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=20&h=20&fit=crop&crop=face',
      userCount: 7820,
      tags: ['实例', '商家', '商品'],
    },
    {
      id: 4,
      title: '翻译助手',
      description: '将中文翻译成多种语言',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=48&h=48&fit=crop',
      author: '地球家族',
      avatar:
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=20&h=20&fit=crop&crop=face',
      userCount: 3445,
      tags: ['效率工具'],
    },
    {
      id: 5,
      title: '卖点生成智能体',
      description: '帮助商家生成主卖点内容',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=48&h=48&fit=crop',
      author: '我是我的光',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=20&h=20&fit=crop&crop=face',
      userCount: 7123,
      tags: ['实例', '商家', '商品'],
    },
    {
      id: 6,
      title: '旅行规划助手',
      description: '自主规划你想要的旅行程序，包含机票预订和玩乐线路',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=48&h=48&fit=crop',
      author: 'Jiaxin xxx',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=20&h=20&fit=crop&crop=face',
      userCount: 1621,
      tags: ['其他'],
    },
    {
      id: 7,
      title: '采销知识大全',
      description: '包含了所有采销相关知识，并给出关键知识',
      image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=48&h=48&fit=crop',
      author: '怡宝',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=20&h=20&fit=crop&crop=face',
      userCount: 1494,
      tags: ['实例', '效率工具'],
    },
    {
      id: 8,
      title: '商品素材优化助手',
      description: '为你提升商品素材质量提升商品竞争力',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=48&h=48&fit=crop',
      author: 'aidi大变身',
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=20&h=20&fit=crop&crop=face',
      userCount: 6212,
      tags: ['商品', '商家', '实例', '图像处理'],
    },
    {
      id: 9,
      title: '商品标题生成器',
      description: '基于商品点评引导买家关键词生成标题让商品有更多生成',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=48&h=48&fit=crop',
      author: '林来百略',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=20&h=20&fit=crop&crop=face',
      userCount: 4501,
      tags: ['商品', '商家', '实例', '文字处理'],
    },
  ]

  // 分类导航数据
  const categories = [
    { name: 'Prompt', icon: Zap },
    { name: 'MCP', icon: Cpu },
    { name: '知识库', icon: BookOpen },
    { name: '模型', icon: Puzzle },
    { name: '记忆', icon: Bookmark },
    { name: '智能体仓库', icon: Database },
    { name: '前端交互', icon: Share2 },
  ]

  // 标签页数据
  const tabs = ['工作流', '对话助手', '多模态', 'Prompt', 'MCP', '知识库']

  // 帮助文档数据
  const helpDocs = [
    '指南 Oxygen MCP Plaza - 快速使用指南',
    '指南 Oxygen知识库平台使用教程',
    '实战 AI编辑专员：AI编辑、商品信息优化检测',
    '实战 新品合规制制件详细介绍常见问题',
    '实战 京东AI助手新年特利',
  ]

  // AI资讯数据
  const aiNews = [
    {
      title: 'Adobe 官宣合作 OpenAI',
      description: 'ChatGPT 内置 Photoshop 功能',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=48&h=48&fit=crop',
      isHot: true,
      date: '10-28',
    },
    {
      title: 'GitHub 发布 Agent HQ！统一管理所有 AI 编程助手',
      description: '',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=48&h=48&fit=crop',
      isHot: false,
      date: '10-28',
    },
    {
      title: '360 发布全链智能体平台！解锁B2C AI 规模化应用',
      description: '',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=48&h=48&fit=crop',
      isHot: false,
      date: '10-28',
    },
    {
      title: '双十一规则复杂消费者？AI助手自动领券抢解题',
      description: '',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=48&h=48&fit=crop',
      isHot: false,
      date: '10-27',
    },
    {
      title: 'Google Gemini 重磅更新！输入主题一键生成成对片',
      description: '',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop',
      isHot: false,
      date: '10-23',
    },
  ]

  // 快速操作函数
  const handleCreateWorkflow = () => {
    alert('创建工作流功能')
  }

  const handleCreateChat = () => {
    alert('创建对话应用功能')
  }

  const handleMultiModal = () => {
    alert('多模态开发功能')
  }

  return (
    <Layout className="min-h-screen bg-gray-50">
      <Header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Title level={3} className="!mb-0 !text-gray-900">
              快速开始
            </Title>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Avatar.Group>
                <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
                <Avatar src="https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=32&h=32&fit=crop&crop=face" />
                <Avatar src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face" />
              </Avatar.Group>
              <div className="text-right">
                <Text className="!text-sm !font-medium">AI产品部</Text>
                <br />
                <Text className="!text-xs !text-gray-500">已使用 1232天</Text>
              </div>
            </div>
            <Button type="text" className="text-gray-400 hover:text-gray-600">
              <span className="text-sm">管理团队 ></span>
            </Button>
          </div>
        </div>
      </Header>

      <Content className="max-w-7xl mx-auto px-6 py-8">
        <Row gutter={24}>
          {/* 左侧内容 */}
          <Col span={16}>
            {/* 快速操作 */}
            <Row gutter={16} className="mb-8">
              <Col span={8}>
                <Card
                  className="cursor-pointer hover:shadow-lg transition-all duration-300 border-dashed border-2 hover:border-blue-500"
                  onClick={handleCreateWorkflow}
                >
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-3 bg-blue-100 rounded-full flex items-center justify-center">
                      <Plus className="w-6 h-6 text-blue-600" />
                    </div>
                    <Title level={4} className="!mb-1 !text-gray-900">
                      创建工作流
                    </Title>
                    <Text className="!text-sm !text-gray-500">通过画布自定义工作流</Text>
                  </div>
                </Card>
              </Col>
              <Col span={8}>
                <Card
                  className="cursor-pointer hover:shadow-lg transition-all duration-300 border-dashed border-2 hover:border-green-500"
                  onClick={handleCreateChat}
                >
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-3 bg-green-100 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <Title level={4} className="!mb-1 !text-gray-900">
                      创建对话应用
                    </Title>
                    <Text className="!text-sm !text-gray-500">通过可视化操作创建智能体</Text>
                  </div>
                </Card>
              </Col>
              <Col span={8}>
                <Card
                  className="cursor-pointer hover:shadow-lg transition-all duration-300 border-dashed border-2 hover:border-purple-500"
                  onClick={handleMultiModal}
                >
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-3 bg-purple-100 rounded-full flex items-center justify-center">
                      <Layers className="w-6 h-6 text-purple-600" />
                    </div>
                    <Title level={4} className="!mb-1 !text-gray-900">
                      多模态开发
                    </Title>
                    <Text className="!text-sm !text-gray-500">模块化设置AI应用程序</Text>
                  </div>
                </Card>
              </Col>
            </Row>

            {/* 分类导航 */}
            <Card className="mb-6">
              <div className="flex items-center space-x-6">
                {categories.map((category) => {
                  const IconComponent = category.icon
                  return (
                    <Button
                      key={category.name}
                      type={activeCategory === category.name ? 'primary' : 'text'}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                        activeCategory === category.name
                          ? 'bg-gray-100 text-gray-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                      onClick={() => setActiveCategory(category.name)}
                    >
                      <IconComponent className="w-4 h-4" />
                      <span>{category.name}</span>
                    </Button>
                  )
                })}
              </div>
            </Card>

            {/* 最佳实践 */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Title level={3} className="!mb-0 !text-gray-900">
                    最佳实践
                  </Title>
                  <span className="ml-2 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-bold">
                    2
                  </span>
                </div>
              </div>

              {/* 标签页 */}
              <div className="flex space-x-4 mb-6">
                {tabs.map((tab) => (
                  <Button
                    key={tab}
                    type={activeTab === tab ? 'primary' : 'text'}
                    className={`px-4 py-2 rounded-lg text-sm ${
                      activeTab === tab
                        ? 'bg-blue-100 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </Button>
                ))}
              </div>

              {/* 工具卡片网格 */}
              <Row gutter={16}>
                {toolCards.map((tool, index) => (
                  <Col span={8} key={tool.id} className="mb-4">
                    <Card
                      className="h-full hover:shadow-lg transition-all duration-300 hover:border-blue-500 cursor-pointer"
                      hoverable
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-start mb-3">
                        <img
                          src={tool.image}
                          alt={tool.title}
                          className="w-12 h-12 rounded-lg mr-3"
                        />
                        <div className="flex-1">
                          <Title level={4} className="!mb-1 !text-gray-900">
                            {tool.title}
                          </Title>
                          <Paragraph className="!text-sm !text-gray-500 !mb-2">
                            {tool.description}
                          </Paragraph>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex space-x-1">
                          {tool.tags.map((tag) => (
                            <Tag key={tag} className="!text-xs">
                              {tag}
                            </Tag>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Avatar src={tool.avatar} size={20} />
                          <Text className="!text-sm !text-gray-600">{tool.author}</Text>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-400">
                          <Users className="w-4 h-4" />
                          <Text className="!text-sm !text-gray-500">{tool.userCount}</Text>
                        </div>
                      </div>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          </Col>

          {/* 右侧内容 */}
          <Col span={8}>
            {/* 统计数据 */}
            <Card className="mb-6">
              <Row gutter={16}>
                <Col span={8}>
                  <Statistic title="工作流" value={18} />
                </Col>
                <Col span={8}>
                  <Statistic title="对话助手数量" value={3} />
                </Col>
                <Col span={8}>
                  <Statistic title="模型使用" value={10} />
                </Col>
              </Row>
            </Card>

            {/* 帮助文档 */}
            <Card
              className="mb-6"
              title="帮助文档"
              extra={
                <Button type="text" className="!text-gray-400 hover:!text-gray-600">
                  全部 >
                </Button>
              }
            >
              <List
                dataSource={helpDocs}
                renderItem={(item) => (
                  <List.Item className="!px-0 hover:bg-gray-50 rounded-lg cursor-pointer">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                      <Text className="!text-sm !text-gray-900">{item}</Text>
                    </div>
                  </List.Item>
                )}
              />
            </Card>

            {/* AI资讯 */}
            <Card
              title="AI资讯"
              extra={
                <Button type="text" className="!text-gray-400 hover:!text-gray-600">
                  全部 >
                </Button>
              }
            >
              <List
                dataSource={aiNews}
                renderItem={(item) => (
                  <List.Item className="!px-0 hover:bg-gray-50 rounded-lg cursor-pointer">
                    <div className="flex items-start space-x-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-12 h-12 rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          {item.isHot && (
                            <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">
                              Hot
                            </span>
                          )}
                          <Text className="!text-sm !font-medium !text-gray-900">{item.title}</Text>
                        </div>
                        {item.description && (
                          <Text className="!text-sm !text-gray-500">{item.description}</Text>
                        )}
                        <Text className="!text-xs !text-gray-400 mt-1 block">{item.date}</Text>
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  )
}

export default WorkflowDashboardReact
