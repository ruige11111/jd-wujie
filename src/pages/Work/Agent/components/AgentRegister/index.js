import { DeleteOutlined } from '@jd/jdesign-icons-react'
import { MarkdownAndView } from '@jd/mcp-ui-components'
import {
  Button,
  Checkbox,
  Form,
  Input,
  message,
  Modal,
  Radio,
  Select,
  Row,
  Col,
} from '@jd/jdesign-react'
import { useAtom } from 'jotai'
import { useCallback, useEffect, useState } from 'react'
import UploadIcon from './components/UploadIcon/index.js'
import { useParams } from 'react-router-dom'
import { editSaveAgent, queryAgentAllInfo } from '@/api/agentManage'
import {
  getCatServerSum,
  getImgUploadInfo,
  getInputContent,
  getOutputContent,
  registerAgent,
} from '@/api/home.js'
import JsonEditor from '@/components/JsonEditor'
import ContactErps from './components/ContactErps.js'
import SkillCards from './components/SkillCards/index.js'
import TagInput from './components/TagInput/index.js'
import styles from './index.less'
import backIcon from '@/assets/work-agent/back-arrow.png'
import { abilityOptions, transportOptions } from '@/config/common.js'
import { selectedSpaceAtom, spaceListAtom } from '@/store/common'
import AnchorNav from './components/AnchorNav/index.js'
import { Tooltip } from 'antd'
import DefaultAvatar from '@/assets/work-agent/default-avatar.png'


const AGENT_CAPABILITY_KEYS = [
  'capabilitiesStreaming',
  'capabilitiesPushNotifications',
  'capabilitiesStateTransitionHistory',
]

const SecondLevelTitle = ({ id, text, style, desc }) => {
  return (
    <div id={id} 
    style={style}
    className={styles.secondLevelTitle}>
      {text}
      <p className={styles.desc}>
        {desc}
      </p>
    </div>
  )
}
const Divider = () => <div className={styles.line}></div>

const labelCol1 = { span: 3 }
const labelCol2 = { span: 6 }

