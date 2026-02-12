import { useEffect, useState } from 'react'
import css from '../../index.less'
import Item from '@/pages/Work/components/TemplateMcpItem'
import { Col, Row } from '@jd/jdesign-react'
import underConstruction from '@/assets/underConstruction.svg'
import toolkitImg from '@/assets/toolkitImg.png'
import OCRImg from '@/assets/OCR.png'
import queryImg from '@/assets/queryImg.png'
import keywordsImg from '@/assets/keywords.png'
import obtainImg from '@/assets/obtainImg.png'
import categoryImg from '@/assets/categoryImg.png'


// 模拟真实的 MCP 数据
const MOCK_MCP_DATA = [
  {
    id: 1,
    name: '商品素材-获取白底图',
    tags: '商品主图,图片处理',
    shortDes: '集成图片处理能力，一键将商品主图转换为标准白底图，自动抠图去背景，大幅提升电商素材制作效率',
    url: 'http://oxygen-dev.jd.com/work/mcp?mcp=%2Fmcp%2Fhub%2Fdetail%2F90096af59e7946ac851606a20d515f13',
    imgUrl:obtainImg
  },
  {
    id: 2,
    name: '查询历史销量和成交价格-生产',
    tags: '历史销量,价格走势',
    shortDes: '实时获取商品历史销量数据与价格走势，支持多维度数据分析，为运营决策和定价策略提供数据支撑',
    url: 'http://oxygen-dev.jd.com/work/mcp?mcp=%2Fmcp%2Fhub%2Fdetail%2F4c1f8c4e849e4665b036e5c69c9e2f8f',
    imgUrl:queryImg
  },
  {
    id: 3,
    name: '类目错挂识别服务',
    tags: '类目校验,分类纠正,错挂识别',
    shortDes: '智能识别商品类目错放问题，自动进行类目校验与分类纠正，帮助商家规避平台处罚并优化商品曝光',
    url: 'http://oxygen-dev.jd.com/work/mcp?mcp=%2Fmcp%2Fhub%2Fdetail%2F315ddfc2227446b386c321a320c9f805',
    imgUrl:categoryImg
  },
  {
    id: 4,
    name: '用户订单列表-商品关键词检索',
    tags: '订单搜索,购买分析',
    shortDes: '提供订单搜索与购买行为分析能力，通过关键词快速定位订单信息，助力精准营销与用户画像构建',
    url: 'http://oxygen-dev.jd.com/work/mcp?mcp=%2Fmcp%2Fhub%2Fdetail%2F8cd8d904985346f9bb92b59064dff93f',
    imgUrl:keywordsImg
  },
  {
    id: 5,
    name: 'OCR文字识别',
    tags: '文本识别',
    shortDes: '输入图片base64编码快速提取文字内容，支持多场景文本识别与精准定位，赋能文档数字化与信息自动化提取',
    url: 'http://oxygen-dev.jd.com/work/mcp?mcp=%2Fmcp%2Fhub%2Fdetail%2F360456a4aef44374bc21b86e310041a0',
    imgUrl:OCRImg
  },
  {
    id: 6,
    name: '商家导购工具包',
    tags: '智能导购,售后助手',
    shortDes: '整合智能导购与售后助手多个服务模块，涵盖售前咨询、售后服务及多轮对话场景，为商家提供一站式客户服务解决方案',
    url: 'http://oxygen-dev.jd.com/work/mcp?mcp=%2Fmcp%2Fhub%2Fdetail%2F61ea8ce67cee49179378f1aa2ceda63d',
    imgUrl:toolkitImg
  },
]

const McpTab = (props) => {
  const [list, setList] = useState([])
  const { span, width, minWidth, colsPerRow } = props

  useEffect(() => {
    // 优先使用远程数据，如果没有则使用模拟数据
    // getWorkflowTemplateSquareList({ page: 1, pageSize: 20 })
    //   .then((res) => {
    //     const remoteList = res?.content || []
    //     if (remoteList.length) {
    //       setList(remoteList)
    //     } else {
    //       setList(MOCK_MCP_DATA)
    //     }
    //   })
    //   .catch(() => {
    //     // 如果请求失败，使用模拟数据
    //     setList(MOCK_MCP_DATA)
    //   })
    setList(MOCK_MCP_DATA)
  }, [])
  const needPlaceholder = list.length % colsPerRow !== 0
  return (
    <>
      <Row gutter={[16, 16]} style={{ width: '105%', padding: '0', display: 'flex' }}>
        {list.map((item, idx) => (
          <Col
            span={span}
            key={item.id || idx}
            style={{
              width: width,
              minWidth: minWidth,
            }}
          >
            <Item info={item} />
          </Col>
        ))}
        {needPlaceholder && (
          <div
            className={css.substituteWork}
            style={{
              minWidth: minWidth,
              boxSizing: 'border-box',
              flex: 1,
              height:286,
            }}
          >
            <div className={css.substituteWorkContent}>
              <img src={underConstruction} className={css.substituteWorkContentImg} />
              <div className={css.substituteWorkContentText}>更多模版 建设中...</div>
            </div>
          </div>
        )}
      </Row>
    </>
  )
}

export default McpTab
