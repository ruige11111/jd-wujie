import css from '../../index.less'
import { useEffect, useState } from 'react'
import { getWorkflowTemplateSquareList } from '@/api/workflow'
import Item from '@/pages/Work/components/TemplateItem'
import { Col, Row } from '@jd/jdesign-react'
import underConstruction from '@/assets/underConstruction.svg'

const WorkflowTab = (props) => {
  const [list, setList] = useState([])
  const { span, width, minWidth, colsPerRow } = props

  useEffect(() => {
    getWorkflowTemplateSquareList({ page: 1, pageSize: 20 }).then((res) => {
      const remoteList = res?.content || []
      if (remoteList.length) setList(remoteList)
    })
  }, [])
  const needPlaceholder = list.length % colsPerRow !== 0

  return (
    <>
      <Row
        gutter={[16, 16]} // 水平/垂直间距（px），按需调整
        style={{ width: '105%', padding: '0', display: 'flex' }} // 铺满父级宽度
      >
        {list.map((item, idx) => (
          <Col
            span={span} // 核心：每行4个，每个占6份（24/4=6）
            key={item.id || idx} // 优先用唯一id，无则用idx
            style={{
              width: width,
              minWidth: minWidth,
            }}
          >
            <Item info={item} key={idx} />
          </Col>
        ))}
        {/* {placeholderCols} */}
        {needPlaceholder && (
          <div
            className={css.substituteWork}
            style={{
              minWidth: minWidth,
              boxSizing: 'border-box',
              flex: 1,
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

export default WorkflowTab
