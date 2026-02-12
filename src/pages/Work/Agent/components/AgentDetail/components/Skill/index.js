import React, { useState, useMemo, useEffect } from 'react'
import { Markdown } from '@jd/mcp-ui-components'
import { Descriptions, Collapse } from '@jd/jdesign-react'
import { ProEmpty } from '@jd/jdesign-react-pro'
import { descriptionsLabelStyle ,descriptionsNewLabelStyle} from '../../../../config'
import css from './index.less'

const { Panel } = Collapse

const Skill = (props) => {
  const { data = {} } = props
  // 初始化时就设置所有技能ID为展开状态
  const [active, setActive] = useState(data.length ? (data || []).map((ele) => ele.skillId) : ['empty'])

  useEffect(() => {
    if (data.length) {
      setActive((data || []).map((ele) => ele.skillId))
    }
  }, [data])

  const renderPanels = useMemo(() => {
    if (!data || data.length === 0) {
      return (
        <Panel header="暂无技能" key="empty">
          <div className={css.empty}>
            <ProEmpty description="暂无数据" />
          </div>
        </Panel>
      )
    }

    return (data || []).map((ele, index) => {
      return (
        <Panel header={ele.skillName} key={ele.skillId}>
          <div key={index} className={css.content}>
            {/* 基础信息 */}
            <Descriptions
              title=""
              bordered
              column={2}
              labelStyle={descriptionsLabelStyle}
              className={css.descriptions}
            >
              <Descriptions.Item label="技能ID">{ele.skillId || '-'}</Descriptions.Item>
              <Descriptions.Item label="标签">{ele.tags || '-'}</Descriptions.Item>
              <Descriptions.Item label="技能描述" span={2}>
                {ele.description || '-'}
              </Descriptions.Item>
            </Descriptions>

            {/* 输入输出模式 */}
            <Descriptions
              title="出入参示意"
              bordered
              column={2}
              labelStyle={descriptionsNewLabelStyle}
            >
              <Descriptions.Item label="入参格式">
                <span
                  dangerouslySetInnerHTML={{
                    __html: (ele.inputModes || '-').replaceAll(',', '<br />'),
                  }}
                ></span>
              </Descriptions.Item>
              <Descriptions.Item label="出参格式">
                <span
                  dangerouslySetInnerHTML={{
                    __html: (ele.outputModes || '-').replaceAll(',', '<br />'),
                  }}
                ></span>
              </Descriptions.Item>
              {/* 示例 */}
              {(ele.examples || []).length > 0 && (
                <>
                  {(ele.examples || []).map((example, exampleIndex) => {
                    let input
                    let output
                    try {
                      input = JSON.stringify(JSON.parse(example?.input), null, 2)
                      output = JSON.stringify(JSON.parse(example.output), null, 2)
                    } catch (error) {
                      console.error(error)
                    }
                    return (
                      <>
                        <Descriptions.Item label={`出入参示意${exampleIndex + 1}-Input`}>
                          <Markdown content={input}
                          // needFormat={true}
                          />
                        </Descriptions.Item>
                        <Descriptions.Item label={`出入参示意${exampleIndex + 1}-Output`}>
                          <Markdown content={output} needFormat={true} />
                        </Descriptions.Item>
                      </>
                    )
                  })}
                </>
              )}
            </Descriptions>
          </div>
        </Panel>
      )
    })
  }, [data])

  return (
    <div className={css.overview}>
      <Collapse
        className={data.length ? '' : css.empty}
        style={{ marginBottom: 20 }}
        onChange={(key) => {
          setActive(key)
        }}
        activeKey={active}
      >
        {renderPanels}
      </Collapse>
    </div>
  )
}

export default React.memo(Skill)
