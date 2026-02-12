import React, { useState } from 'react'
import { Drawer, Form, Input, Button, Select, Radio, Space, Tag, Upload, message } from 'antd'
import {
  CloseOutlined,
  PlusOutlined,
  UserOutlined,
  InfoCircleOutlined,
  CodeOutlined,
} from '@ant-design/icons'
import styles from './index.less'
import classNames from 'classnames'
import StepDetail from './components/StepDetail'
import CodePreview from './components/CodePreview'

const { Option } = Select
const { TextArea } = Input

const CreateDrawer = ({ visible, onClose }) => {
  const [form] = Form.useForm()
  const [createType, setCreateType] = useState('lowCode')
  const [tags, setTags] = useState(['AI助手', 'AI搜索', 'AI专员', '垂域产品'])
  const [inputVisible, setInputVisible] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [stepDetailVisible, setStepDetailVisible] = useState(false)
  const [codePreviewVisible, setCodePreviewVisible] = useState(false)

  // 打开步骤详情模态框
  const showStepDetail = () => {
    setStepDetailVisible(true)
  }

  // 关闭步骤详情模态框
  const closeStepDetail = () => {
    setStepDetailVisible(false)
  }

  // 打开代码预览模态框
  const showCodePreview = () => {
    setCodePreviewVisible(true)
  }

  // 关闭代码预览模态框
  const closeCodePreview = () => {
    setCodePreviewVisible(false)
  }

  // 处理表单提交
  const handleSubmit = () => {
    form
      .validateFields()
      .then((values) => {
        console.log('表单值:', values)
        message.success('创建成功')
        onClose()
      })
      .catch((errorInfo) => {
        console.log('表单验证失败:', errorInfo)
      })
  }

  // 处理标签删除
  const handleTagClose = (removedTag) => {
    const newTags = tags.filter((tag) => tag !== removedTag)
    setTags(newTags)
  }

  // 显示标签输入框
  const showInput = () => {
    setInputVisible(true)
  }

  // 处理标签输入确认
  const handleInputConfirm = () => {
    if (inputValue && !tags.includes(inputValue)) {
      setTags([...tags, inputValue])
    }
    setInputVisible(false)
    setInputValue('')
  }

  // 处理标签输入变化
  const handleInputChange = (e) => {
    setInputValue(e.target.value)
  }

  return (
    <Drawer
      title="新增应用"
      placement="right"
      width={800}
      onClose={onClose}
      open={visible}
      closable={false}
      className={styles.createDrawer}
      extra={
        <Button
          type="text"
          icon={<CloseOutlined />}
          onClick={onClose}
          className={styles.closeButton}
        />
      }
      footer={
        <div className={styles.drawerFooter}>
          <Button type="primary" onClick={handleSubmit}>
            下一步
          </Button>
        </div>
      }
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          createType: 'lowCode',
          hasStatus: '有状态',
          appType: 'single-agent',
          appTemplate: 'AI搜索类',
          codeType: 'java',
          middleware: ['可视化调试', '监控系统', 'MCP client', 'A2A client'],
          space: '团队空间',
        }}
      >
        {/* 创建方式选择 */}
        <div className={styles.createTypeContainer}>
          <div
            className={classNames(styles.createTypeCard, {
              [styles.active]: createType === 'lowCode',
            })}
            onClick={() => {
              setCreateType('lowCode')
              form.setFieldsValue({ createType: 'lowCode' })
            }}
          >
            <div className={styles.createTypeImage}>
              <div className={styles.waitingTag}>敬请期待</div>
            </div>
            <div className={styles.createTypeTitle}>低代码编排</div>
            <div className={styles.createTypeDesc}>通过可视化编排的方式创建智能体</div>
            <Form.Item name="createType" hidden>
              <Input />
            </Form.Item>
          </div>

          <div
            className={classNames(styles.createTypeCard, {
              [styles.active]: createType === 'hardCode',
            })}
            onClick={() => {
              setCreateType('hardCode')
              form.setFieldsValue({ createType: 'hardCode' })
            }}
          >
            <div className={styles.createTypeImage}></div>
            <div className={styles.createTypeTitle}>
              硬编码
              <InfoCircleOutlined
                className={styles.infoIcon}
                onClick={(e) => {
                  e.stopPropagation()
                  showStepDetail()
                }}
              />
            </div>
            <div className={styles.createTypeDesc}>通过代码框架及SDK工具包创建智能体</div>
          </div>
        </div>

        {/* 基本信息 */}
        <Form.Item
          label="应用英文名"
          name="appEnName"
          rules={[{ required: true, message: '请输入应用英文名' }]}
          className={styles.formItem}
        >
          <Input placeholder="agent001" />
        </Form.Item>

        <Form.Item
          label="应用中文名"
          name="appCnName"
          rules={[{ required: true, message: '请输入应用中文名' }]}
          className={styles.formItem}
        >
          <Input placeholder="agent001" />
        </Form.Item>

        <div className={styles.formRow}>
          <Form.Item
            label="是否有状态"
            name="hasStatus"
            rules={[{ required: true, message: '请选择是否有状态' }]}
            className={styles.formItemHalf}
          >
            <Select>
              <Option value="有状态">有状态</Option>
              <Option value="无状态">无状态</Option>
            </Select>
          </Form.Item>

          <div className={styles.repoContainer}>
            <Form.Item
              label="代码仓库空间"
              name="repoSpace"
              rules={[{ required: true, message: '请输入代码仓库空间' }]}
              className={styles.formItemRepo}
            >
              <Input addonBefore="git@coding.jd.com/" addonAfter="/agent001.git" />
            </Form.Item>
          </div>
        </div>

        {/* 智能体应用类型 */}
        <div className={styles.sectionTitle}>智能体应用类型</div>
        <Form.Item name="appType" className={styles.radioCardGroup}>
          <Radio.Group>
            <Radio.Button value="workflow" className={styles.radioCard}>
              <div className={styles.radioCardIcon} style={{ backgroundColor: '#0ea5e9' }}></div>
              <span>workflow</span>
            </Radio.Button>
            <Radio.Button value="single-agent" className={styles.radioCard}>
              <div className={styles.radioCardIcon} style={{ backgroundColor: '#8b5cf6' }}></div>
              <span>single-agent</span>
            </Radio.Button>
            <Radio.Button value="multi-agent" className={styles.radioCard}>
              <div className={styles.radioCardIcon} style={{ backgroundColor: '#f59e0b' }}></div>
              <span>multi-agent</span>
            </Radio.Button>
          </Radio.Group>
        </Form.Item>

        {/* 应用模版 */}
        <div className={styles.sectionTitle}>应用模版</div>
        <Form.Item name="appTemplate" className={styles.radioCardGroup}>
          <Radio.Group>
            <Radio.Button value="智能助手类" className={styles.radioCard}>
              <div className={styles.radioCardIcon} style={{ backgroundColor: '#0ea5e9' }}></div>
              <span>智能助手类</span>
            </Radio.Button>
            <Radio.Button value="AI搜索类" className={styles.radioCard}>
              <div className={styles.radioCardIcon} style={{ backgroundColor: '#8b5cf6' }}></div>
              <span>AI搜索类</span>
            </Radio.Button>
            <Radio.Button value="Mannus类" className={styles.radioCard}>
              <div className={styles.radioCardIcon} style={{ backgroundColor: '#f59e0b' }}></div>
              <span>Mannus类</span>
            </Radio.Button>
          </Radio.Group>
        </Form.Item>

        {/* 代码类型 */}
        <div className={styles.sectionTitle}>代码类型</div>
        <Form.Item name="codeType" className={styles.radioCardGroup}>
          <Radio.Group>
            <Radio.Button value="java" className={styles.radioCard}>
              <div className={styles.radioCardIcon} style={{ backgroundColor: '#e5e5e5' }}></div>
              <span>java</span>
            </Radio.Button>
            <Radio.Button value="python" className={styles.radioCard}>
              <div className={styles.radioCardIcon} style={{ backgroundColor: '#e5e5e5' }}></div>
              <span>python</span>
            </Radio.Button>
          </Radio.Group>
        </Form.Item>

        {/* 中间件 */}
        <div className={styles.sectionTitle}>中间件</div>
        <Form.Item name="middleware" className={styles.checkboxCardGroup}>
          <Radio.Group>
            <Space direction="vertical" className={styles.middlewareSpace}>
              <div className={styles.middlewareRow}>
                <Radio.Button value="可视化调试" className={styles.checkboxCard}>
                  <div className={styles.checkboxCardContent}>可视化调试</div>
                </Radio.Button>
                <Radio.Button value="监控系统" className={styles.checkboxCard}>
                  <div className={styles.checkboxCardContent}>监控系统</div>
                </Radio.Button>
              </div>
              <div className={styles.middlewareRow}>
                <Radio.Button value="A2A client" className={styles.checkboxCard}>
                  <div className={styles.checkboxCardContent}>A2A client</div>
                </Radio.Button>
                <Radio.Button value="MCP client" className={styles.checkboxCard}>
                  <div className={styles.checkboxCardContent}>MCP client</div>
                </Radio.Button>
              </div>
              <div className={styles.middlewareRow}>
                <Radio.Button value="Prompt调优" className={styles.checkboxCard}>
                  <div className={styles.checkboxCardContent}>Prompt调优</div>
                </Radio.Button>
                <Radio.Button value="A2A client2" className={styles.checkboxCard}>
                  <div className={styles.checkboxCardContent}>A2A client</div>
                </Radio.Button>
              </div>
            </Space>
          </Radio.Group>
        </Form.Item>

        {/* 智能体信息 */}
        <div className={styles.sectionTitle}>智能体信息</div>
        <Form.Item
          label="归属空间"
          name="space"
          rules={[{ required: true, message: '请选择归属空间' }]}
          className={styles.formItem}
        >
          <Select>
            <Option value="团队空间">团队空间</Option>
            <Option value="个人空间">个人空间</Option>
          </Select>
        </Form.Item>

        <Form.Item label="icon" name="icon" className={styles.formItem}>
          <Upload
            listType="picture-card"
            showUploadList={false}
            beforeUpload={() => false}
            className={styles.iconUpload}
          >
            <div className={styles.uploadButton}>
              <UserOutlined className={styles.uploadIcon} />
            </div>
          </Upload>
        </Form.Item>

        <Form.Item
          label="标签（分类）"
          name="tags"
          rules={[{ required: true, message: '请添加标签' }]}
          className={styles.formItem}
        >
          <div className={styles.tagsContainer}>
            {tags.map((tag, index) => (
              <Tag key={tag} closable onClose={() => handleTagClose(tag)} className={styles.tag}>
                {tag}
              </Tag>
            ))}
            {inputVisible ? (
              <Input
                type="text"
                size="small"
                value={inputValue}
                onChange={handleInputChange}
                onBlur={handleInputConfirm}
                onPressEnter={handleInputConfirm}
                className={styles.tagInput}
                autoFocus
              />
            ) : (
              <Tag className={styles.addTagButton} onClick={showInput}>
                <PlusOutlined /> 添加标签
              </Tag>
            )}
          </div>
        </Form.Item>

        <Form.Item label="描述" name="description" className={styles.formItem}>
          <TextArea
            rows={4}
            placeholder="一个易于理解的描述，帮助用户和其他代理了解其用途"
            className={styles.textarea}
          />
        </Form.Item>
      </Form>

      {/* 步骤详情模态框 */}
      <StepDetail
        visible={stepDetailVisible}
        onClose={closeStepDetail}
        onCodePreview={showCodePreview}
      />

      {/* 代码预览模态框 */}
      <CodePreview visible={codePreviewVisible} onClose={closeCodePreview} />
    </Drawer>
  )
}

export default CreateDrawer
