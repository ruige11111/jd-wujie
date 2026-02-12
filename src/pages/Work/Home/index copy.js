import React, { useState } from 'react'
import { Card, Button, Row, Col, Typography, Space, Avatar, Tag, Statistic, List, Tabs } from 'antd'
import {
  PlusOutlined,
  MessageOutlined,
  AppstoreOutlined,
  ThunderboltOutlined,
  BookOutlined,
  BuildOutlined,
  SaveOutlined,
  DatabaseOutlined,
  ShareAltOutlined,
  UserOutlined,
  FireOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import styles from './index.less'
import total from '@/less/index.less'

const { Title, Text, Paragraph } = Typography

const Home = () => {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('Prompt')
  const [activeTab, setActiveTab] = useState('工作流')

  // 快速开始卡片数据
  const quickStartCards = [
    {
      key: 'workflow',
      title: '创建工作流',
      description: '通过画布自定义编排工作流',
      icon: <AppstoreOutlined style={{ fontSize: 32, color: '#1677ff' }} />,
      onClick: () => navigate('/work/workflow'),
    },
    {
      key: 'chat',
      title: '创建对话应用',
      description: '通过可视化编排方式创建智能体',
      icon: <MessageOutlined style={{ fontSize: 32, color: '#52c41a' }} />,
      onClick: () => console.log('创建对话应用'),
    },
    {
      key: 'multimodal',
      title: '多模态开发',
      description: '模块化视觉AI引擎和应用编排',
      icon: <ThunderboltOutlined style={{ fontSize: 32, color: '#faad14' }} />,
      onClick: () => console.log('多模态开发'),
    },
  ]

  // 分类导航数据
  const categories = [
    { name: 'Prompt', icon: ThunderboltOutlined },
    { name: 'MCP', icon: BuildOutlined },
    { name: '知识库', icon: BookOutlined },
    { name: '模型', icon: AppstoreOutlined },
    { name: '记忆', icon: SaveOutlined },
    { name: '智能体仓库', icon: DatabaseOutlined },
    { name: '前端交互', icon: ShareAltOutlined },
  ]

  // 最佳实践卡片数据
  const practiceCards = [
    {
      id: 1,
      title: '国补巡检助手',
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

  // 标签页数据
  const tabItems = ['工作流', '对话助手', '多模态', 'Prompt', 'MCP', '知识库'].map((tab) => ({
    key: tab,
    label: tab,
  }))

  // 帮助文档数据
  const helpDocs = [
    'Oxygen MCP Plaza - 快速使用指南',
    'Oxygen知识库平台使用教程',
    'AI巡检专员：AI巡检，商品信息1秒检测',
    '新品合规制制件详细介绍常见问题',
    '京东AI助手新年特利',
  ]

  // AI资讯数据
  const aiNews = [
    {
      title: 'Hot Adobe 官宣合作 OpenAI! ChatGPT 内置 Photoshop 功能',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=48&h=48&fit=crop',
      isHot: true,
      date: '10-28',
    },
    {
      title: 'GitHub 发布 Agent HQ！统一管理所有 AI 编程助手',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=48&h=48&fit=crop',
      isHot: false,
      date: '10-28',
    },
    {
      title: '360 发布全链智能体平台！解锁B2C AI 规模化应用',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=48&h=48&fit=crop',
      isHot: false,
      date: '10-28',
    },
    {
      title: '双十一规则复杂消费者？AI助手自动领券抢解题',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=48&h=48&fit=crop',
      isHot: false,
      date: '10-27',
    },
    {
      title: 'Google Gemini 重磅更新！输入主题一键生成成对片',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop',
      isHot: false,
      date: '10-23',
    },
  ]

  return (
    <div className={`${styles.home} ${total.work}`}>
      {/* <div className={total.workTitle}>首页</div> */}
      <div className={styles.content}>
        <Row gutter={24}>
          {/* 左侧主要内容区域 */}
          <Col span={16}>
            {/* 快速开始 */}
            <div className={styles.section}>
              <Title level={4} className={styles.sectionTitle}>
                快速开始
              </Title>
              <Row gutter={16} className={styles.quickStartCards}>
                {quickStartCards.map((card) => (
                  <Col span={8} key={card.key}>
                    <Card
                      hoverable
                      className={styles.quickStartCard}
                      onClick={card.onClick}
                      bodyStyle={{ padding: '24px' }}
                    >
                      <div className={styles.cardIcon}>{card.icon}</div>
                      <Title level={5} className={styles.cardTitle}>
                        {card.title}
                      </Title>
                      <Text type="secondary" className={styles.cardDescription}>
                        {card.description}
                      </Text>
                    </Card>
                  </Col>
                ))}
              </Row>

              {/* 分类导航 */}
              <div className={styles.categoryNav}>
                {categories.map((category) => {
                  const Icon = category.icon
                  return (
                    <Button
                      key={category.name}
                      type={activeCategory === category.name ? 'primary' : 'default'}
                      icon={<Icon />}
                      className={styles.categoryButton}
                      onClick={() => setActiveCategory(category.name)}
                    >
                      {category.name}
                    </Button>
                  )
                })}
              </div>
            </div>

            {/* 最佳实践 */}
            <div className={styles.section}>
              <Title level={4} className={styles.sectionTitle}>
                最佳实践
              </Title>
              <Tabs
                activeKey={activeTab}
                items={tabItems}
                onChange={setActiveTab}
                className={styles.practiceTabs}
              />
              <Row gutter={16} className={styles.practiceCards}>
                {practiceCards.map((card) => (
                  <Col span={8} key={card.id}>
                    <Card
                      hoverable
                      className={styles.practiceCard}
                      cover={
                        <div className={styles.cardCover}>
                          <img alt={card.title} src={card.image} />
                        </div>
                      }
                    >
                      <div className={styles.cardContent}>
                        <Title level={5} className={styles.practiceCardTitle}>
                          {card.title}
                        </Title>
                        <Paragraph
                          ellipsis={{ rows: 2 }}
                          className={styles.practiceCardDescription}
                        >
                          {card.description}
                        </Paragraph>
                        <div className={styles.cardTags}>
                          {card.tags.map((tag, index) => (
                            <Tag key={index} className={styles.tag}>
                              {tag}
                            </Tag>
                          ))}
                        </div>
                        <div className={styles.cardFooter}>
                          <Space>
                            <Avatar size="small" src={card.avatar} icon={<UserOutlined />} />
                            <Text type="secondary" className={styles.authorName}>
                              {card.author}
                            </Text>
                          </Space>
                          <Text type="secondary" className={styles.userCount}>
                            使用 {card.userCount}
                          </Text>
                        </div>
                      </div>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          </Col>

          {/* 右侧栏 */}
          <Col span={8}>
            {/* AI产品部摘要 */}
            <Card className={styles.sideCard} title="AI产品部">
              <div className={styles.spaceInfo}>
                <Text type="secondary">已使用 1232天</Text>
                <Button type="link" className={styles.manageTeamBtn}>
                  管理团队 &gt;
                </Button>
              </div>
              <Row gutter={16} className={styles.statistics}>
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
              className={styles.sideCard}
              title="帮助文档"
              extra={
                <Button type="text" className={styles.viewAllBtn}>
                  全部 &gt;
                </Button>
              }
            >
              <List
                dataSource={helpDocs}
                renderItem={(item) => (
                  <List.Item className={styles.docItem}>
                    <div className={styles.docDot}></div>
                    <Text className={styles.docText}>{item}</Text>
                  </List.Item>
                )}
              />
            </Card>

            {/* AI资讯 */}
            <Card
              className={styles.sideCard}
              title="AI资讯"
              extra={
                <Button type="text" className={styles.viewAllBtn}>
                  全部 &gt;
                </Button>
              }
            >
              <List
                dataSource={aiNews}
                renderItem={(item) => (
                  <List.Item className={styles.newsItem}>
                    <div className={styles.newsImage}>
                      <img src={item.image} alt={item.title} />
                      {item.isHot && (
                        <div className={styles.hotBadge}>
                          <FireOutlined />
                        </div>
                      )}
                    </div>
                    <div className={styles.newsContent}>
                      <Text className={styles.newsTitle} ellipsis>
                        {item.title}
                      </Text>
                      <Text type="secondary" className={styles.newsDate}>
                        {item.date}
                      </Text>
                    </div>
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default Home
