import React, { useState, useMemo, useEffect } from 'react'
import { Collapse, Tag, Typography, Row, Col, Empty } from 'antd'
import { ProEmpty } from '@jd/jdesign-react-pro'
import { CopyButton } from '@jd/mcp-ui-components'
import { Markdown } from '@jd/mcp-ui-components'

import css from './index.less'

const Skill = (props) => {
  const { data = {} } = props
  const [active, setActive] = useState(['skill', 'empty'])

  useEffect(() => {
    setTimeout(() => {
      if (data.length) {
        setActive((data || []).map((ele) => ele.skillId))
      }
    }, 300)
  }, [data])

  const items = useMemo(() => {
    if (!data || data.length === 0) {
      return [
        {
          key: 'empty',
          children: (
            <div className={css.empty}>
              {/* <Empty /> */}
              <ProEmpty description="暂无数据" />
            </div>
          ),
        },
      ]
    }
    return (data || []).map((ele, index) => {
      return {
        key: ele.skillId,
        children: (
          <div key={index} className={css.content}>
            <Row>
              <Col className={css.label} span={3}>
                技能ID:
              </Col>
              <Col span={21}>{ele.skillId || '-'}</Col>
            </Row>
            <Row>
              <Col className={css.label} span={3}>
                技能描述:
              </Col>
              <Col span={21}>{ele.description || '-'}</Col>
            </Row>
            <Row>
              <Col className={css.label} span={3}>
                标签:
              </Col>
              <Col span={21}>{ele.tags || '-'}</Col>
            </Row>
            {(ele.examples || []).map((ele, index) => {
              let input
              let output
              try {
                input = JSON.stringify(JSON.parse(ele.input), null, 2)
                output = JSON.stringify(JSON.parse(ele.output), null, 2)
              } catch (error) {
                console.error(error)
              }
              return (
                <Row key={index}>
                  <Col className={css.label} span={3}>
                    {index === 0 ? 'example:' : ''}
                  </Col>
                  <Col className={css.viewWrapper} span={21}>
                    <div className={css.view}>
                      <p>
                        <Tag className={css.tag}>input</Tag>
                      </p>
                      <Markdown content={input} needFormat={true} />
                    </div>
                    <div className={css.view}>
                      <p>
                        <Tag className={css.tag}>output</Tag>
                      </p>
                      <Markdown content={output} needFormat={true} />
                    </div>
                  </Col>
                </Row>
              )
            })}
            <Row>
              <Col className={css.label} span={3}>
                inputModes:
              </Col>
              <Col span={21}>
                <span
                  dangerouslySetInnerHTML={{
                    __html: (ele.inputModes || '-').replaceAll(',', '<br />'),
                  }}
                ></span>
              </Col>
            </Row>
            <Row>
              <Col className={css.label} span={3}>
                outputModes:
              </Col>
              <Col span={21}>
                <span
                  dangerouslySetInnerHTML={{
                    __html: (ele.outputModes || '-').replaceAll(',', '<br />'),
                  }}
                ></span>
              </Col>
            </Row>
          </div>
        ),
        label: ele.skillName,
      }
    })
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

export default React.memo(Skill)
