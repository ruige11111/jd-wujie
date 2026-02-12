import React, { useState, useMemo } from 'react'
import { Collapse, Tag, Typography, Row, Col } from 'antd'
import { CopyButton } from '@jd/mcp-ui-components'
import { Markdown } from '@jd/mcp-ui-components'

import css from './index.less'

const { Title } = Typography

const data = {
  code: 200,
  data: [
    {
      userName: 'ext.wukai15',
      realName: '吴凯',
      headImg:
        'https://m.360buyimg.com/jmeside/jfs/t1/319972/1/14603/87364/686cc093F47b8d577/e06d3f243e143d0c.jpg',
      email: 'ext.wukai15@jd.com',
      organizationFullName: '京东集团-京东零售-平台产品与研发中心-智能零售部-B端AI产品部',
      positionShowName: 'Web前端开发工程师（新）',
    },
  ],
  success: true,
}

const AdvancedConfig = (props) => {
  const { data } = props
  const [active, setActive] = useState(['config'])

  const items = useMemo(() => {
    let value
    try {
      if (data.inputSchema) {
        value = JSON.stringify(JSON.parse(data.inputSchema), null, 2)
      }
    } catch (error) {
      console.error(error)
    }
    return [
      {
        key: 'config',
        children: (
          <div className={css.content}>
            <Title level={5}>基础信息</Title>
            <Row>
              <Col className={css.label} span={3}>
                默认入参格式:
              </Col>
              <Col span={21}>{data.defaultInputModes || '-'}</Col>
            </Row>
            <Row>
              <Col className={css.label} span={3}>
                默认出参格式:
              </Col>
              <Col span={21}>{data.defaultOutputModes || '-'}</Col>
            </Row>
            <Row>
              <Col className={css.label} span={3}>
                支持能力:
              </Col>
              <Col span={21}>
                {data.capabilitiesStreaming ? <p>streaming 流式输出</p> : ''}
                {data.capabilitiesPushNotifications ? (
                  <p>pushNotifications 任务历史状态传输（主动推送通知） </p>
                ) : (
                  ''
                )}
                {data.capabilitiesStateTransitionHistory ? (
                  <p>stateTransitionHistory 任务更新信息推送（历史互动信息更新）</p>
                ) : (
                  ''
                )}
              </Col>
            </Row>
            <Row>
              <Col className={css.label} span={3}>
                输入Schema:
              </Col>
              <Col span={21}>{value ? <Markdown content={value} /> : '-'}</Col>
            </Row>
          </div>
        ),
        label: '高级配置',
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

export default React.memo(AdvancedConfig)
