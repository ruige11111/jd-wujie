import React, { Children, useCallback, useEffect, useMemo, useState } from 'react'
import {
  Form,
  Select,
  Input,
  Tooltip,
  Drawer,
  Button,
  Card,
  Space,
  Modal,
  Slider,
  DatePicker,
  message,
} from '@jd/jdesign-react'
import { useAsyncEffect } from 'ahooks'
import { ProEmpty } from '@jd/jdesign-react-pro'
import dayjs from 'dayjs'
import { useAtom } from 'jotai'
import StringSelect from './Select'
import { InfoCircleOutlined, CloseOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import { grayTemplateList, graySaveStrategy, grayEditStrategy } from '@/api/grayscale'
import { spaceListAtom } from '@/store/common'

import css from './index.less'

const { TextArea } = Input

const mapLabel = {
  PERCENT: '百分比',
  WHITELIST: '白名单',
  BLACKLIST: '黑名单',
}

const initData = {
  // tmpId: 1,
  // strategyDesc: '',
  // strategyName: '',
  strategyGroupList: [
    {
      operator: 'OR', // or or and
      rules: [{}],
    },
  ],
}

const Create = (props) => {
  const {
    show = true,
    setShow,
    isEdit,
    isCreate,
    info,
    fetchList,
    onCloseFn,
    curProductLine,
  } = props
  const [form] = Form.useForm()
  const [productLine, setProductLine] = useState([])
  const [factorList, setFactorList] = useState([])
  const [refresh, setRefresh] = useState(0)
  const [spaceList] = useAtom(spaceListAtom)
  const [loading, setLoading] = useState(false)

  const initFn = useCallback(async () => {
    let res = productLine
    if (!productLine.length) {
      res = await grayTemplateListFn()
    }
    const id = info?.tmpId || curProductLine?.id
    let tmpList = []
    if (id && res?.length) {
      tmpList = res.find((item) => item.id == id) || {}
      setFactorList(tmpList.factorList)
    } else {
      setFactorList([])
    }

    if (info) {
      const next = {
        ...info,
      }
      next.fromTime = dayjs(next.fromTime)
      next.toTime = dayjs(next.toTime)
      const list = tmpList?.factorList?.map((ele) => ele.factor) || []
      next.strategyGroupList.forEach((ele, index) => {
        ele.rules = ele.rules.filter((ele) => {
          return list.includes(ele.factor)
        })
      })
      form.setFieldsValue(next)
    } else {
      if (curProductLine) {
        form.setFieldValue(['tmpId'], curProductLine.id)
      }
    }
  }, [info, curProductLine, productLine])

  useEffect(() => {
    if (!show) return

    initFn()
  }, [show, productLine, info, curProductLine, initFn])

  const onClose = useCallback(() => {
    setShow(false)
    onCloseFn()
    form.resetFields()
  }, [])
  const handleSubmit = async () => {
    try {
      setLoading(true)
      const values = await form.validateFields()
      values.fromTime = dayjs(values.fromTime).format('YYYY-MM-DD HH:mm:ss')
      values.toTime = dayjs(values.toTime).format('YYYY-MM-DD HH:mm:ss')
      let fn = graySaveStrategy
      if (info) {
        fn = grayEditStrategy
      } else {
        fn = graySaveStrategy
      }

      const data = await fn({
        id: info?.id,
        ...values,
      })
      if (data) {
        if (fetchList) {
          fetchList()
        }
        if (info) {
          message.success('编辑成功')
        } else {
          message.success('创建成功')
        }
        setShow(false)
        form.resetFields()
      }
    } catch (error) {
      // 如果校验失败，错误信息会被捕获
      console.error('校验失败:', error)
      Modal.warning({
        content: error.errorFields[0].errors[0],
        title: '提示',
      })
    } finally {
      setLoading(false)
    }
  }

  const grayTemplateListFn = useCallback(async () => {
    try {
      const res = await grayTemplateList()
      setProductLine(res)
      return res
    } catch (error) {
      console.error(error)
    }
  }, [info, curProductLine])

  const isViewer = !isEdit && info
  const disabledDate = (current) => {
    return current && current < dayjs().startOf('day')
  }

  return (
    <Drawer
      title={info ? (isEdit ? '编辑灰度策略' : '查看灰度策略') : '创建灰度策略'}
      placement="right"
      width={`70%`}
      onClose={onClose}
      open={show}
      extra={<Button type="text" icon={<CloseOutlined />} onClick={onClose} />}
      footer={
        <>
          {!isViewer ? (
            <Button type="primary" loading={loading} onClick={handleSubmit}>
              保存
            </Button>
          ) : null}
          <Button style={{ marginLeft: 20 }}
            ghost
            plain
            onClick={onClose}>
            取消
          </Button>
        </>
      }
    >
      <div className={css.create}>
        <Form
          form={form}
          initialValues={!info ? initData : undefined}
          // 查看态
          disabled={isViewer}
          name="dependencies"
          layout="vertical"
        >
          <Form.Item
            label="选择空间"
            name="spaceId"
            rules={[{ required: true, message: '请选择空间' }]}
          >
            <Select
              placeholder="请选择空间"
              allowClear
              fieldNames={{
                label: 'name',
                value: 'id',
              }}
              options={spaceList}
            />
          </Form.Item>
          <Form.Item
            label="选择产品线"
            name="tmpId"
            rules={[{ required: true, message: '请选择产品线' }]}
          >
            <Select
              placeholder="请选择产品线"
              allowClear
              fieldNames={{
                label: 'tmpName',
                value: 'id',
              }}
              onChange={(val, item) => {
                setFactorList(item?.factorList || [])
              }}
              options={productLine}
            />
          </Form.Item>
          <Form.Item
            label="策略名称"
            name="strategyName"
            rules={[{ required: true, message: '请输入您的灰度策略名称' }]}
          >
            <Input allowClear placeholder="请输入您的灰度策略名称" maxLength={20} />
          </Form.Item>
          <Form.Item
            label="策略说明"
            name="strategyDesc"
            rules={[{ required: true, message: '请输入您灰度策略的用途或场景' }]}
          >
            <TextArea placeholder="请简要介绍您灰度策略的用途或场景" maxLength={300} />
          </Form.Item>
          <Form.Item
            label={
              <>
                规则组管理{' '}
                <Tooltip title="若包含多个规则组，则满足任意一个规则组，当前灰度策略即生效。">
                  <InfoCircleOutlined style={{ marginLeft: 8 }} />
                </Tooltip>
              </>
            }
            rules={[{ required: true, message: '请添加规则' }]}
            name="strategyGroupList"
          >
            <Form.List name="strategyGroupList">
              {(fields, { remove, add }) => {
                return (
                  <div style={{ display: 'flex', rowGap: 16, flexDirection: 'column' }}>
                    {!isViewer ? (
                      <div className={css.rulesTitle}>
                        <span
                          onClick={() => {
                            add()
                          }}
                        >
                          <PlusOutlined /> 添加规则组
                        </span>
                      </div>
                    ) : null}
                    {fields.map((field, idx) => (
                      <Card
                        title={`规则 ${idx + 1}`}
                        extra={
                          !isViewer ? (
                            <Tooltip title="删除">
                              <DeleteOutlined
                                style={{ color: 'red' }}
                                onClick={() => {
                                  if (fields.length === 1) {
                                    Modal.warning({
                                      content: '最少保留一个规则',
                                      title: '提示',
                                    })
                                    return
                                  }
                                  remove(field.name)
                                }}
                              />
                            </Tooltip>
                          ) : null
                        }
                        key={idx}
                      >
                        <div>
                          <Form.Item
                            label="满足以下操作规则生效"
                            name={[field.name, 'operator']}
                            rules={[{ required: true, message: '请选择操作符规则' }]}
                          >
                            <Select
                              placeholder="请选择操作符规则"
                              allowClear
                              options={[
                                {
                                  label: '任一规则',
                                  value: 'OR',
                                },
                                {
                                  label: '所有规则',
                                  value: 'AND',
                                },
                              ]}
                            />
                          </Form.Item>
                        </div>
                        <Form.List name={[field.name, 'rules']}>
                          {(subFields, subOpt) => (
                            <div>
                              <div className={css.subItem}>
                                <h3>具体规则</h3>
                                {!isViewer ? (
                                  <span onClick={() => subOpt.add()}>
                                    <PlusOutlined /> 添加要素
                                  </span>
                                ) : null}
                              </div>
                              <div
                                className={css.factorList}
                                style={{ display: 'flex', flexDirection: 'column', rowGap: 16 }}
                              >
                                
                                {/* {!subFields.length ? <Empty /> : null} */}
                                {!subFields.length ? <ProEmpty description="暂无数据" /> : null}
                                {subFields.map((subField, index) => (
                                  <Space
                                    style={{
                                      alignItems: index !== 0 ? 'flex-start' : 'center',
                                    }}
                                    key={index}
                                  >
                                    <Form.Item
                                      label={index === 0 ? '灰度要素' : undefined}
                                      name={[subField.name, 'factor']}
                                    >
                                      <Select
                                        style={{ width: 200 }}
                                        options={factorList}
                                        fieldNames={{
                                          label: 'name',
                                          value: 'factor',
                                        }}
                                        notFoundContent="请先选择产品线"
                                        onChange={() => {
                                          form.setFieldValue(
                                            [
                                              'strategyGroupList',
                                              field.name,
                                              'rules',
                                              subField.name,
                                              'condition',
                                            ],
                                            undefined,
                                          )
                                          form.setFieldValue(
                                            [
                                              'strategyGroupList',
                                              field.name,
                                              'rules',
                                              subField.name,
                                              'value',
                                            ],
                                            undefined,
                                          )
                                        }}
                                        placeholder="请选择要素"
                                      />
                                    </Form.Item>

                                    <Form.Item
                                      noStyle
                                      dependencies={[
                                        'strategyGroupList',
                                        field.name,
                                        'rules',
                                        subField.name,
                                        'factor',
                                      ]}
                                    >
                                      {() => {
                                        const factor = form.getFieldValue([
                                          'strategyGroupList',
                                          field.name,
                                          'rules',
                                          subField.name,
                                          'factor',
                                        ])
                                        const next =
                                          factorList.find((item) => item.factor === factor) || {}
                                        return (
                                          <Form.Item
                                            label={index === 0 ? '灰度方式' : ''}
                                            name={[subField.name, 'condition']}
                                          >
                                            <Select
                                              options={(next.supportList || []).map((ele) => ({
                                                value: ele,
                                                label: mapLabel[ele],
                                              }))}
                                              allowClear
                                              onChange={(data) => {
                                                if (data === 'PERCENT') {
                                                  form.setFieldValue(
                                                    [
                                                      'strategyGroupList',
                                                      field.name,
                                                      'rules',
                                                      subField.name,
                                                      'value',
                                                    ],
                                                    0,
                                                  )
                                                } else {
                                                  form.setFieldValue(
                                                    [
                                                      'strategyGroupList',
                                                      field.name,
                                                      'rules',
                                                      subField.name,
                                                      'value',
                                                    ],
                                                    undefined,
                                                  )
                                                }
                                                setRefresh(+new Date())
                                              }}
                                              style={{ width: 200 }}
                                              placeholder="请选择要素"
                                            />
                                          </Form.Item>
                                        )
                                      }}
                                    </Form.Item>

                                    <Form.Item
                                      noStyle
                                      dependencies={[
                                        'strategyGroupList',
                                        field.name,
                                        'rules',
                                        subField.name,
                                        'condition',
                                      ]}
                                    >
                                      {() => {
                                        const condition = form.getFieldValue([
                                          'strategyGroupList',
                                          field.name,
                                          'rules',
                                          subField.name,
                                          'condition',
                                        ])
                                        if (condition === 'PERCENT') {
                                          return (
                                            <Form.Item
                                              label={index === 0 ? '灰度值' : ''}
                                              name={[subField.name, 'value']}
                                            >
                                              <Slider
                                                tooltip={{
                                                  open: true,
                                                  placement: 'top',
                                                  getPopupContainer: (triggerNode) =>
                                                    triggerNode.closest(`.${css.factorList}`) ||
                                                    document.body,
                                                }}
                                              />
                                            </Form.Item>
                                          )
                                        }
                                        const factor = form.getFieldValue([
                                          'strategyGroupList',
                                          field.name,
                                          'rules',
                                          subField.name,
                                          'factor',
                                        ])
                                        const next =
                                          factorList.find((item) => item.factor === factor) || {}
                                        if (next.valueRange) {
                                          return (
                                            <Form.Item
                                              label={index === 0 ? '灰度值' : ''}
                                              name={[subField.name, 'value']}
                                            >
                                              <StringSelect
                                                options={next.valueRange.map((item) => ({
                                                  label: item,
                                                  value: item,
                                                }))}
                                                placeholder={`请选择具体名单`}
                                              />
                                            </Form.Item>
                                          )
                                        }
                                        return (
                                          <Form.Item
                                            label={index === 0 ? '灰度值' : ''}
                                            name={[subField.name, 'value']}
                                          >
                                            <Input.TextArea
                                              style={{width: "100%"}}
                                              placeholder={`请输入具体名单，用","隔开，最多可输入1000个`}
                                            />
                                          </Form.Item>
                                        )
                                      }}
                                    </Form.Item>

                                    <CloseOutlined
                                      style={{
                                        marginTop: index === 0 ? 0 : 10,
                                        display: isViewer ? 'none' : 'inline-block',
                                      }}
                                      onClick={() => {
                                        if (subFields.length === 1) {
                                          Modal.warning({
                                            content: '最少保留一个灰度要素',
                                            title: '提示',
                                          })
                                          return
                                        }

                                        subOpt.remove(subField.name)
                                      }}
                                    />
                                  </Space>
                                ))}
                              </div>
                            </div>
                          )}
                        </Form.List>
                      </Card>
                    ))}
                  </div>
                )
              }}
            </Form.List>
          </Form.Item>
          <div className={css.timeWrap}>
            <Form.Item
              label="开始时间"
              name="fromTime"
              rules={[{ required: true, message: '请选择开始时间' }]}
            >
              <DatePicker
                showTime
                format="YYYY-MM-DD HH:mm:ss"
                style={{ width: '100%' }}
                disabledDate={disabledDate}
              />
            </Form.Item>
            <Form.Item
              label="结束时间"
              name="toTime"
              rules={[{ required: true, message: '请选择结束时间' }]}
            >
              <DatePicker
                showTime
                format="YYYY-MM-DD HH:mm:ss"
                disabledDate={disabledDate}
                style={{ width: '100%' }}
              />
            </Form.Item>
          </div>
        </Form>
      </div>
    </Drawer>
  )
}

export default React.memo(Create)
