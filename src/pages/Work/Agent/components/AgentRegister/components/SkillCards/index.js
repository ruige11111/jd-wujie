import React from 'react'
import { Form, Input, Collapse, Col, Row, Radio, Button } from '@jd/jdesign-react'
import { DeleteOutlined } from '@jd/jdesign-icons-react'
import styles from './index.less'
import TagInput from '../TagInput'
const labelCol1 = { span: 3 }
const labelCol2 = { span: 6 }

const SkillCards = ({
  namePath,
  index,
  inputOptions,
  outputOptions,
  info,
  handleDelCards,
  onUpdateField,
}) => {
  const genExtra = () => (
    <DeleteOutlined
      style={{
        fontSize: '16px',
        marginLeft: '12px',
      }}
      onClick={(event) => {
        event.stopPropagation()
        handleDelCards(namePath)
      }}
    />
  )

  const handleCardTagPressEnter = (values) => {
    console.log(values)
    onUpdateField('tags', values)
  }

  // 自定义 JSON 验证函数
  const validateJson = (_, value) => {
    if (!value) {
      return Promise.resolve()
    }
    try {
      JSON.parse(value)
      return Promise.resolve()
    } catch (error) {
      return Promise.reject(new Error('请输入合法的 JSON 格式'))
    }
  }

  return (
    <Collapse
      ghost
      defaultActiveKey={['1']}
      className={styles.skillCardsContainer}
      expandIconPosition="end"
    >
      <Collapse.Panel header={`技能${index + 1}`} key={'1'} extra={genExtra()}>
        <Row gutter={24}>
          <Col span={12}>
            <Form.Item
              labelCol={labelCol2}
              name={[namePath, 'skillId']}
              label="技能ID"
              rules={[
                {
                  required: true,
                  message: '请以英文字母开头，仅支持英文字母、数字、“_”、“.”，100字以内',
                },
              ]}
            >
              <Input showCount maxLength="100" placeholder="以英文字母开头，字母、数字、“_”、“.”" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              labelCol={labelCol2}
              name={[namePath, 'skillName']}
              label="技能名称"
              rules={[{ required: true, message: '仅支持英文字母、数字、“_”、“.”，100字以内' }]}
            >
              <Input showCount maxLength="100" placeholder="请输入100字内的技能名称" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24} className={styles.formCol1}>
          <Col span={24}>
            <Form.Item
              labelCol={labelCol1}
              name={[namePath, 'description']}
              label="技能描述"
              rules={[{ required: true }, { type: 'string', max: 500 }]}
            >
              <Input.TextArea
                autoSize={{ minRows: 2, maxRows: 6 }}
                showCount
                maxLength={500}
                placeholder="请输入技能的详细描述，帮助用户和其他智能体了解该技能的功能和用途"
              />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={24} className={styles.formCol1}>
          <Col span={24}>
            <Form.Item
              className={styles.formCol1}
              labelCol={labelCol1}
              name={[namePath, 'tags']}
              label="技能标签"
            >
              <TagInput
                placeholder="请添加自定义标签，输入后点击回车添加，最多5个"
                onChange={handleCardTagPressEnter}
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item labelCol={labelCol1} label="出入参示意">
          <div className={styles.inputOutputPart}>
            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  className={styles.formItemVertical}
                  name={[namePath, 'inputModes']}
                  label="入参格式"
                  rules={[{ required: true }]}
                >
                  <Radio.Group style={{ width: '100%' }}>
                    <div className={styles.tagView}>
                      {inputOptions.map((item, index) => {
                        return (
                          <Radio key={index} value={item.value}>
                            {item.label}
                          </Radio>
                        )
                      })}
                    </div>
                  </Radio.Group>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  className={styles.formItemVertical}
                  name={[namePath, 'outputModes']}
                  label="出参格式"
                  rules={[{ required: true }]}
                >
                  <Radio.Group style={{ width: '100%' }}>
                    <div className={styles.tagView}>
                      {outputOptions.map((item, index) => {
                        return (
                          <Radio key={index} value={item.value}>
                            {item.label}
                          </Radio>
                        )
                      })}
                    </div>
                  </Radio.Group>
                </Form.Item>
              </Col>
            </Row>

            <Form.List name={[namePath, 'examples']} initialValue={[{}]}>
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }, index) => (
                    <div key={key} className={styles.inputOutputTipsItem}>
                      <div className={styles.inputOutputTipsItemTitle}>
                        出入参示意{index + 1}
                        {fields.length > 1 && (
                          <DeleteOutlined
                            style={{ marginLeft: '12px', cursor: 'pointer' }}
                            onClick={() => remove(name)}
                          />
                        )}
                      </div>
                      <Row gutter={24}>
                        <Col span={12} className={styles.inputOutputTipsItemCol}>
                          <div className={styles.tag}>Input</div>
                          <Form.Item
                            {...restField}
                            name={[name, 'input']}
                            label={null}
                            rules={[{ validator: validateJson }]}
                            validateTrigger="onChange"
                          >
                            <Input.TextArea
                              autoSize={{ minRows: 4, maxRows: 6 }}
                              className={styles.inputOutputItemTextArea}
                              placeholder="该技能可以处理的输入示例，提示用户或其他智能体如何使用该技能"
                            />
                          </Form.Item>
                        </Col>
                        <Col span={12} className={styles.inputOutputTipsItemCol}>
                          <div className={styles.tag}>Output</div>
                          <Form.Item
                            {...restField}
                            name={[name, 'output']}
                            label={null}
                            rules={[{ validator: validateJson }]}
                            validateTrigger="onChange"
                          >
                            <Input.TextArea
                              autoSize={{ minRows: 4, maxRows: 6 }}
                              className={styles.inputOutputItemTextArea}
                              placeholder="该技能的结果输出示例，提示用户或其他智能体如何使用该技能"
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </div>
                  ))}
                  <Button className={styles.inputOutputAddBtn} onClick={() => add()}>
                    + 添加出入参示意
                  </Button>
                </>
              )}
            </Form.List>
          </div>
        </Form.Item>
      </Collapse.Panel>
    </Collapse>
  )
}
export default SkillCards