const AgentRegister = () => {
  const { id } = useParams()
  const [form] = Form.useForm()
  // const [loading, setLoading] = useState(false);
  const [spaceOptions] = useAtom(spaceListAtom)
  const [selectedSpace] = useAtom(selectedSpaceAtom)

  const [catIdOptions, setCatIdOptions] = useState([])
  const [inputDefaultOptions, setInputDefaultOptions] = useState([])
  const [outputDefaultOptions, setOutputDefaultOptions] = useState([])

  const initialValues = {
    protocolType: 'a2a',
    // iconUrl:
    //   '//ocre-ai-video.s3.cn-north-1.jdcloud-oss.com/mcp-server-logo/liyangyang106/66fa10627a1f404da9fd7301aefd76c4.png',
    // 注意不能传 base64 格式的图片，否则后端会报错
    // iconUrl: DefaultAvatar
    iconUrl: '//ai-agent-plat.s3.cn-north-1.jdcloud-oss.com/agenticononline/202512/dfac196f1d6840159df816bfdc90ba52.png',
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

  useEffect(() => {
    if (form && id) {
      fetchDetailAll()
    }
  }, [id, form])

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
            // input: item.examples[0]?.input,
            // output: item.examples[0]?.output,
            // inputModes: item.inputModes?.split(','),
            // outputModes: item.outputModes?.split(','),
          }
        }),
      }
      form.setFieldsValue(nextFormate)
    } catch (error) {
      console.error(error)
    } finally {
    }
  }, [id])

  const handleGoBack = () => {
    form.resetFields()
    // changeOpen(false)
    // 返回上一级
    window.history.back()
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
      // TODO:待后端确认返回值
      if (res || res === null) {
        message.success('提交成功')
        setTimeout(() => {
          handleGoBack()
        }, 2000)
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
        // inputModes: item.inputModes?.join(','),
        // outputModes: item.outputModes?.join(','),
        // examples: {
        //   input: item.input,
        //   output: item.output,
        // },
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

  // 定义导航模块
  const navSections = [
    { id: 'basic-info', title: '基本信息' },
    { id: 'interface-info', title: '接口信息' },
    { id: 'provider-info-1', title: '智能体提供方信息' },
    { id: 'skills-info', title: '技能' },
    { id: 'advanced-settings', title: '高级设置' },
    { id: 'provider-info-2', title: '智能体详情' },
  ]

  return (
    <div className={styles.wapper}>
      <div className={styles.registerContainer}>
        <div className={styles.registerContainerHeader}>
          <span className={styles.goBack} onClick={handleGoBack}>
            <img src={backIcon} alt="" />
          </span>
          <span>{id ? '修改' : '新增'}智能体信息</span>
        </div>
        <div className={styles.contentWrapper} id="content-wrapper">
          <div className={styles.centerBorder}>
            <Form
              form={form}
              name="dynamic_form_complex"
              onFinish={handleFinish}
              onFinishFailed={onFinishFailed}
              autoComplete="off"
              initialValues={initialValues}
              className={styles.from}
            >
              <div className={styles.formItems}>
                <SecondLevelTitle text="基本信息" id="basic-info" />
                <div className={styles.formItemsPart}>
                  <Row gutter={24}>
                    <Col span={12}>
                      <Row gutter={24}>
                        <Col span={24}>
                          <Form.Item
                            name="name"
                            labelCol={labelCol2}
                            label="智能体名称"
                            rules={[
                              { required: true, message: '请输入智能体的名称' },
                              { type: 'string', max: 20 },
                            ]}
                          >
                            <Input
                              showCount
                              maxLength={20}
                              placeholder="请输入智能体的名称，20字以内"
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                      <Row gutter={24}>
                        <Col span={24}>
                          <Form.Item
                            name="spaceId"
                            labelCol={labelCol2}
                            label="归属空间"
                            rules={[
                              { required: true, message: '请选择您要注册的智能体所归属的空间名称' },
                            ]}
                          >
                            <Select
                              disabled={true}
                              placeholder="请选择您要注册的智能体所归属的空间名称"
                              allowClear
                              options={spaceOptions}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </Col>
                    <Col span={12}>
                      <Form.Item labelCol={labelCol2} name="iconUrl" label="智能体头像">
                        <UploadIcon uploadInfo={getImgUploadInfo} />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={24}>
                    <Col span={12}>
                      <Form.Item
                        labelCol={labelCol2}
                        name="catId"
                        label="智能体分类"
                        rules={[{ required: true }]}
                      >
                        <Select
                          placeholder="请选择您要注册的智能体的分类"
                          options={catIdOptions}
                          allowClear
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item labelCol={labelCol2} name="agentTags" label="智能体标签">
                        <TagInput 
                          className={styles.tagInput}
                          placeholder="请添加自定义标签，输入后点击回车添加，最多5个" />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row gutter={24} className={styles.formCol1}>
                    <Col span={24}>
                      <Form.Item
                        name="description"
                        labelCol={labelCol1}
                        label="描述信息"
                        rules={[{ required: true }, { type: 'string', max: 100 }]}
                      >
                        <Input.TextArea
                          autoSize={{ minRows: 2, maxRows: 6 }}
                          showCount
                          maxLength={100}
                          placeholder="请输入一个易于理解的描述，帮助用户和其他智能体了解其用途"
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={24}>
                    <Col span={12}>
                      <Form.Item labelCol={labelCol2} name="documentationUrl" label="介绍文档URL">
                        <Input placeholder="请输入智能体介绍文档的URL" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name="version"
                        labelCol={labelCol2}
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
                    </Col>
                  </Row>

                  <Row gutter={24} className={styles.formCol1}>
                    <Col span={24}>
                      <Form.Item
                        name="contactErps"
                        label="添加联系人"
                        labelCol={labelCol1}
                        rules={[{ required: true, message: '请添加联系人' }]}
                      >
                        <ContactErps />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={24} className={styles.formCol1}>
                    <Col span={24}>
                      <Form.Item labelCol={labelCol1} name="jumpUrl" label="跳转URL">
                        <Input placeholder="请输入智能体介绍文档的URL" />
                      </Form.Item>
                    </Col>
                  </Row>
                </div>

                <SecondLevelTitle text="接口信息"
                  style={{ fontSize: 14 }}
                  id="interface-info" />
                <div className={styles.formItemsPart}>
                  <Row gutter={24}>
                    <Col span={12}>
                      <Form.Item
                        labelCol={labelCol2}
                        name="url"
                        label="首选端点URL"
                        rules={[
                          { required: true, message: '请填写与智能体交互的首选端点URL' },
                          { type: 'url'},
                        ]}
                      >
                        <Input placeholder="请填写与智能体交互的首选端点URL" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name="transport"
                        label="传输协议"
                        labelCol={labelCol2}
                        rules={[{ required: true, message: '请选择默认传输方式' }]}
                      >
                        <Select
                          allowClear
                          style={{ width: '100%' }}
                          placeholder="请选择"
                          options={transportOptions}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row gutter={24}>
                    <Col span={12}>
                      <Form.Item
                        name="grayUrl"
                        label="灰度端点URL"
                        style={{ marginBottom: 0 }}
                        labelCol={labelCol2}
                        rules={[
                          { required: true, message: '请填写与智能体交互的灰度端点URL' },
                          { type: 'url' },
                        ]}
                      >
                        <Input placeholder="请填写与智能体交互的灰度端点URL" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name="grayTransport"
                        label="传输协议"
                        labelCol={labelCol2}
                        style={{ marginBottom: 0 }}
                        rules={[{ required: true, message: '请选择默认传输方式' }]}
                      >
                        <Select
                          allowClear
                          style={{ width: '100%' }}
                          placeholder="请选择"
                          options={transportOptions}
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={24} className={styles.formCol1}>
                    <Col span={24}>
                      <Form.Item
                        style={{ marginTop: '16px' }}
                        labelCol={labelCol1}
                        label="附加接口"
                      >
                        <Form.List name="additionalUrlTransports">
                          {(fields, { add, remove }) => {
                            return (
                              <div className={styles.formList}>
                                {fields.map(({ key, name }) => (
                                  <div className={styles.backupFlexBox} key={key}>
                                    <div className={styles.itemLabel}>
                                      <span>备选端点{key + 1}</span>
                                      <DeleteOutlined onClick={() => remove(name)} />
                                    </div>
                                    <div className={styles.item}>
                                      <Row gutter={24}>
                                        <Col span={12}>
                                          <Form.Item
                                            name={[name, 'url']}
                                            label="备选端点URL"
                                            labelCol={labelCol2}
                                            className={styles.inputBackgroundColor}
                                            rules={[
                                              {
                                                required: true,
                                                message: '请填写与智能体交互的额外端点URL',
                                              },
                                              { type: 'url' },
                                            ]}
                                          >
                                            <Input
                                              // dongDesign 不能写行内样式 有bug
                                              // style={{ backgroundColor: '#fff' }}
                                              placeholder="请填写与智能体交互的额外端点URL"
                                            />
                                          </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                          <Form.Item
                                            name={[name, 'transport']}
                                            labelCol={labelCol2}
                                            label={`传输协议`}
                                            rules={[{ required: true, message: '请选择传输方式' }]}
                                          >
                                            <Select
                                              allowClear
                                              style={{ width: '100%' }}
                                              placeholder="请选择"
                                              options={transportOptions}
                                            />
                                          </Form.Item>
                                        </Col>
                                      </Row>
                                    </div>
                                  </div>
                                ))}
                                <Button
                                  className={styles.addUrlBtn}
                                  onClick={() => add({}, fields.length)}
                                >
                                  + 添加
                                </Button>
                              </div>
                            )
                          }}
                        </Form.List>
                      </Form.Item>
                    </Col>
                  </Row>
                </div>

                <SecondLevelTitle text="智能体提供方信息"
                  style={{ fontSize: 14 }}
                  id="provider-info-1" />
                <div className={styles.formItemsPart}>
                  <Row gutter={24}>
                    <Col span={12}>
                      <Form.Item
                        labelCol={labelCol2}
                        name="providerOrganization"
                        label="提供方名称"
                        style={{ marginBottom: 0 }}
                      >
                        <Input placeholder="建议填写3级部门名称，如“B端AI产品部”" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        labelCol={labelCol2}
                        name="providerUrl"
                        label="提供方URL"
                        style={{ marginBottom: 0 }}
                      >
                        <Input placeholder="请输入供商网站或相关文档的URL" />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row gutter={24}>
                    <Col span={12}>
                      <Form.Item
                        labelCol={labelCol2}
                        style={{ marginTop: '16px' }}
                        name="protocolType"
                        label="传输协议类型"
                        rules={[{ required: true }]}
                      >
                        <Radio.Group
                          // optionType="button"
                          options={[
                            { value: 'a2a', label: 'A2A协议' },
                            { value: 'oxygen', label: 'Oxygen协议' },
                          ]}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12}></Col>
                  </Row>
                </div>
                <Divider />

                <SecondLevelTitle text="技能" id="skills-info" />
                <div className={styles.formItemsPart}>
                  <Form.List name="skills">
                    {(fields, { add, remove }) => {
                      return (
                        <div className={styles.formList}>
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

                          <Button
                            className={styles.addSkillsBtn}
                            onClick={() => add({}, fields.length)}
                          >
                            + 添加技能
                          </Button>
                        </div>
                      )
                    }}
                  </Form.List>
                </div>
                <Divider />

                <SecondLevelTitle
                  text="高级设置"
                  style={{ paddingTop: '10px', fontSize: 14 }}
                  id="advanced-settings"
                />
                <div className={styles.formItemsPart}>
                  <Row gutter={24} className={styles.formCol1}>
                    <Col span={24}>
                      <Form.Item
                        name="defaultInputModes"
                        label="默认入参格式"
                        labelCol={labelCol1}
                        rules={[{ required: true }]}
                      >
                        <Checkbox.Group style={{ width: '100%' }}>
                          <div className={styles.changeItemGroup}>
                            {inputDefaultOptions.map((item) => (
                              <Checkbox key={item.value} value={item.value}>
                                {item.label}
                              </Checkbox>
                            ))}
                          </div>
                        </Checkbox.Group>
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row gutter={24} className={styles.formCol1}>
                    <Col span={24}>
                      <Form.Item
                        name="defaultOutputModes"
                        labelCol={labelCol1}
                        label="默认出参格式"
                        rules={[{ required: true }]}
                      >
                        <Checkbox.Group style={{ width: '100%' }}>
                          <div className={styles.changeItemGroup}>
                            {outputDefaultOptions.map((item, index) => {
                              return (
                                <Checkbox key={item.value} value={item.value}>
                                  {item.label}
                                </Checkbox>
                              )
                            })}
                          </div>
                        </Checkbox.Group>
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row gutter={24} className={styles.formCol1}>
                    <Col span={24}>
                      <Form.Item
                        labelCol={labelCol1}
                        // tooltip="“能力声明”指智能体支持可选功能声明，包括是否支持Server-Sent Events (SSE)流式相应，是否支持推送任务执行更新信息，是否支持历史状态传输"
                        name="capabilities"
                        label={
                          <Tooltip title="“能力声明”指智能体支持可选功能声明，包括是否支持Server-Sent Events (SSE)流式相应，是否支持推送任务执行更新信息，是否支持历史状态传输">
                            <span style={{ borderBottom: '1px dashed #000', paddingBottom: '1px' }}>支持能力声明</span>
                          </Tooltip>
                        }
                        rules={[{ required: true }]}
                      >
                        <Checkbox.Group style={{ width: '100%' }}>
                          <div className={styles.changeItemGroup}>
                            {abilityOptions.map((item, _) => {
                              return (
                                <Checkbox key={item.value} value={item.value}>
                                  {item.label}
                                </Checkbox>
                              )
                            })}
                          </div>
                        </Checkbox.Group>
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row gutter={24} className={styles.formCol1}>
                    <Col span={24}>
                      <Form.Item
                        name="securitySchemes"
                        labelCol={labelCol1}
                        label={<Tooltip title="安全设置”指可用于请求授权的安全方案声明。type是方案名称。遵循 OpenAPI 3.0 安全方案对象。">
                          <span style={{ borderBottom: '1px dashed #000', paddingBottom: '1px' }}>安全方案协议规范</span>
                        </Tooltip>}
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
                                <Row gutter={24} className={styles.formCol1}>
                                  <Col span={24}>
                                    <Form.Item
                                      name="inputSchema"
                                      labelCol={labelCol1}
                                      label="输入Schema(JSON)"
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
                                      <JsonEditor className={styles.inputOutputItemTextArea} />
                                    </Form.Item>
                                  </Col>
                                </Row>
                                <Row gutter={24} className={styles.formCol1}>
                                  <Col span={24}>
                                    <Form.Item
                                      name="customConfig"
                                      labelCol={labelCol1}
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
                                      <JsonEditor className={styles.inputOutputItemTextArea} />
                                    </Form.Item>
                                  </Col>
                                </Row>
                              </>
                            )
                          }
                        }}
                      </Form.Item>
                    </Col>
                  </Row>
                </div>
                <Divider />

                <SecondLevelTitle text="智能体详情"
                  style={{ height: 'auto' }}
                  desc="请使用Markdown语法输入该智能体的服务介绍，可以包含使用方法、核心功能、产品特性等信息"
                  id="provider-info-2" />
                <div className={styles.formItemsPart}>
                  <Form.Item name="detailDes" label="">
                    <MarkdownAndView />
                  </Form.Item>
                </div>
              </div>
            </Form>
          </div>
          <AnchorNav wrapperId="content-wrapper" sections={navSections} />
        </div>
      </div>
      <div className={styles.registerFooter}>
        <Button type="primary" style={{ background: '#303030' }} onClick={() => form.submit()}>
          提交
        </Button>
        <Button
          // style={{ backgroundColor: '#fff' }}
          onClick={handleGoBack}>
          取消
        </Button>
      </div>
    </div>
  )
}

export default AgentRegister
