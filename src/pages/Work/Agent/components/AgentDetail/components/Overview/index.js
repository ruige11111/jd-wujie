import React, { useMemo } from 'react'
import { Card, Descriptions, Empty, Tooltip } from '@jd/jdesign-react'
import { ProEmpty } from '@jd/jdesign-react-pro'
import { CopyButton, Markdown } from '@jd/mcp-ui-components'
import { descriptionsLabelStyle } from '../../../../config'
import css from './index.less'

const Overview = (props) => {
  const { detail, agentDetail } = props

  const items = useMemo(() => {
    return (
      <div className={css.content}>
        {/* 基础信息 */}
        <Descriptions
          title="基础信息"
          bordered
          column={3}
          labelStyle={descriptionsLabelStyle}
          className={css.descriptions}
        >
          <Descriptions.Item label="协议类型">
            {detail.protocolType === 'a2a' ? 'A2A 协议' : 'Oxygen 协议'}
          </Descriptions.Item>
          <Descriptions.Item label="协议版本">
            {detail.protocolVersion || '-'}
          </Descriptions.Item>
          <Descriptions.Item label="智能体版本">{detail.version || '-'}</Descriptions.Item>
          <Descriptions.Item label="介绍文档信息" title={detail.documentationUrl}>
            <span style={{ marginRight: '10px' }}>
              <Tooltip title={detail.documentationUrl ? detail.documentationUrl :''}>
                {detail.documentationUrl || '-'}
              </Tooltip>
            </span>
            {detail.documentationUrl ? <CopyButton content={detail.documentationUrl} /> : null}
          </Descriptions.Item>
          <Descriptions.Item label="跳转链接">
            <span style={{ marginRight: '10px' }}>
              <Tooltip title={detail.jumpUrl ? detail.jumpUrl : ''}>
                {detail.jumpUrl || '-'}
              </Tooltip>
            </span>
            {detail.jumpUrl ? <CopyButton content={detail.jumpUrl} /> : null}
          </Descriptions.Item>
        </Descriptions>
        {/* 接口信息 */}
        <Descriptions
          title="接口信息"
          bordered
          column={2}
          labelStyle={descriptionsLabelStyle}
        >
          <Descriptions.Item label="首选端点url">
            <span style={{ marginRight: '10px' }}>
              <Tooltip title={detail?.mainUrlTransport?.url ? detail?.mainUrlTransport?.url : ''}>
                {detail?.mainUrlTransport?.url || '-'}
              </Tooltip>
            </span>
            {detail?.mainUrlTransport?.url ? (
              <CopyButton content={detail?.mainUrlTransport?.url} />
            ) : null}
          </Descriptions.Item>
          <Descriptions.Item label="传输协议">
            {detail?.mainUrlTransport?.transport || '-'}
          </Descriptions.Item>
          <Descriptions.Item label="灰度端点url">
            <span style={{ marginRight: '10px' }}>
              <Tooltip title={detail?.grayUrl ? detail?.grayUrl : ''}>
                {detail?.grayUrl || '-'}
              </Tooltip>
            </span>
            {detail?.grayUrl ? <CopyButton content={detail?.grayUrl} /> : null}
          </Descriptions.Item>
          <Descriptions.Item label="传输协议">{detail.grayTransport || '-'}</Descriptions.Item>
        </Descriptions>
        {(detail?.additionalUrlTransports || []).map((ele, index) => {
          // 附加接口信息
          return (
            <Descriptions
              key={index}
              title="基础信息"
              bordered
              column={2}
              labelStyle={descriptionsLabelStyle}
            >
              <Descriptions.Item label="备选端点url">
                <span style={{ marginRight: '10px' }}>
                  <Tooltip title={ele.url ? ele.url : ''}>
                    {ele.url || '-'}
                  </Tooltip>
                </span>
                {ele.url ? <CopyButton content={ele.url} /> : null}
              </Descriptions.Item>
              <Descriptions.Item label="传输协议">{ele.transport || '-'}</Descriptions.Item>
            </Descriptions>
          )
        })}
      </div>
    )
  }, [detail, agentDetail])

  return (
    <div className={css.overview}>
      {items}
      <Descriptions title="智能体详情" />
      <Card
        bodyStyle={{
          backgroundColor: 'rgba(247, 248, 250, 1)',
        }}
      >
        {agentDetail ? (
          <div className={css.content}>
            <Markdown content={agentDetail} needFormat={false} />
          </div>
        ) : (
          <div className={css.empty}>
            {/* <ProEmpty description="暂无数据" /> */}
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />

          </div>
        )}
      </Card>
    </div>
  )
}

export default React.memo(Overview)
