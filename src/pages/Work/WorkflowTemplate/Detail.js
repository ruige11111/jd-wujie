import React, { useState, useEffect } from 'react'
import { Button, Breadcrumb, Tag, Statistic } from '@jd/jdesign-react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ExportOutlined } from '@ant-design/icons'
import styles from './Detail.less'
import { workflowTemplateSquareDetail } from '@/api/workflowTemplate'
import { setWorkflowTemplateCreatewf } from '@/api/workflow'
import { useAtom } from 'jotai'
import { selectedSpaceAtom } from '@/store/common.js'
import { Markdown } from '@jd/mcp-ui-components'
import classNames from 'classnames'
import NodeIcons from '../components/NodeIcons'
import { ObliqueLineOutlined } from '@jd/jdesign-icons-react'

const BaseUrl = 'http://workflow.jdtest.net/icons/n8n-nodes-base'

const WorkflowTemplateDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedSpace] = useAtom(selectedSpaceAtom)
  const [detailData, setDetailData] = useState({
    name: '',
    tags: [],
    shortDes: '',
    picUrl: '',
    useTime: 0,
    detailInfo: '', // 模版功能描述
    runPreparation: '', // 运行准备
    nodeDetails: '', // 节点详情
    detailsPicUrl: '',
  })
  const [nodeIcons, setNodeIcons] = useState([])

  const fetchDetailData = async () => {
    const res = await workflowTemplateSquareDetail(id)
    if (res) {
      if (res.tags) {
        let tags = res.tags.split(',')
        res.tags = tags
      }

      // 解析 detailInfo JSON 字符串，提取三个字段
      let detailInfo = ''
      let runPreparation = ''
      let nodeDetails = ''
      let nodeIcons = []
      let detailsPicUrl = ''

      if (
        res.detailInfo &&
        typeof res.detailInfo === 'string' &&
        res.detailInfo.trim().startsWith('{')
      ) {
        try {
          const parsed = JSON.parse(res.detailInfo)
          detailInfo = parsed.detailInfo || ''
          runPreparation = parsed.runPreparation || ''
          nodeDetails = parsed.nodeDetails || ''
          detailsPicUrl = parsed.detailsPicUrl || ''
        } catch (e) {
          detailInfo = res.detailInfo
        }
      } else if (res.detailInfo) {
        // 如果不是 JSON 格式，直接使用原始值
        detailInfo = res.detailInfo
      }

      if (res.metaData) {
        try {
          const parsed = JSON.parse(res.metaData)
          const nodes = parsed.nodes || []
          nodes.forEach((node) => {
            nodeIcons.push(node.type)
          })
          console.log(nodeIcons)
        } catch (e) {
          console.log(e)
        }
        setNodeIcons([...new Set(nodeIcons)])
      }

      setDetailData({
        ...res,
        detailInfo,
        runPreparation,
        nodeDetails,
        detailsPicUrl,
      })
    }
  }
  useEffect(() => {
    fetchDetailData()
  }, [id])

  const handleCreateSimilar = async () => {
    if (!selectedSpace) {
      console.error('未选择空间')
      return
    }
    try {
      // 先调用接口创建工作流
      const data = await setWorkflowTemplateCreatewf({
        templateId: id,
        spaceId: selectedSpace.id,
      })
      // 接口调用成功后，跳转到创建同款工作流页面
      if (data?.workflowId) {
        navigate(`/work/workflow/create?workflowId=${data.workflowId}`)
      } else {
        console.error('创建工作流失败:', error)
      }
    } catch (error) {
      console.error('创建工作流失败:', error)
    }
  }

  return (
    <div className={styles.container}>
      {/* 面包屑导航 */}
      <div className={styles.breadcrumbWrapper}>
        <Breadcrumb separator={<ObliqueLineOutlined />}>
          <Breadcrumb.Item onClick={() => navigate('/work/workflow/new')}>工作流</Breadcrumb.Item>
          <Breadcrumb.Item>工作流预览</Breadcrumb.Item>
        </Breadcrumb>
      </div>
      {/* 标题和标签 */}
      <div className={styles.titleSection}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{detailData.name}</h1>
          <div className={styles.tags}>
            {detailData.tags.map((tag) => (
              <Tag
                key={tag}
                style={{
                  background: tag === 'Oxygen官方' ? '#D6E3FD' : null,
                  color: tag === 'Oxygen官方' ? '#102D68' : null,
                }}
              >
                {tag}
              </Tag>
            ))}
          </div>
        </div>
      </div>
      {/* 主内容区域 */}
      <div className={styles.content}>
        {/* 左侧内容 */}
        <div className={styles.leftPanel}>
          {/* 工作流简介 */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}>工作流简介</div>
            <div className={styles.sectionContent}>{detailData.shortDes}</div>
          </div>

          {/* 分隔线 */}
          <div className={styles.divider} />

          {/* 功能介绍 */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}>功能介绍</div>
            <div className={styles.sectionContent}>
              <Markdown content={detailData.detailInfo} needFormat={false} />
            </div>
          </div>

          {/* 分隔线 */}
          <div className={styles.divider} />

          {/* 运行准备 */}
          {detailData.runPreparation && (
            <>
              <div className={styles.section}>
                <div className={styles.sectionTitle}>使用说明</div>
                <div className={styles.sectionContent}>
                  <Markdown content={detailData.runPreparation} needFormat={false} />
                </div>
              </div>
              {/* 分隔线 */}
              <div className={styles.divider} />
            </>
          )}
        </div>

        {/* 右侧内容 */}
        <div className={styles.rightPanel}>
          {/* 工作流界面 */}
          {/* <div className={styles.section}>
            <div className={styles.sectionTitle}>工作流封面</div>
            <div className={styles.workflowImageWrapper}>
              <img src={detailData.picUrl} alt="工作流封面" className={styles.workflowImage} />
            </div>
          </div> */}
          {/* 运行准备 */}
          {detailData.detailsPicUrl && (
            <>
              <div className={styles.section}>
                <div className={styles.sectionTitle}>工作流详情页展示图</div>
                <div className={styles.workflowImageWrapper}>
                  <img
                    src={detailData.detailsPicUrl}
                    alt="工作流详情页展示图"
                    className={styles.workflowImage}
                  />
                </div>
              </div>
            </>
          )}

          {/* 分隔线 */}
          <div className={styles.divider} />

          {/* 应用节点详情 */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}>应用节点详情</div>
            <div className={styles.sectionContent}>
              <NodeIcons icons={nodeIcons} />
              <div className={styles.nodeDetailsContent}>{detailData.nodeDetails}</div>
            </div>
          </div>

          {/* 分隔线 */}
          <div className={styles.divider} />

          {/* 应用数据 */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}>应用数据</div>
            <div className={styles.statisticWrapper}>
              <Statistic
                value={detailData.useTime}
                valueStyle={{ fontSize: '20px', fontWeight: 'bold', color: '#262626' }}
              />
              <div className={styles.statisticLabel}>复制次数</div>
            </div>
          </div>

          {/* 做同款按钮 */}
          <Button type="primary" onClick={handleCreateSimilar} className={styles.createButton}>
            做同款
          </Button>
        </div>
      </div>
    </div>
  )
}

export default WorkflowTemplateDetail
