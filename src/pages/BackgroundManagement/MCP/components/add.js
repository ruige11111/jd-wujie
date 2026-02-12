import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react'
import {
  Drawer,
  Form,
  Input,
  Button,
  message,
  Modal,
} from '@jd/jdesign-react'
import UploadIcon from '@/components/UploadIcon/index.js'

import { devModelsAdd, devModelsModify } from '@/api/componentPreparation.js'
import { getImgUploadInfo } from '@/api/home.js'
import { useAtom } from 'jotai'
import { categoryListAtom } from '@/store/modelSquare'

const { TextArea } = Input

const NewAbilityForm = forwardRef(({ info, fetchList }, ref) => {
  const [form] = Form.useForm()
  // const category = Form.useWatch('category', form);
  // const [categoryList] = useAtom(categoryListAtom)
  const [visible, setVisible] = useState(false)

  const initialValues = {
    // category: 'basicGeneral',
    // usages: 'jdGroup',
    // trialEnabled: false,
    name: '',
    tags: '',
    url: '',
    description: '',
    logoUrl: '',
  }

  useEffect(() => {
    // if (form && info && info?.id && visible) {
    //   const { usages, illustrationUrl, category, ...rest } = info
    //   const urlList = illustrationUrl?.split(',')
    //   const fieldsValue = {
    //     ...rest,
    //     category,
    //     usages: category === 'basicGeneral' ? usages : usages.split(','),
    //     illustrationUrl: urlList ? urlList[0] : '',
    //     illustrationUrl2: urlList ? urlList[1] : '',
    //   }
    //   form.setFieldsValue({
    //     ...fieldsValue,
    //   })
    // } else {
    //   const values = form.getFieldsValue()
    //   if (values.category === 'businessModel') {
    //     form.setFieldsValue({ usages: [] })
    //   }
    //   form.setFieldsValue({
    //     ...initialValues,
    //   })
    // }
    if (form && info && info?.id && visible) {
      form.setFieldsValue({
        ...info,
      })
    } else {
      form.setFieldsValue({
        ...initialValues,
      })
    }
  }, [info, form, visible])

  useImperativeHandle(ref, () => ({
    handleChangeOpen,
  }))

  const handleChangeOpen = (data) => {
    setVisible(data)
  }

  const onClose = useCallback(() => {
    handleChangeOpen(false)
    form.resetFields()
  }, [])

  const createPortalAbilitySave = useCallback(
    async (values) => {
      try {
        if (info && info.id) {
          const res = await devModelsModify({
            id: info.id,
            ...values,
          })
          if (res) {
            message.success('编辑成功')
          }
          return res
        } else {
          const res = await devModelsAdd(values)
          if (res) {
            message.success('新建成功')
          }
          return res
        }
      } catch (error) {
        console.error(error)
         message.error(info && info.id ? '编辑失败' : '新建失败')
      }
    },
    [info],
  )

  const onFinish = useCallback(async () => {
    try {
      const values = await form.validateFields()
      // const urlList = [values.illustrationUrl, values.illustrationUrl2].filter((item) => item)
      // values.logoUrl = 'https://ai-agent-plat.s3.cn-north-1.jdcloud-oss.com/wftemplateicontest/202512/7f84d5159d974b9091f1230ec9f33829.png'
      // 设置默认logoUrl
      values.logoUrl = values.logoUrl || 'https://ai-agent-plat.s3.cn-north-1.jdcloud-oss.com/wftemplateicontest/202512/7f84d5159d974b9091f1230ec9f33829.png'
      const next = {
        ...info,
        ...values,
        // usages: values.category === 'basicGeneral' ? values.usages : values.usages.join(','),
        // illustrationUrl: urlList.join(','), logoUrl
      }
      // delete next.illustrationUrl2
      const res = await createPortalAbilitySave(next)
      if (res) {
        await fetchList()
        onClose()
      }
    } catch (error) {
      // 如果校验失败，错误信息会被捕获
      console.log('校验失败:', error)
      Modal.warning({
        content: error.errorFields[0].errors[0],
        title: '提示',
      })
    }
  }, [createPortalAbilitySave, fetchList])

  const handleFormValuesChange = (changedValues, allValues) => {
    if (changedValues.category) {
      form.resetFields(['usages'])
    }
  }

  return (
    <Drawer
      title={info?.id ? '编辑MCP' : '新建MCP'}
      width={720}
      onClose={onClose}
      open={visible}
      footer={
        <>
          <Button type="primary" onClick={onFinish}>
            {info?.id ? '保存' : '确定'}
          </Button>
          <Button ghost onClick={onClose} style={{ marginLeft: 8 }}>
            取消
          </Button>
        </>
      }
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        onValuesChange={handleFormValuesChange}
      >
        <Form.Item
          name="name"
          label="MCP名称"
          rules={[
            { required: true, message: '请输入MCP名称' },
            { max: 30, message: 'MCP名称最多不得超过30个字符' },
          ]}
        >
          <Input showCount placeholder="请输入MCP名称" maxLength={30} />
        </Form.Item>

        <Form.Item
          name="tags"
          label="标签"
          rules={[
            { required: true, message: '请输入标签' },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve()

                // 按逗号分割
                const words = value.split(',')

                // 检查词语数量不超过5个
                if (words.length > 5) {
                  return Promise.reject('最多只能输入5个词语')
                }

                // 检查每个词语不超过10个字符
                for (let word of words) {
                  // 去除首尾空格后检查长度
                  if (word.trim().length > 10) {
                    return Promise.reject('每个标签最多输入10个字符')
                  }

                  // 检查是否包含非法字符（可选）
                  if (word.trim() === '') {
                    return Promise.reject('标签不能为空')
                  }
                }

                return Promise.resolve()
              },
            },
          ]}
        >
          <Input showCount maxLength={54} placeholder="请输入标签" />
        </Form.Item>

        <Form.Item
          name="url"
          label="MCP链接"
          rules={[{ required: true, message: '请输入MCP链接' }]}
        >
          <Input showCount placeholder="请输入MCP链接"  />
        </Form.Item>

        <Form.Item
          name="description"
          label="MCP描述"
          rules={[{ required: true, message: '请输入MCP描述' },
            { max: 100, message: 'MCP描述最多不得超过30个字符' }]}
        >
          <TextArea rows={3} allowClear showCount maxLength={30} placeholder="请输入MCP描述" />
        </Form.Item>

        <Form.Item
          name="logoUrl"
          label="MCP配图" 
        >
          {/* rules={[{ required: true, message: '请上传MCP配图' }]} */}
          <UploadIcon uploadInfo={getImgUploadInfo} type="model" />
        </Form.Item>
      </Form>
    </Drawer>
  )
})

export default React.memo(NewAbilityForm)
