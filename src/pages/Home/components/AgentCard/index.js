import React, { useState, useMemo } from 'react'
import { Collapse, Tag, Typography, Row, Col, Empty } from 'antd'
import { CopyButton } from '@jd/mcp-ui-components'
import { Markdown } from '@jd/mcp-ui-components'
import { ProEmpty } from '@jd/jdesign-react-pro'

import css from './index.less'

const { Title } = Typography

const AgentCard = (props) => {
  const { data } = props
  const [active, setActive] = useState(['agentCard'])

  let value = ''

  try {
    value = JSON.stringify(JSON.parse(data || '{}'), null, 2)
  } catch (error) {
    console.error(error)
  }

  const items = useMemo(() => {
    return [
      {
        key: 'agentCard',
        children: (
          
          <div className={css.content}>{value ? <Markdown content={value} /> : <ProEmpty description="暂无数据" />}</div>
          // <div className={css.content}>{value ? <Markdown content={value} /> : <Empty />}</div>
        ),
        label: 'Agent Card全文',
      },
    ]
  }, [data])

  return (
    <div className={css.overview}>
      <Collapse
        style={{ marginBottom: 20 }}
        items={items}
        onChange={(key) => {
          setActive(key)
        }}
        defaultActiveKey={active}
      ></Collapse>
    </div>
  )
}

export default React.memo(AgentCard)
