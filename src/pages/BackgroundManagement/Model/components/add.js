import React, {
  useState,
  useEffect,
  useCallback,
  forwardRef,
  useImperativeHandle
} from 'react';
import {
  Drawer,
  Form, Input,
  Select,
  Button,
  message,
  Modal, Cascader, Row, Col
} from '@jd/jdesign-react';
import { CloseOutlined } from '@jd/jdesign-icons-react';
import UploadIcon from '@/components/UploadIcon/index.js'

import {
  devModelsAdd,
  devModelsModify,
} from '@/api/componentPreparation.js';
import { getImgUploadInfo } from '@/api/home.js'
import { optionsList } from '@/config/common';
import { useAtom } from 'jotai';
import { categoryListAtom } from '@/store/modelSquare';

const { TextArea } = Input;

const NewAbilityForm = forwardRef(({ info, fetchList }, ref) => {
  const [form] = Form.useForm();
  // const category = Form.useWatch('category', form);
  const [categoryList] = useAtom(categoryListAtom);
  const [visible, setVisible] = useState(false);


  const initialValues = {
    category: 'basicGeneral',
    usages: 'jdGroup',
    trialEnabled: false,
  }

  useEffect(() => {
    if (form && info && info?.id && visible) {
      const { usages, illustrationUrl, category, ...rest } = info;
      const urlList = illustrationUrl?.split(',');
      const fieldsValue = {
        ...rest,
        category,
        usages: category === 'basicGeneral' ? usages : usages.split(','),
        illustrationUrl: urlList ? urlList[0] : '',
        illustrationUrl2: urlList ? urlList[1] : '',
      }
      form.setFieldsValue({
        ...fieldsValue
      });
    } else {
      const values = form.getFieldsValue();
      if (values.category === 'businessModel') {
        form.setFieldsValue({ usages: [] })
      }
      form.setFieldsValue({
        ...initialValues
      });
    }
  }, [info, form, visible]);

  useImperativeHandle(ref, () => ({
    handleChangeOpen,
  }))

  const handleChangeOpen = (data) => {
    setVisible(data);
  }

  const onClose = useCallback(() => {
    handleChangeOpen(false);
    form.resetFields();
  }, []);

  const createPortalAbilitySave = useCallback(async (values) => {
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
      console.error(error);
    }
  }, [info]);

  const onFinish = useCallback(async () => {
    try {
      const values = await form.validateFields();
      const urlList = [values.illustrationUrl, values.illustrationUrl2].filter(item => item);

      const next = {
        ...info,
        ...values,
        usages: values.category === 'basicGeneral' ? values.usages : values.usages.join(','),
        illustrationUrl: urlList.join(','),
      };
      delete next.illustrationUrl2;
      const res = await createPortalAbilitySave(next);
      if (res) {
        await fetchList();
        onClose();
      }
    } catch (error) {
      // 如果校验失败，错误信息会被捕获
      console.log('校验失败:', error);
      Modal.warning({
        content: error.errorFields[0].errors[0],
        title: '提示'
      });
    }
  }, [createPortalAbilitySave, fetchList]);

  const handleFormValuesChange = (changedValues, allValues) => {
    if (changedValues.category) {
      form.resetFields(['usages'])
    }
  };


  return (
    <Drawer
      title={info?.id ? '编辑模型' : '新建模型'}
      width={720}
      onClose={onClose}
      open={visible}
      footer={<>
        <Button type="primary" onClick={onFinish}>
          {info?.id ? "保存" : "确定"}
        </Button>
        <Button ghost onClick={onClose} style={{ marginLeft: 8 }}>
          取消
        </Button>
      </>}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        onValuesChange={handleFormValuesChange}
      >
        <Form.Item
          name="modelName"
          label="模型名称"
          rules={[{ required: true, message: '请输入模型名称' },
          { max: 30, message: '模型名称最多不得超过30个字符' }
          ]}
        >
          <Input showCount placeholder='请输入模型名称' maxLength={30} />
        </Form.Item>

        <Form.Item
          name="category"
          label="模型分类"
          rules={[{ required: true, message: '请选择模型分类' }]}
        >
          <Select
            allowClear
            options={categoryList}
            placeholder="请选择模型分类" />
        </Form.Item>
          
        <Form.Item
          noStyle
          shouldUpdate={(prev, curr) => prev.category !== curr.category}
        >
          {({ getFieldValue }) => {
            const categorys = getFieldValue('category');
            const isBusiness = categorys === 'businessModel';
            const options = categoryList.find(item => item.value === categorys)?.children || [];
            return (
              <Form.Item
                name="usages"
                label={isBusiness ? "模型用途" : "模型厂商"}
                dependencies={['category']}
                rules={[{ required: true, message: `请选择${isBusiness ? "模型用途" : "模型厂商"}` }]}
              >
                <Select
                  placeholder={isBusiness ? "请选择模型用途" : "请选择模型厂商"}
                  allowClear
                  mode={isBusiness ? "multiple" : undefined}
                  options={options}
                />
              </Form.Item>
            );
          }}
        </Form.Item>

        <Form.Item
          name="description"
          label="模型描述"
          rules={[
            { required: true, message: '请输入模型描述' },
            { max: 100, message: '模型描述最多不得超过100个字符' }
          ]}
        >
          <TextArea rows={3}
            allowClear
            showCount
            maxLength={100}
            placeholder='请输入模型描述' />
        </Form.Item>


        <Form.Item
          name="billing"
          label="模型计费"
        >
          <Input placeholder='请输入模型计费' />
        </Form.Item>

        <Row>
          <Col span={6}>
            <Form.Item
              name="trialEnabled"
              label="是否可体验"
            >
              <Select
                allowClear
                placeholder="请选择是否可体验"
                options={optionsList} />
            </Form.Item>
          </Col>
          <Col style={{ paddingLeft: 20 }} span={18}>
            <Form.Item
              name="url"
              label="体验链接"
              rules={[({ getFieldValue }) => ({
                required: getFieldValue('trialEnabled') === true,
                message: '请输入体验链接'
              })]}
            >
              <Input
                // allowClear
                placeholder='请输入体验链接' />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="apiDocUrl"
          label="API文档"
        >
          <Input placeholder="请输入API文档链接" />
        </Form.Item>

        <Form.Item
          name="logoUrl"
          label="模型LOGO"
          rules={[{ required: true, message: '请上传模型LOGO' }]}
        >
          <UploadIcon uploadInfo={getImgUploadInfo} type="model" />
        </Form.Item>

        <Form.Item
          label="模型示意图"
          name="illustrationGroup"
          rules={[
            ({ getFieldValue }) => ({
              validator(_, __) {
                const icon = getFieldValue('illustrationUrl');
                const cover = getFieldValue('illustrationUrl2');
                if (!icon && !cover) {
                  return Promise.reject(new Error('请至少上传一张首页图片'));
                }
                return Promise.resolve();
              }
            })
          ]}
          style={{ marginBottom: 0 }}
        >
          <div style={{ display: 'flex', gap: 24 }}>
            <Form.Item name="illustrationUrl" noStyle>
              <UploadIcon uploadInfo={getImgUploadInfo} type="model" />
            </Form.Item>
            <Form.Item name="illustrationUrl2" noStyle>
              <UploadIcon uploadInfo={getImgUploadInfo} type="model" />
            </Form.Item>
          </div>
        </Form.Item>
      </Form>
    </Drawer>
  );
});

export default React.memo(NewAbilityForm);