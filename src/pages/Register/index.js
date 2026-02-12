import React, { useEffect, useState, useCallback, forwardRef, useImperativeHandle } from 'react'
import { Drawer, Form, Input, Select, Divider, Radio, Checkbox, Button, message, Modal } from 'antd'
import { useAtom } from 'jotai'
import { DeleteOutlined, CloseOutlined } from '@ant-design/icons'
import { MarkdownAndView } from '@jd/mcp-ui-components'
import UploadIcon from './components/UploadIcon/index.js'

import styles from './index.less'
import SecondLevelTitle from './components/SecondLevelTitle'
import TagInput from './components/TagInput'
import SkillCards from './components/SkillCards'
import ThirdLevelTitle from './components/ThirdLevelTitle'
import JsonEditor from '@/components/JsonEditor'
import {
  getImgUploadInfo,
  getCatServerSum,
  getInputContent,
  getOutputContent,
  registerAgent,
} from '@/api/home.js'
import ContactErps from './components/ContactErps'
import { queryAgentAllInfo, editSaveAgent } from '@/api/agentManage'

import { transportOptions, abilityOptions } from '@/config/common.js'
import { spaceListAtom, selectedSpaceAtom } from '@/store/common'

const AGENT_CAPABILITY_KEYS = [
  'capabilitiesStreaming',
  'capabilitiesPushNotifications',
  'capabilitiesStateTransitionHistory',
]

