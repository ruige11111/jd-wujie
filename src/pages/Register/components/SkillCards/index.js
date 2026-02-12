import React, { useEffect, useState } from 'react'
import { Form, Input, Collapse, Tag, Checkbox, Col, Row } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import styles from './index.less'
import TagInput from '../TagInput'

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
      expandIconPosition="start"
    >
      <Collapse.Panel header={`技能 ${index + 1}`} key={'1'} extra={genExtra()}>
        <div className={styles.cardsFlexBox}>
          <div className={styles.item}>
            <Form.Item
              name={[namePath, 'skillId']}
              label="技能ID"
              rules={[
                {
                  required: true,
                  message: '请以英文字母开头，仅支持英文字母、数字、“_”、“.”，100字以内',
                },
              ]}
            >
              <Input
                showCount
                maxLength="100"
                placeholder="请填写技能ID，以英文字母开头，字母、数字、“_”、“.”"
              />
            </Form.Item>
          </div>
          <div className={styles.item}>
            <Form.Item
              name={[namePath, 'skillName']}
              label="技能名称"
              rules={[{ required: true, message: '仅支持英文字母、数字、“_”、“.”，100字以内' }]}
            >
              <Input showCount maxLength="100" placeholder="请填写技能的名称，100字以内.”" />
            </Form.Item>
          </div>
        </div>
        <Form.Item
          name={[namePath, 'description']}
          label="技能描述"
          rules={[{ required: true }, { type: 'string', max: 500 }]}
        >
          <Input.TextArea
            autoSize={{ minRows: 2, maxRows: 6 }}
            showCount
            maxLength={500}
            placeholder="请填写技能的详细描述，帮助用户和其他智能体了解该技能的功能和用途"
          />
        </Form.Item>
        <Form.Item name={[namePath, 'tags']} label="技能标签">
          <TagInput onChange={handleCardTagPressEnter} />
        </Form.Item>
        <p style={{ marginBottom: 6 }}>示意</p>
        <div className={styles.tagView}>
          <p>
            <Tag className={styles.tag}>input</Tag>
          </p>
          <Form.Item
            name={[namePath, 'input']}
            label={null}
            rules={[{ validator: validateJson }]}
            validateTrigger="onChange"
          >
            <Input.TextArea
              autoSize={{ minRows: 2, maxRows: 6 }}
              style={{ background: '#F3F4F6' }}
              placeholder="该技能可以处理的输入示例，提示用户或其他智能体如何使用该技能"
            />
          </Form.Item>
        </div>
        <div className={styles.tagView} style={{ marginTop: 5 }}>
          <p>
            <Tag className={styles.tag}>output</Tag>
          </p>
          <Form.Item
            name={[namePath, 'output']}
            label={null}
            rules={[{ validator: validateJson }]}
            validateTrigger="onChange"
          >
            <Input.TextArea
              autoSize={{ minRows: 2, maxRows: 6 }}
              style={{ background: '#F3F4F6' }}
              placeholder="该技能的结果输出示例，提示用户或其他智能体如何使用该技能"
            />
          </Form.Item>
        </div>
        <div className={styles.cardsFlexBox}>
          <div className={styles.item}>
            <Form.Item
              name={[namePath, 'inputModes']}
              label="入参格式"
              rules={[{ required: true }]}
            >
              <Checkbox.Group style={{ width: '100%' }}>
                <div className={styles.tagView}>
                  {inputOptions.map((item, index) => {
                    return (
                      <div span={20} key={index}>
                        <Checkbox value={item.value}>{item.label}</Checkbox>
                      </div>
                    )
                  })}
                </div>
              </Checkbox.Group>
            </Form.Item>
          </div>
          <div className={styles.item}>
            <Form.Item
              name={[namePath, 'outputModes']}
              label="出参格式"
              rules={[{ required: true }]}
            >
              <Checkbox.Group style={{ width: '100%' }}>
                <div className={styles.tagView}>
                  {outputOptions.map((item, index) => {
                    return (
                      <div key={index}>
                        <Checkbox value={item.value}>{item.label}</Checkbox>
                      </div>
                    )
                  })}
                </div>
              </Checkbox.Group>
            </Form.Item>
          </div>
        </div>
      </Collapse.Panel>
    </Collapse>
  )
}
export default SkillCards
