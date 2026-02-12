import React, { useCallback, useEffect, useState, useMemo, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAtom } from 'jotai'
import { Tag, Button, Form, Select, Avatar, InputNumber, message } from 'antd'
import { ArrowLeftOutlined, ArrowRightOutlined } from '@ant-design/icons'
import { getSearchServerPage } from '@/api/home'
import { agentAuthorizationJdosList, agentAuthorizationApply } from '@/api/detail'
import Loading from '@/components/Loading'
import { spaceListAtom, selectedSpaceAtom } from '@/store/common'
import SyncJodsModal from '@/components/SyncJdosModal/index.js'
import RegisterDrawer from '@/pages/Register/index.js'

import css from './index.less'
import classNames from 'classnames'

const Config = (props) => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [items, setItems] = useState({})
  const [values, setValues] = useState([])
  const [options, setOptions] = useState([])
  const [loading, setLoading] = useState(false)
  const [isForm, setShowForm] = useState(true)
  const [form] = Form.useForm()
  const [spaceList] = useAtom(spaceListAtom)
  const SyncJodsModalRef = useRef(null)
  // const RegisterDrawerRef = useRef(null)
  const [selectedSpace, setSelectedSpace] = useAtom(selectedSpaceAtom)

  const fetchConfigInfo = useCallback(async () => {
    try {
      const res = {}
      // const res = await configInfo({
      //   serverUuid: id,
      // }, [id]);

      if (res?.environmentVariableList) {
        setValues(res?.environmentVariableList)
      }
      setItems(res || {})
    } catch (error) {
      console.error(error)
    }
  }, [])

  useEffect(() => {
    form.setFieldValue('spaceId', selectedSpace?.id)
  }, [selectedSpace])

  const getSearchServerPageFn = useCallback(
    async (key) => {
      form.setFieldsValue({
        appId: undefined,
      })
      const spaceId = form.getFieldValue('spaceId')
      const appType = form.getFieldValue('appType')
      if (!spaceId || !appType) {
        return
        // return message.success('请选择调用空间');
      }
      // if (!appType) {
      //   return message.success('请选择应用类型');
      // }
      let res = []
      try {
        if (appType === 1) {
          res = await getSearchServerPage({
            spaceId,
          })
        } else {
          res = await agentAuthorizationJdosList({
            spaceId,
          })
        }
        const next = (res.content || []).map((ele) => ({ value: ele.id, label: ele.name }))
        setOptions(next)
      } catch (error) {
        console.error(error)
      }
    },
    [form],
  )

  const agentAuthorizationApplyFn = useCallback(
    async (values) => {
      try {
        setLoading(true)
        await agentAuthorizationApply({
          agentId: id,
          ...values,
        })
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    },
    [id],
  )

  useEffect(() => {
    fetchConfigInfo()
  }, [])

  const handleSyncApps = (type) => {
    if (type === 2) {
      SyncJodsModalRef.current.changeOpen(true)
    } else {
      navigate(`/work/agent/edit/`)
      // RegisterDrawerRef.current.changeOpen(true)
    }
  }

  return (
    <div className={css['config-wrapper']}>
      <Loading loading={loading} />
      <div className={css['title-wrapper']}>
        <h3 className={css['title']}>
          {isForm ? (
            '调用申请'
          ) : (
            <span onClick={() => setShowForm(true)}>
              <ArrowLeftOutlined />
              返回调用申请
            </span>
          )}
        </h3>
        <Tag bordered={false} className={css.tag} color="processing">
          <p>提示</p>
          {isForm
            ? 'Agent服务token，是为您分配的专属连接密钥，为敏感信息，请勿对外泄漏。失效后，您可在此处再次申请。'
            : '已提交申请，可联系管理员催促审批，审批通过后可查看tokens'}
          {!isForm ? (
            <Avatar size="small" src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${1}`} />
          ) : null}
        </Tag>
      </div>
      {isForm ? (
        <div className={classNames(css.emptyData)}>
          <Form form={form} name="control-create">
            <Form.Item
              name="spaceId"
              label="调用空间"
              rules={[{ required: true, message: '请选择调用空间' }]}
            >
              <Select
                placeholder="请选择调用空间"
                options={spaceList}
                onChange={(data, option) => {
                  setSelectedSpace(option)
                  getSearchServerPageFn()
                }}
                popupMatchSelectWidth={false}
              />
            </Form.Item>
            <Form.Item
              name="appType"
              label="应用类型"
              rules={[{ required: true, message: '请选择应用类型' }]}
            >
              <Select
                placeholder="请选择应用类型"
                onChange={getSearchServerPageFn}
                popupMatchSelectWidth={false}
                options={[
                  {
                    label: '智能体',
                    value: 1,
                  },
                  {
                    label: 'JDOS 应用',
                    value: 2,
                  },
                ]}
              />
            </Form.Item>

            <Form.Item
              noStyle
              shouldUpdate={(prevValues, curValues) => prevValues.appType !== curValues.appType}
            >
              {({ getFieldValue }) => {
                const appType = getFieldValue('appType')
                const spaceId = getFieldValue('spaceId')
                const txt = appType != 1 ? 'JDOS应用' : '智能体'
                let notFoundContent
                if (!appType || !spaceId) {
                  notFoundContent = '请先选择调用空间和应用类型'
                } else {
                  if (appType != 1) {
                    notFoundContent = '该空间下暂无JDOS应用'
                  } else {
                    notFoundContent = '该空间下暂无智能体'
                  }
                }
                if (appType) {
                  return (
                    <>
                      <Form.Item
                        name="appId"
                        label={txt}
                        rules={[{ required: true, message: '请选择' + txt }]}
                      >
                        <Select
                          placeholder={'请选择' + txt}
                          notFoundContent={notFoundContent}
                          options={options}
                          popupMatchSelectWidth={false}
                        />
                      </Form.Item>
                      <div className={css.add}>
                        没找到合适{txt}?
                        {appType == 1 ? (
                          <Button type="link" onClick={() => handleSyncApps(1)} size="small">
                            注册新智能体
                          </Button>
                        ) : (
                          <Button type="link" onClick={() => handleSyncApps(2)} size="small">
                            同步Jdos应用
                          </Button>
                        )}
                      </div>
                      <Form.Item
                        name="limitQps"
                        label="预估 qps"
                        rules={[{ required: true, message: '请输入预估 qps' }]}
                      >
                        <InputNumber style={{ width: '100%' }} placeholder="请输入qps" />
                      </Form.Item>

                      <SyncJodsModal
                        onOk={getSearchServerPageFn}
                        ref={SyncJodsModalRef}
                        spaceId={spaceId}
                      />
                      {/* <RegisterDrawer onOk={getSearchServerPageFn} ref={RegisterDrawerRef} /> */}
                    </>
                  )
                }
              }}
            </Form.Item>
          </Form>
        </div>
      ) : null}
      <div className={classNames(css.bottom)}>
        <Button
          onClick={async () => {
            if (!isForm) {
              navigate('/work/agent')
              return false
            }

            try {
              const values = await form.validateFields()
              if (!options.length) {
                return message.warning('暂无智能体应用，无法申请配置，请先创建智能体应用')
              }
              await agentAuthorizationApplyFn(values)
              setShowForm(false)
            } catch (error) {
              console.error(error)
            }
          }}
          color="default"
          variant="solid"
          className={css.btn}
        >
          {isForm ? (
            '生成配置'
          ) : (
            <>
              <ArrowRightOutlined />
              查看申请
            </>
          )}
        </Button>
      </div>
    </div>
  )
}

export default React.memo(Config)