const Register = forwardRef(({ onOk, id }, ref) => {
  const [visible, setVisible] = useState(false)
  const [form] = Form.useForm()
  // const [loading, setLoading] = useState(false);
  const [spaceOptions] = useAtom(spaceListAtom)
  const [selectedSpace] = useAtom(selectedSpaceAtom)

  const [catIdOptions, setCatIdOptions] = useState([])
  const [inputDefaultOptions, setInputDefaultOptions] = useState([])
  const [outputDefaultOptions, setOutputDefaultOptions] = useState([])

  const initialValues = {
    protocolType: 'a2a',
    iconUrl:
      '//ocre-ai-video.s3.cn-north-1.jdcloud-oss.com/mcp-server-logo/liyangyang106/66fa10627a1f404da9fd7301aefd76c4.png',
    securitySchemes: JSON.stringify({
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
      appIdAuth: {
        type: 'apiKey',
        in: 'header',
        name: 'app_id',
      },
    }),
    inputSchema: JSON.stringify({
      from_trace_id: {
        description: '继承哪个QA对（对应trace_id）接着提问',
        type: 'string',
      },
      query: {
        description: '用户问题(同时支持list)',
        oneOf: [
          {
            type: 'string',
          },
          {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                media: {
                  type: 'string',
                  description: '内容类型',
                },
                data: {
                  type: 'string',
                  description: '内容详情',
                },
              },
            },
          },
        ],
      },
      request_id: {
        description: '请求id，可用于日志追踪, 每个app内部，需自行保证每次请求唯一',
        type: 'string',
      },
      shared_data: {
        description: '当次请求的全局变量',
        type: 'object',
      },
      group_data: {
        description: '当次会话组的全局变量',
        type: 'object',
        properties: {
          user: {
            description: '用户信息',
            type: 'object',
            properties: {
              pin: {
                description: '用户PIN',
                type: 'string',
              },
              department: {
                description: '所属部门',
                type: 'string',
              },
            },
          },
        },
      },
    }),
  }

  const changeOpen = (data) => {
    setVisible(data)
  }
  useImperativeHandle(ref, () => ({
    changeOpen,
  }))

  useEffect(() => {
    if (form && id && visible) {
      fetchDetailAll()
    }
  }, [id, form, visible])

  useEffect(() => {
    form.setFieldValue('spaceId', selectedSpace?.id)
  }, [selectedSpace])

  const fetchDetailAll = useCallback(async () => {
    try {
      const res = await queryAgentAllInfo({ agentId: id })
      const next = res || {}
      const { agentTags, skills, defaultInputModes, defaultOutputModes } = next

      const capabilities = AGENT_CAPABILITY_KEYS.filter((key) => {
        const val = next[key]
        return val === true || val === 1
      })
      const nextFormate = {
        ...next,
        detailDes: next.detailDes || '',
        capabilities,
        agentTags: agentTags ? agentTags.split(',') : [],
        defaultInputModes: defaultInputModes?.split(','),
        defaultOutputModes: defaultOutputModes?.split(','),
        skills: skills?.map((item) => {
          return {
            ...item,
            tags: item.tags?.split(','),
            input: item.examples[0]?.input,
            output: item.examples[0]?.output,
            inputModes: item.inputModes?.split(','),
            outputModes: item.outputModes?.split(','),
          }
        }),
      }
      form.setFieldsValue(nextFormate)
    } catch (error) {
      console.error(error)
    } finally {
    }
  }, [id])

  const handleCancel = () => {
    form.resetFields()
    changeOpen(false)
  }

  // 分类
  const handleGetCatServerSum = async () => {
    try {
      const res = await getCatServerSum()
      if (res && res.length) {
        const list = res.map((item) => {
          return {
            label: item.catName,
            value: item.id,
          }
        })
        setCatIdOptions(list)
      } else {
        setCatIdOptions([])
      }
    } catch (error) {
      console.log(error)
      setCatIdOptions([])
    }
  }

  // 入参
  const handleGetInputContent = async () => {
    try {
      const res = await getInputContent()
      if (res && res.length) {
        const list = res.map((item) => {
          return {
            label: item,
            value: item,
          }
        })
        setInputDefaultOptions(list)
      } else {
        setInputDefaultOptions([])
      }
    } catch (error) {
      console.log(error)
      setInputDefaultOptions([])
    }
  }

  // 出参
  const handleGetOutputContent = async () => {
    try {
      const res = await getOutputContent()
      if (res && res.length) {
        const list = res.map((item) => {
          return {
            label: item,
            value: item,
          }
        })
        setOutputDefaultOptions(list)
      } else {
        setOutputDefaultOptions([])
      }
    } catch (error) {
      console.log(error)
      setOutputDefaultOptions([])
    }
  }
  const onFinishFailed = async ({ errorFields }) => {
    Modal.warning({
      title: '提示',
      content: errorFields[0].errors[0],
    })
  }

  // 注册
  const handleRegisterAgent = async (params) => {
    // setLoading(true);
    try {
      let fn = editSaveAgent
      const sendParams = {
        ...params,
      }
      if (id) {
        sendParams.id = id
        fn = editSaveAgent
      } else {
        fn = registerAgent
      }
      const res = await fn(sendParams)
      if (res) {
        message.success('提交成功')
        form.resetFields()
        onOk && onOk()
        handleCancel()
      }
    } catch (error) {
      message.error(error, '提交失败，请重试')
    } finally {
      // setLoading(false);
    }
  }

  useEffect(() => {
    handleGetCatServerSum()
    handleGetInputContent()
    handleGetOutputContent()
  }, [])

  const handleFinish = (values) => {
    const { capabilities, agentTags, defaultInputModes, defaultOutputModes, skills } = values
    let formatParams = {}
    let skillList = skills?.map((item) => {
      return {
        ...item,
        tags: item.tags?.join(','),
        inputModes: item.inputModes?.join(','),
        outputModes: item.outputModes?.join(','),
        examples: {
          input: item.input,
          output: item.output,
        },
      }
    })

    // 能力单独处理
    const capabilityBools = {}
    for (const name of AGENT_CAPABILITY_KEYS) {
      capabilityBools[name] = capabilities.includes(name)
    }

    delete formatParams.capabilities
    formatParams = {
      ...formatParams,
      ...capabilityBools,
      ...values,
      agentTags: agentTags?.join(','),
      defaultInputModes: defaultInputModes?.join(','),
      defaultOutputModes: defaultOutputModes?.join(','),
      skills: skillList,
    }
    handleRegisterAgent(formatParams)
  }

  return (
    <Drawer
      title={
        <div className={styles.registerHeader}>
          <p className={styles.title}>{`${id ? '编辑' : '注册'}`}智能体</p>
          <p className={styles.subTitle}>填写下面的表格以{`${id ? '编辑' : '注册'}`}您的智能体</p>
        </div>
      }
      placement="right"
      width={1000}
      onClose={handleCancel}
      open={visible}
      closable={false}
      className={styles.registerContainer}
      extra={<Button type="text" icon={<CloseOutlined />} onClick={handleCancel} />}
      footer={
        <div className={styles.registerFooter}>
          <Button onClick={handleCancel}>取消</Button>
          <Button type="primary" style={{ background: '#303030' }} onClick={() => form.submit()}>
            提交
          </Button>
        </div>
      }
    >
      <div className={styles.centerBorder}>
        <SecondLevelTitle text="基本信息" />
        <Form
          form={form}
          name="dynamic_form_complex"
          layout="vertical"
          onFinish={handleFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
          initialValues={initialValues}
        >
          <div className={styles.formItemFlexBox}>
            <div className={styles.item}>
              <Form.Item
                name="name"
                label="名称"
                rules={[
                  { required: true, message: '请输入智能体的名称' },
                  { type: 'string', max: 100 },
                ]}
              >
                <Input showCount maxLength={100} placeholder="请输入智能体的名称，20字以内" />
              </Form.Item>
              <Form.Item
                name="spaceId"
                label="归属空间"
                rules={[{ required: true, message: '请选择您要注册的智能体所归属的空间名称' }]}
              >
                <Select
                  placeholder="请选择您要注册的智能体所归属的空间名称"
                  allowClear
                  options={spaceOptions}
                />
              </Form.Item>
            </div>
            <div className={styles.item}>
              <Form.Item name="iconUrl" label="icon">
                <UploadIcon uploadInfo={getImgUploadInfo} />
              </Form.Item>
            </div>
          </div>
          <div className={styles.formItemFlexBox}>
            <div className={styles.item}>
              <Form.Item name="catId" label="智能体分类" rules={[{ required: true }]}>
                <Select
                  placeholder="请选择您要注册的智能体的分类"
                  options={catIdOptions}
                  allowClear
                />
              </Form.Item>
            </div>
            <div className={styles.item}>
              <Form.Item name="agentTags" label="智能体标签">
                <TagInput />
              </Form.Item>
            </div>
          </div>
          <Form.Item
            name="description"
            label="描述"
            rules={[{ required: true }, { type: 'string', max: 500 }]}
          >
            <Input.TextArea
              autoSize={{ minRows: 2, maxRows: 6 }}
              showCount
              maxLength={500}
              placeholder="请输入一个易于理解的描述，帮助用户和其他智能体了解其用途"
            />
          </Form.Item>
          <div className={styles.formItemFlexBox}>
            <div className={styles.item}>
              <Form.Item name="documentationUrl" label="介绍文档地址">
                <Input placeholder="请输入智能体的介绍文档地址" />
              </Form.Item>
            </div>
            <div className={styles.item}>
              <Form.Item
                name="version"
                label="智能体版本"
                rules={[
                  { required: true },
                  {
                    pattern: /^\d+\.\d+\.\d+$/,
                    message: '仅支持 x.x.x 格式，例如：1.0.0',
                  },
                ]}
                validateTrigger="onBlur"
              >
                <Input placeholder="请输入智能体的版本，仅支持 x.x.x 格式，例如：1.0.0" />
              </Form.Item>
            </div>
          </div>
          <Form.Item
            name="contactErps"
            label="添加联系人"
            rules={[{ required: true, message: '请添加联系人' }]}
          >
            <ContactErps />
          </Form.Item>
          <Form.Item name="jumpUrl" label="跳转URL">
            <Input placeholder="请填写用于直接访问智能体的网页跳转url" />
          </Form.Item>
          <Divider />
          <p className={styles.thirdLevelTitle}>接口信息</p>
          <div className={styles.formItemFlexBox}>
            <div className={styles.item}>
              <Form.Item
                name="url"
                label="首选端点url"
                rules={[
                  { required: true, message: '请填写与智能体交互的首选端点URL' },
                  { type: 'url', warningOnly: true },
                ]}
              >
                <Input placeholder="请填写与智能体交互的首选端点URL" />
              </Form.Item>
            </div>
            <div className={styles.item}>
              <Form.Item
                name="transport"
                label="传输协议"
                rules={[{ required: true, message: '请选择默认传输方式' }]}
              >
                <Select
                  allowClear
                  style={{ width: '100%' }}
                  placeholder="请选择默认传输方式"
                  options={transportOptions}
                />
              </Form.Item>
            </div>
          </div>
          <div className={styles.formItemFlexBox}>
            <div className={styles.item}>
              <Form.Item
                name="grayUrl"
                label="灰度端点url"
                style={{ marginBottom: 0 }}
                rules={[
                  { required: true, message: '请填写与智能体交互的灰度端点URL' },
                  { type: 'url', warningOnly: true },
                ]}
              >
                <Input placeholder="请填写与智能体交互的灰度端点URL" />
              </Form.Item>
            </div>
            <div className={styles.item}>
              <Form.Item
                name="grayTransport"
                label="传输协议"
                style={{ marginBottom: 0 }}
                rules={[{ required: true, message: '请选择默认传输方式' }]}
              >
                <Select
                  allowClear
                  style={{ width: '100%' }}
                  placeholder="请选择默认传输方式"
                  options={transportOptions}
                />
              </Form.Item>
            </div>
          </div>
          <Divider />
          <p className={styles.thirdLevelTitle} style={{ marginBottom: 0 }}>
            附加接口
          </p>
          <Form.List name="additionalUrlTransports">
            {(fields, { add, remove }) => {
              return (
                <>
                  <div className={styles.btnBox}>
                    <div className={styles.addUrlBtn} onClick={() => add({}, fields.length)}>
                      + 添加备选端点url
                    </div>
                  </div>
                  {fields.map(({ key, name }) => (
                    <div className={styles.backupFlexBox} key={key}>
                      <div className={styles.item}>
                        <Form.Item
                          name={[name, 'url']}
                          label={`备选端点url #${key + 1}`}
                          rules={[
                            { required: true, message: '请填写与智能体交互的额外端点URL' },
                            { type: 'url', warningOnly: true },
                          ]}
                        >
                          <Input placeholder="请填写与智能体交互的额外端点URL" />
                        </Form.Item>
                      </div>
                      <div className={styles.item}>
                        <Form.Item
                          name={[name, 'transport']}
                          label={`传输协议 #${key + 1}`}
                          rules={[{ required: true, message: '请选择传输方式' }]}
                        >
                          <Select
                            allowClear
                            style={{ width: '100%' }}
                            placeholder="请选择传输方式"
                            options={transportOptions}
                          />
                        </Form.Item>
                      </div>
                      <DeleteOutlined onClick={() => remove(name)} />
                    </div>
                  ))}
                </>
              )
            }}
          </Form.List>
          <Divider style={{ marginTop: '12px' }} />
          <p className={styles.thirdLevelTitle}>智能体提供方信息</p>
          <div className={styles.formItemFlexBox}>
            <div className={styles.item}>
              <Form.Item name="providerOrganization" label="提供方名称" style={{ marginBottom: 0 }}>
                <Input placeholder="请填写智能体的提供方名称，建议填写3级部门名称，如“B端AI产品部”" />
              </Form.Item>
            </div>
            <div className={styles.item}>
              <Form.Item name="providerUrl" label="提供方url" style={{ marginBottom: 0 }}>
                <Input placeholder="请填写供商网站或相关文档的URL" />
              </Form.Item>
            </div>
          </div>
          <Divider />
          <Form.Item name="protocolType" label="传输协议类型" rules={[{ required: true }]}>
            <Radio.Group
              optionType="button"
              options={[
                { value: 'a2a', label: 'A2A' },
                { value: 'oxygen', label: 'Oxygen' },
              ]}
            />
          </Form.Item>
          <SecondLevelTitle text="技能" />
          <Form.List name="skills">
            {(fields, { add, remove }) => {
              return (
                <>
                  <div className={styles.btnBox} style={{ marginBottom: '10px' }}>
                    <div className={styles.addUrlBtn} onClick={() => add({}, fields.length)}>
                      + 添加技能
                    </div>
                  </div>
                  {fields.map(({ key, name }, index) => (
                    <SkillCards
                      form={form}
                      index={key}
                      namePath={name}
                      key={key}
                      inputOptions={inputDefaultOptions}
                      outputOptions={outputDefaultOptions}
                      handleDelCards={() => {
                        remove(name)
                      }}
                      onUpdateField={(field, value) => {
                        form.setFieldValue([name, field], value)
                      }}
                    />
                  ))}
                </>
              )
            }}
          </Form.List>
          <SecondLevelTitle text="高级设置" style={{ paddingTop: '10px' }} />
          <ThirdLevelTitle text="出入参格式" />
          <div className={styles.formItemFlexBox}>
            <div className={styles.item}>
              <Form.Item name="defaultInputModes" label="默认入参格式" rules={[{ required: true }]}>
                <Checkbox.Group style={{ width: '100%' }}>
                  <div className={styles.tagView}>
                    {inputDefaultOptions.map((item) => (
                      <div key={item.value}>
                        <Checkbox value={item.value}>{item.label}</Checkbox>
                      </div>
                    ))}
                  </div>
                </Checkbox.Group>
              </Form.Item>
            </div>
            <div className={styles.item}>
              <Form.Item
                name="defaultOutputModes"
                label="默认出参格式"
                rules={[{ required: true }]}
              >
                <Checkbox.Group style={{ width: '100%' }}>
                  <div className={styles.tagView}>
                    {outputDefaultOptions.map((item, index) => {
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
          <ThirdLevelTitle
            text="能力声明"
            icon
            tipText="“能力声明”指智能体支持可选功能声明，包括是否支持Server-Sent Events (SSE)流式相应，是否支持推送任务执行更新信息，是否支持历史状态传输"
          />
          <Form.Item name="capabilities" label="支持的能力" rules={[{ required: true }]}>
            <Checkbox.Group style={{ width: '100%' }}>
              <div className={styles.formItemView}>
                {abilityOptions.map((item, _) => {
                  return (
                    <div span={20} key={item.value}>
                      <Checkbox value={item.value}>{item.label}</Checkbox>
                    </div>
                  )
                })}
              </div>
            </Checkbox.Group>
          </Form.Item>
          <Divider />
          <ThirdLevelTitle
            text="安全设置"
            icon
            tipText="“安全设置”指可用于请求授权的安全方案声明。type是方案名称。遵循 OpenAPI 3.0 安全方案对象。"
          />

          <Form.Item
            name="securitySchemes"
            label="安全方案协议规范"
            rules={[
              { required: true },
              {
                validator: (_, value) => {
                  if (!value || !value.trim()) {
                    return Promise.reject('安全方案协议规范不能为空')
                  }
                  try {
                    JSON.parse(value.trim())
                    return Promise.resolve()
                  } catch (e) {
                    return Promise.reject('JSON 格式错误')
                  }
                },
              },
            ]}
          >
            <JsonEditor />
          </Form.Item>

          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) =>
              prevValues.protocolType !== currentValues.protocolType
            }
          >
            {() => {
              const protocolType = form.getFieldValue('protocolType')
              if (protocolType === 'oxygen') {
                return (
                  <>
                    <ThirdLevelTitle text="自定义数据" />
                    <Form.Item
                      name="inputSchema"
                      label="输入 Schema (JSON)"
                      rules={[
                        { required: true },
                        {
                          validator: (_, value) => {
                            if (!value || !value.trim()) {
                              return Promise.reject('安全方案协议规范不能为空')
                            }
                            try {
                              JSON.parse(value.trim())
                              return Promise.resolve()
                            } catch (e) {
                              return Promise.reject('JSON 格式错误')
                            }
                          },
                        },
                      ]}
                    >
                      <JsonEditor />
                    </Form.Item>
                    <Form.Item
                      name="customConfig"
                      label="custom_config"
                      tooltip="自定义数据区域，根据实际夜场场景个性化配置"
                      rules={[
                        {
                          validator: (_, value) => {
                            if (!value || !value.trim()) {
                              return Promise.resolve()
                            }
                            try {
                              JSON.parse(value.trim())
                              return Promise.resolve()
                            } catch (e) {
                              return Promise.reject('JSON 格式错误')
                            }
                          },
                        },
                      ]}
                    >
                      <JsonEditor />
                    </Form.Item>
                  </>
                )
              }
            }}
          </Form.Item>
          <SecondLevelTitle text="服务详情" />
          <Form.Item name="detailDes" label="">
            <MarkdownAndView />
          </Form.Item>
        </Form>
      </div>
    </Drawer>
  )
})

export default Register
