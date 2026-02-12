import React, { useState, useEffect, useRef } from 'react'
import { Modal, Form, Input, Button, Tag, Space, message, Upload, Select, Divider } from 'antd'
import {
  PlusOutlined,
  UploadOutlined,
  DeleteOutlined,
  LoadingOutlined,
  CheckOutlined,
} from '@ant-design/icons'
import { MarkdownEditor, Markdown } from '@jd/mcp-ui-components'
import JsonEditor from '@/components/JsonEditor'
import { workflowTemplateSave, workflowTemplateUpdate } from '@/api/workflowTemplate'
import { getImgUploadInfo } from '@/api/home'
import styles from './WorkflowTemplateModal.less'

const { TextArea } = Input
const { Option } = Select

const WorkflowTemplateModal = ({ visible, onCancel, onOk, editData, availableTags = [] }) => {
  const [form] = Form.useForm()
  // UI状态
  const [descriptionMode, setDescriptionMode] = useState('edit')
  const [runPreparationMode, setRunPreparationMode] = useState('edit')
  // const [uploading, setUploading] = useState(false)
  const [uploading, setUploading] = useState({
    cover: false,     // 工作流封面上传状态
    details: false    // 工作流详情页展示图上传状态
  })
  // 标签相关状态
  const [customTagInput, setCustomTagInput] = useState('')
  const [allTags, setAllTags] = useState([])
  const inputRef = useRef(null)


  // 初始化表单数据
  useEffect(() => {
    if (visible) {
      if (editData) {
        let tags = editData.tags || []
        if (typeof tags === 'string') {
          tags = tags.split(/[,，]/).filter((t) => t.trim())
        }
        // 更新标签列表，包含已选标签
        const mergedTags = [...new Set([...availableTags, ...tags])]
        setAllTags(mergedTags)
        // 解析 detailInfo JSON 字符串
        let detailInfo = ''
        let runPreparation = ''
        let nodeDetails = ''
        let detailsPicUrl = ''

        // 如果 detailInfo 是 JSON 字符串，尝试解析
        if (typeof detailInfo === 'string' && editData.detailInfo.trim().startsWith('{')) {
          try {
            const parsed = JSON.parse(editData.detailInfo)
            detailInfo = parsed.detailInfo || ''
            runPreparation = parsed.runPreparation || ''
            nodeDetails = parsed.nodeDetails || ''
            detailsPicUrl = parsed.detailsPicUrl || ''
          } catch (e) {
            // 解析失败，使用原始值
            console.warn('解析 detailInfo JSON 失败:', e)
          }
        }

        form.setFieldsValue({
          name: editData.name,
          shortDes: editData.shortDes,
          tags: Array.isArray(tags) ? tags : [],
          orderNum: editData.orderNum,
          metaData: editData.metaData,
          detailInfo: detailInfo,
          picUrl: editData.picUrl,
          // detailsPicUrl:editData.detailsPicUrl,
          detailsPicUrl:detailsPicUrl,
          // picUrl: 'https://ai-agent-plat.s3.cn-north-1.jdcloud-oss.com/wftemplateicontest/202512/7f84d5159d974b9091f1230ec9f33829.png',
          // detailsPicUrl:'https://ai-agent-plat.s3.cn-north-1.jdcloud-oss.com/wftemplateicontest/202512/7f84d5159d974b9091f1230ec9f33829.png',
          runPreparation: runPreparation,
          nodeDetails: nodeDetails,
        })
        setDescriptionMode('edit')
        setRunPreparationMode('edit')
      } else {
        setAllTags(availableTags)
        // 新建模式，清空表单
        form.resetFields()
        setDescriptionMode('edit')
        setRunPreparationMode('edit')
      }
    }
  }, [visible, editData, form])

  // 上传到云存储
  const uploadToJdCloud = (url, file) => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()
      xhr.open('PUT', url, true)
      xhr.onload = function () {
        if (xhr.status !== 200) {
          message.error('上传文件失败')
          reject(new Error('上传失败'))
        } else {
          resolve(true)
        }
      }
      xhr.onerror = function () {
        message.error('上传文件失败')
        reject(new Error('上传失败'))
      }
      xhr.send(file)
    })
  }


  // 公共上传逻辑
  const commonUpload = async ({ file, onSuccess, onError, fieldKey, uploadType }) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
    if (!isJpgOrPng) {
      message.error('只能上传 JPG/PNG 文件')
      onError(new Error('只能上传 JPG/PNG 文件'))
      return
    }
    const isLt2M = file.size / 1024 / 1024 < 20
    if (!isLt2M) {
      message.error('图片必须小于 20MB')
      onError(new Error('图片必须小于 20MB'))
      return
    }

    // 设置对应上传状态
    setUploading(prev => ({
      ...prev,
      [uploadType]: true
    }))

    try {
      // 获取上传信息
      const uploadInfo = await getImgUploadInfo({
        fileName: file.name,
        type: 'workflowTemplate',
      })

      if (!uploadInfo || !uploadInfo.url) {
        message.error('获取上传地址失败')
        onError(new Error('获取上传地址失败'))
        setUploading(prev => ({
          ...prev,
          [uploadType]: false
        }))
        return
      }

      const { url, fileUrl } = uploadInfo

      // 上传到云存储
      await uploadToJdCloud(url, file)

      // 设置图片地址
      form.setFieldsValue({ [fieldKey]: fileUrl })
      
      // 完成上传，关闭对应状态
      setUploading(prev => ({
        ...prev,
        [uploadType]: false
      }))
      
      onSuccess(fileUrl)
      message.success('图片上传成功')
    } catch (error) {
      console.error('上传失败:', error)
      message.error('图片上传失败，请稍后重试')
      onError(error)
      setUploading(prev => ({
        ...prev,
        [uploadType]: false
      }))
    }
  }

  // 自定义上传
  const customUpload = async ({ file, onSuccess, onError }) => {
    // const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
    // if (!isJpgOrPng) {
    //   message.error('只能上传 JPG/PNG 文件')
    //   onError(new Error('只能上传 JPG/PNG 文件'))
    //   return
    // }
    // const isLt2M = file.size / 1024 / 1024 < 20
    // if (!isLt2M) {
    //   message.error('图片必须小于 20MB')
    //   onError(new Error('图片必须小于 20MB'))
    //   return
    // }

    // setUploading(true)
    // try {
    //   // 获取上传信息
    //   const uploadInfo = await getImgUploadInfo({
    //     fileName: file.name,
    //     type: 'workflowTemplate', // 可以根据需要调整类型
    //   })

    //   if (!uploadInfo || !uploadInfo.url) {
    //     message.error('获取上传地址失败')
    //     onError(new Error('获取上传地址失败'))
    //     setUploading(false)
    //     return
    //   }

    //   const { url, fileUrl } = uploadInfo

    //   // 上传到云存储
    //   await uploadToJdCloud(url, file)

    //   // 设置图片地址
    //   form.setFieldsValue({ picUrl: fileUrl })
    //   setUploading(false)
    //   onSuccess(fileUrl)
    //   message.success('图片上传成功')
    // } catch (error) {
    //   console.error('上传失败:', error)
    //   message.error('图片上传失败，请稍后重试')
    //   onError(error)
    //   setUploading(false)
    // }
    await commonUpload({ 
      file, 
      onSuccess, 
      onError, 
      fieldKey: 'picUrl',
      uploadType: 'cover'  // 对应uploading.cover状态
    })
    // await commonUpload({ file, onSuccess, onError, fieldKey: 'picUrl' })
  }
  const customDetailsUpload = async ({ file, onSuccess, onError }) => {
    await commonUpload({ 
      file, 
      onSuccess, 
      onError, 
      fieldKey: 'detailsPicUrl',
      uploadType: 'details'  // 对应uploading.details状态
    })
  }
  

  // 处理上传状态变化
  const handleUploadChange = (info, uploadType) => {
    // if (info.file.status === 'uploading') {
    //   setUploading(true)
    // } else if (info.file.status === 'done') {
    //   setUploading(false)
    // } else if (info.file.status === 'error') {
    //   setUploading(false)
    // }
    if (info.file.status === 'uploading') {
      setUploading(prev => ({
        ...prev,
        [uploadType]: true
      }))
    } else if (info.file.status === 'done') {
      setUploading(prev => ({
        ...prev,
        [uploadType]: false
      }))
    } else if (info.file.status === 'error') {
      setUploading(prev => ({
        ...prev,
        [uploadType]: false
      }))
    }
  }

  // 处理添加自定义标签
  const handleAddCustomTag = () => {
    const trimmedInput = customTagInput.trim()
    if (!trimmedInput) {
      message.warning('请输入标签名称')
      return
    }
    if (allTags.includes(trimmedInput)) {
      message.warning('该标签已存在')
      setCustomTagInput('')
      return
    }
    // 添加到标签列表
    const newTags = [...allTags, trimmedInput]
    setAllTags(newTags)
    // 添加到已选标签
    const currentTags = form.getFieldValue('tags') || []
    const updatedTags = [...currentTags, trimmedInput]
    form.setFieldsValue({ tags: updatedTags })
    form.validateFields(['tags'])
    setCustomTagInput('')
  }

  // 处理标签选择变化
  const handleTagsChange = (value) => {
    form.setFieldsValue({ tags: value })
    form.validateFields(['tags'])
  }

  // 自定义下拉渲染
  const popupRender = (menu) => (
    <>
      {menu}
      <Divider style={{ margin: '8px 0' }} />
      <Space style={{ padding: '0 8px 4px' }}>
        <Input
          placeholder="请输入标签"
          ref={inputRef}
          value={customTagInput}
          onChange={(e) => setCustomTagInput(e.target.value)}
          onKeyDown={(e) => e.stopPropagation()}
          onPressEnter={handleAddCustomTag}
        />
        <Button
          type="text"
          icon={<PlusOutlined />}
          onClick={handleAddCustomTag}
        >
          添加标签
        </Button>
      </Space>
    </>
  )

  // 处理 JSON 内容变化
  const handleJsonChange = (value) => {
    form.setFieldsValue({ metaData: value })
    form.validateFields(['metaData'])
  }

  // 处理创建工作流
  const createWorkflow = async () => {
    try {
      // 验证所有必填字段
      await form.validateFields([
        'name',
        'shortDes',
        'tags',
        'orderNum',
        'metaData',
        'detailInfo',
        'runPreparation',
        'nodeDetails',
        'picUrl',
        'detailsPicUrl'
      ])

      // 获取表单值
      const formValues = form.getFieldsValue()

      // 将工作流节点详情、运行准备、功能描述合并成 JSON 字符串
      const detailInfoJson = JSON.stringify({
        detailInfo: formValues.detailInfo || '', // 模版功能描述
        runPreparation: formValues.runPreparation || '', // 运行准备
        nodeDetails: formValues.nodeDetails || '', // 节点详情
        detailsPicUrl:formValues.detailsPicUrl || '',
      })

      // 字段映射：表单字段 -> 接口字段
      const saveData = {
        name: formValues.name, // 模版名称
        tags: Array.isArray(formValues.tags) ? formValues.tags.join(',') : formValues.tags || '', // 模版标签,逗号隔开
        picUrl: formValues.picUrl || '', // 图片地址
        // detailsPicUrl:formValues.detailsPicUrl || 'https://ai-agent-plat.s3.cn-north-1.jdcloud-oss.com/wftemplateicontest/202512/b7819f8aaf554bcb800c93d3d4e87626.jpg', // 工作流详情页展示图片地址
        shortDes: formValues.shortDes || '', // 模版简介
        detailInfo: detailInfoJson, // 合并后的 JSON 字符串
        metaData: formValues.metaData || '', // 模版元数据
        orderNum: formValues.orderNum || editData?.orderNum || 0, // 排序字段
      }

      let res
      if (editData?.id) {
        // 编辑模式：调用更新接口，必须传递 id
        saveData.id = editData.id
        res = await workflowTemplateUpdate(saveData)
        if (res) {
          message.success('编辑成功')
        }
      } else {
        // 新建模式：调用保存接口
        res = await workflowTemplateSave(saveData)
        if (res) {
          message.success('创建成功')
        }
      }
      onOk?.()
    } catch (error) {
      if (error.errorFields) {
        // 表单验证错误
        return
      }
    }
  }

  // 处理取消
  const handleCancel = () => {
    form.resetFields()
    setDescriptionMode('edit')
    setRunPreparationMode('edit')
    onCancel?.()
  }

  return (
    <Modal
      title={editData ? '编辑工作流模版' : '新建工作流模版'}
      open={visible}
      onCancel={handleCancel}
      footer={null}
      width={1000}
      className={styles.modal}
    >
      <Form form={form} layout="vertical" className={styles.form}>
        {/* 工作流名称 */}
        <Form.Item
          label="工作流名称"
          name="name"
          rules={[{ required: true, message: '请输入工作流名称' }]}
        >
          <Input placeholder="请输入工作流名称，如：客户服务处理流程" maxLength={50} />
        </Form.Item>

        {/* 工作流简介 */}
        <Form.Item
          label="工作流简介"
          name="shortDes"
          rules={[{ required: true, message: '请输入工作流简介' }]}
        >
          <Input placeholder="请简要描述工作流的用途和主要功能..." maxLength={100} />
        </Form.Item>

        {/* 工作流标签 */}
        <Form.Item
          label="工作流标签"
          name="tags"
          rules={[
            {
              validator: (_, value) => {
                const tags = value || []
                if (tags.length === 0) {
                  return Promise.reject(new Error('请至少选择一个标签'))
                }
                return Promise.resolve()
              },
            },
          ]}
        >
          <Select
            mode="multiple"
            placeholder="请选择标签"
            value={form.getFieldValue('tags') || []}
            onChange={handleTagsChange}
            popupRender={popupRender}
            style={{ width: '100%' }}
          >
            {allTags.map((tag) => (
              <Option key={tag} value={tag}>
                {tag}
              </Option>
            ))}
          </Select>
        </Form.Item>

        {/* 工作流排序 */}
        <Form.Item
          label="工作流排序"
          name="orderNum"
          rules={[{ required: true, message: '请输入工作流排序' }]}
        >
          <Input type="number" placeholder="请输入1-9999之间的数字" min={1} max={9999} />
        </Form.Item>

        {/* 工作流-功能描述 */}
        <Form.Item
          label={
            <div className={styles.descriptionLabel}>
              <span>工作流-功能描述</span>
              <Space>
                <Button
                  type={descriptionMode === 'edit' ? 'primary' : 'default'}
                  size="small"
                  onClick={() => setDescriptionMode('edit')}
                >
                  编辑
                </Button>
                <Button
                  type={descriptionMode === 'preview' ? 'primary' : 'default'}
                  size="small"
                  onClick={() => setDescriptionMode('preview')}
                >
                  预览
                </Button>
              </Space>
            </div>
          }
          name="detailInfo"
          rules={[{ required: true, message: '请输入工作流功能描述' }]}
        >
          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) =>
              prevValues.detailInfo !== currentValues.detailInfo
            }
          >
            {({ getFieldValue }) => {
              const detailInfo = getFieldValue('detailInfo') || ''
              return (
                <div className={styles.descriptionContainer}>
                  <div className={styles.descriptionContent}>
                    {descriptionMode === 'edit' ? (
                      <Form.Item name="detailInfo" noStyle>
                        <MarkdownEditor
                          value={detailInfo}
                          onChange={(value) => {
                            const limitedValue = value.length > 500 ? value.slice(0, 500) : value
                            form.setFieldsValue({ detailInfo: limitedValue })
                            form.validateFields(['detailInfo'])
                          }}
                          height="400px"
                          placeholder="请详细描述工作流的功能特点、处理步骤、使用场景等，支持Markdown格式..."
                          maxLength={500}
                        />
                      </Form.Item>
                    ) : (
                      <div className={styles.previewContent}>
                        <Markdown content={detailInfo} needFormat={false} />
                      </div>
                    )}
                  </div>
                </div>
              )
            }}
          </Form.Item>
        </Form.Item>

        {/* 工作流 JSON 内容 */}
        <Form.Item
          label="工作流 JSON 内容"
          name="metaData"
          rules={[
            { required: true, message: '请输入工作流 JSON 内容' },
            {
              validator: (_, value) => {
                const currentValue = (value || '').trim()
                if (!currentValue) {
                  return Promise.resolve()
                }
                try {
                  JSON.parse(currentValue)
                  return Promise.resolve()
                } catch (e) {
                  return Promise.reject(new Error('JSON 格式错误，请检查格式'))
                }
              },
            },
          ]}
        >
          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) =>
              prevValues.metaData !== currentValues.metaData
            }
          >
            {({ getFieldValue, getFieldError }) => {
              const metaData = getFieldValue('metaData') || ''
              const errors = getFieldError('metaData')
              const hasError = errors && errors.length > 0
              return (
                <div className={`${styles.jsonContainer} ${hasError ? styles.error : ''}`}>
                  <JsonEditor
                    value={metaData}
                    onChange={handleJsonChange}
                    status={hasError ? 'error' : ''}
                    style={{ height: '200px' }}
                    placeholder="请输入工作流的JSON配置内容..."
                  />
                </div>
              )
            }}
          </Form.Item>
        </Form.Item>

        {/* 工作流-运行准备 */}
        <Form.Item
          label={
            <div className={styles.descriptionLabel}>
              <span>工作流-运行准备</span>
              <Space>
                <Button
                  type={runPreparationMode === 'edit' ? 'primary' : 'default'}
                  size="small"
                  onClick={() => setRunPreparationMode('edit')}
                >
                  编辑
                </Button>
                <Button
                  type={runPreparationMode === 'preview' ? 'primary' : 'default'}
                  size="small"
                  onClick={() => setRunPreparationMode('preview')}
                >
                  预览
                </Button>
              </Space>
            </div>
          }
          name="runPreparation"
          rules={[{ required: true, message: '请输入工作流运行准备' }]}
        >
          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) =>
              prevValues.runPreparation !== currentValues.runPreparation
            }
          >
            {({ getFieldValue }) => {
              const runPreparation = getFieldValue('runPreparation') || ''
              return (
                <div className={styles.descriptionContainer}>
                  <div className={styles.descriptionContent}>
                    {runPreparationMode === 'edit' ? (
                      <Form.Item name="runPreparation" noStyle>
                        <MarkdownEditor
                          value={runPreparation}
                          onChange={(value) => {
                            const limitedValue = value.length > 5000 ? value.slice(0, 5000) : value
                            form.setFieldsValue({ runPreparation: limitedValue })
                            form.validateFields(['runPreparation'])
                          }}
                          height="400px"
                          placeholder="请输入工作流的运行准备（5000字以内），支持 Markdown 格式..."
                          maxLength={5000}
                        />
                      </Form.Item>
                    ) : (
                      <div className={styles.previewContent}>
                        <Markdown content={runPreparation} needFormat={false} />
                      </div>
                    )}
                  </div>
                </div>
              )
            }}
          </Form.Item>
        </Form.Item>

        {/* 工作流画布图片 */}
        <Form.Item
          label="工作流封面"
          name="picUrl"
          rules={[{ required: true, message: '请上传工作流封面' }]}
        >
          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) => prevValues.picUrl !== currentValues.picUrl}
          >
            {({ getFieldValue }) => {
              const picUrl = getFieldValue('picUrl') || ''
              return (
                <div className={styles.imageUploadContainer}>
                  {picUrl ? (
                    <div className={styles.imagePreview}>
                      <img src={picUrl} alt="工作流图片" />
                      <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        className={styles.deleteImageBtn}
                        onClick={() => {
                          form.setFieldsValue({ picUrl: '' })
                          form.validateFields(['picUrl'])
                        }}
                      >
                        删除
                      </Button>
                    </div>
                  ) : (
                    <Upload
                      name="workflowImage"
                      listType="picture-card"
                      className={styles.imageUpload}
                      customRequest={customUpload}
                      showUploadList={false}
                      onChange={(info) => handleUploadChange(info, 'cover')}
                      accept="image/jpeg,image/png"
                      disabled={uploading.cover}
                    >
                      <div className={styles.uploadButton}>
                        {uploading.cover ? <LoadingOutlined /> : <UploadOutlined />}
                        <div style={{ marginTop: 8 }}>{uploading.cover ? '上传中...' : '上传图片'}</div>
                      </div>
                    </Upload>
                  )}
                </div>
              )
            }}
          </Form.Item>
        </Form.Item>
        {/* 工作流详情页展示图 */}
        <Form.Item
          label="工作流详情页展示图"
          name="detailsPicUrl"
          rules={[{ required: true, message: '请上传工作流详情页展示图' }]}
        >
          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) => prevValues.detailsPicUrl !== currentValues.detailsPicUrl}
          >
            {({ getFieldValue }) => {
              const detailsPicUrl = getFieldValue('detailsPicUrl') || ''
              return (
                <div className={styles.imageUploadContainer}>
                  {detailsPicUrl ? (
                    <div className={styles.imagePreview}>
                      <img src={detailsPicUrl} alt="工作流图片" />
                      <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        className={styles.deleteImageBtn}
                        onClick={() => {
                          form.setFieldsValue({ detailsPicUrl: '' })
                          form.validateFields(['detailsPicUrl'])
                        }}
                      >
                        删除
                      </Button>
                    </div>
                  ) : (
                    <Upload
                      name="workflowImage"
                      listType="picture-card"
                      className={styles.imageUpload}
                      customRequest={customDetailsUpload}
                      showUploadList={false}
                      onChange={(info) => handleUploadChange(info, 'details')}
                      accept="image/jpeg,image/png"
                      disabled={uploading.details}
                    >
                      <div className={styles.uploadButton}>
                        {uploading.details ? <LoadingOutlined /> : <UploadOutlined />}
                        <div style={{ marginTop: 8 }}>{uploading.details ? '上传中...' : '上传图片'}</div>
                      </div>
                    </Upload>
                  )}
                </div>
              )
            }}
          </Form.Item>
        </Form.Item>

        {/* 工作流节点详情 */}
        <Form.Item
          label="工作流节点详情"
          name="nodeDetails"
          rules={[{ required: true, message: '请输入工作流节点详情' }]}
        >
          <TextArea rows={6} placeholder="请输入工作流节点详情（纯文本）..." maxLength={500} />
        </Form.Item>
      </Form>

      {/* 底部按钮 */}
      <div className={styles.footer}>
        <Space>
          <Button onClick={handleCancel}>取消</Button>
          <Button type="primary" onClick={createWorkflow}>
            {editData ? '编辑工作流' : '创建工作流'}
          </Button>
        </Space>
      </div>
    </Modal>
  )
}

export default WorkflowTemplateModal
