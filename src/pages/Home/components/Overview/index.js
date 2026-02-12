import React, { useState, useMemo } from 'react'
import { Collapse, Tag, Typography, Row, Col, Empty } from 'antd'
import { ProEmpty } from '@jd/jdesign-react-pro'
import { CopyButton, Markdown } from '@jd/mcp-ui-components'

import css from './index.less'

const { Title } = Typography

const Overview = (props) => {
  const { detail, agentDetail } = props
  const [active, setActive] = useState(['overview'])
  const [activeAgent, setActiveAgent] = useState(['agent'])

  const items = useMemo(() => {
    return [
      {
        key: 'overview',
        children: (
          <div className={css.content}>
            <Title level={5}>基础信息</Title>
            <Row>
              <Col className={css.label} span={3}>
                协议类型：
              </Col>
              <Col span={21}>
                <Tag bordered={false} color="blue">
                  {detail.protocolType === 'a2a' ? 'A2A 协议' : 'Oxygent 协议'}
                </Tag>
              </Col>
            </Row>
            <Row>
              <Col className={css.label} span={3}>
                协议版本：
              </Col>
              <Col span={21}>{detail.protocolVersion || '-'}</Col>
            </Row>
            <Row>
              <Col className={css.label} span={3}>
                智能体版本：
              </Col>
              <Col span={21}>{detail.version || '-'}</Col>
            </Row>
            <Row>
              <Col className={css.label} span={3}>
                介绍文档信息：
              </Col>
              <Col className={css.copy} span={12}>
                <p>{detail.documentationUrl || '-'}</p>
                {detail.documentationUrl ? <CopyButton content={detail.documentationUrl} /> : null}
              </Col>
            </Row>
            <Row>
              <Col className={css.label} span={3}>
                跳转链接：
              </Col>
              <Col className={css.copy} span={12}>
                <p>{detail.jumpUrl || '-'}</p>
                {detail.jumpUrl ? <CopyButton content={detail.jumpUrl} /> : null}
              </Col>
            </Row>
            <Title level={5}>接口信息</Title>
            <Row>
              <Col className={css.label} span="3">
                首选端点url:
              </Col>
              <Col className={css.copy} span={12}>
                <p>{detail?.mainUrlTransport?.url || '-'}</p>
                {detail?.mainUrlTransport?.url ? (
                  <CopyButton content={detail?.mainUrlTransport?.url} />
                ) : null}
              </Col>
              <Col className={css.label} style={{ marginLeft: 30 }} span={3}>
                传输协议:
              </Col>
              <Col span={4}>{detail?.mainUrlTransport?.transport || '-'}</Col>
            </Row>
            <Row>
              <Col className={css.label} span="3">
                灰度端点url:
              </Col>
              <Col className={css.copy} span={12}>
                <p>{detail?.grayUrl || '-'}</p>
                {detail?.grayUrl ? <CopyButton content={detail?.grayUrl} /> : null}
              </Col>
              <Col className={css.label} style={{ marginLeft: 30 }} span={3}>
                传输协议:
              </Col>
              <Col span={4}>{detail.grayTransport || '-'}</Col>
            </Row>
            {(detail?.additionalUrlTransports || [])?.length > 0 && (
              <Title level={5}>附加接口信息</Title>
            )}
            {(detail?.additionalUrlTransports || []).map((ele, index) => {
              return (
                <Row key={index}>
                  <Col className={css.label} span="3">
                    备选端点url:
                  </Col>
                  <Col className={css.copy} span={12}>
                    <p>{ele.url || '-'}</p>
                    {ele.url ? <CopyButton content={ele.url} /> : null}
                  </Col>
                  <Col className={css.label} style={{ marginLeft: 30 }} span={3}>
                    传输协议:
                  </Col>
                  <Col span={4}>{ele.transport || '-'}</Col>
                </Row>
              )
            })}
          </div>
        ),
        label: '概要',
      },
    ]
  }, [detail, agentDetail])

  const agentItems = useMemo(() => {
    return [
      {
        label: '智能体详情',
        key: 'agent',
        children: agentDetail ? (
          <div className={css.content}>
            <Markdown content={agentDetail} needFormat={false} />
          </div>
        ) : (
          <div className={css.empty}>
            {/* <Empty /> */}
            <ProEmpty description="暂无数据" />
          </div>
        ),
      },
    ]
  }, [agentDetail])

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

      <Collapse
        items={agentItems}
        onChange={(key) => {
          setActiveAgent(key)
        }}
        defaultActiveKey={activeAgent}
      ></Collapse>
    </div>
  )
}

export default React.memo(Overview)
