import React, { useMemo } from 'react'
import { Descriptions, Typography } from '@jd/jdesign-react'
import { CopyButton } from '@jd/mcp-ui-components'
import { Markdown } from '@jd/mcp-ui-components'
import { descriptionsNewLabelStyle } from '../../../../config'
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

  const inputSchemaValue = useMemo(() => {
    try {
      if (data.inputSchema) {
        return JSON.stringify(JSON.parse(data.inputSchema), null, 2)
      }
    } catch (error) {
      console.error(error)
    }
    return null
  }, [data.inputSchema])

  const capabilitiesContent = useMemo(() => {
    const capabilities = []
    if (data.capabilitiesStreaming) {
      capabilities.push('streaming 流式输出')
    }
    if (data.capabilitiesPushNotifications) {
      capabilities.push('pushNotifications 任务历史状态传输（主动推送通知）')
    }
    if (data.capabilitiesStateTransitionHistory) {
      capabilities.push('stateTransitionHistory 任务更新信息推送（历史互动信息更新）')
    }
    return capabilities.length > 0
      ? capabilities.map((item, index) => <p key={index}>{item}</p>)
      : '-'
  }, [
    data.capabilitiesStreaming,
    data.capabilitiesPushNotifications,
    data.capabilitiesStateTransitionHistory,
  ])

  return (
    <div className={css.overview}>
      <div className={css.content}>
        <Descriptions
          title=""
          bordered
          column={2}
          labelStyle={descriptionsNewLabelStyle}
          className={css.descriptions}
        >
          <Descriptions.Item label="默认入参格式">
            {data.defaultInputModes || '-'}
          </Descriptions.Item>
          <Descriptions.Item label="默认出参格式">
            {data.defaultOutputModes || '-'}
          </Descriptions.Item>
          <Descriptions.Item label="支持能力" span={2}>
            {capabilitiesContent}
          </Descriptions.Item>
          <Descriptions.Item
            needFormat={true}
            label="安全方案协议规范">
            {inputSchemaValue ? <Markdown content={inputSchemaValue} /> : '-'}
          </Descriptions.Item>
        </Descriptions>
      </div>
    </div>
  )
}

export default React.memo(AdvancedConfig)
