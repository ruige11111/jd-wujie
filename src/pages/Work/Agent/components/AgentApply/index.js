import { Modal, Tag, Button, Form, Select, Avatar, InputNumber } from '@jd/jdesign-react'
import css from './index.less'

import React, { useCallback, useEffect, useState, useRef, useImperativeHandle } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAtom } from 'jotai'
import { message } from 'antd'
import { InfoCircleOutlined } from '@jd/jdesign-icons-react'
import { getSearchServerPage } from '@/api/home'
import { agentAuthorizationJdosList, agentAuthorizationApply } from '@/api/detail'
import Loading from '@/components/Loading'
import { spaceListAtom, selectedSpaceAtom } from '@/store/common'
import SyncJodsModal from '@/components/SyncJdosModal/index.js'
import RegisterDrawer from '@/pages/Register/index.js'
import { ReactComponent as InfoBlueIcon } from '@/assets/info-blue.svg'

import classNames from 'classnames'
import { Radio } from '@jd/jdesign-react'
const AgentApply = React.forwardRef((props, ref) => {
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedSpace, setSelectedSpace] = useAtom(selectedSpaceAtom)
  const [id, setId] = useState('')
  const [options, setOptions] = useState([])
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm()
  const [spaceList] = useAtom(spaceListAtom)
  const SyncJodsModalRef = useRef(null)
  // const RegisterDrawerRef = useRef(null)

  useImperativeHandle(ref, () => ({
    open: ({ id }) => {
      setId(id)
      setIsModalOpen(true)
    },
  }))

  const handleOk = async () => {
    try {
      const values = await form.validateFields()
      if (!options.length) {
        return message.warning('暂无智能体应用，无法申请配置，请先创建智能体应用')
      }
      await agentAuthorizationApplyFn(values)
      setIsModalOpen(false)
    } catch (error) {
      console.error(error)
    }
  }

  const handleCancel = () => {
    setIsModalOpen(false)
  }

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
      }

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

  const handleSyncApps = (type) => {
    if (type === 2) {
      SyncJodsModalRef.current.changeOpen(true)
    } else {
      navigate(`/work/agent/edit/`)
      // RegisterDrawerRef.current.changeOpen(true)
    }
  }

  return (
    <Modal
      width={520}
      wrapClassName={css.wrapClassName}
      title="申请调用"
      open={isModalOpen}
      okText="申请调用"
      onOk={handleOk}
      onCancel={handleCancel}
    >
      <Loading loading={loading} />
      <div className={css.tips}>
        <InfoBlueIcon className={css.tipsIcon} />
        <span className={css.tipsTxt}>
          Agent服务token，是为您分配的专属连接密钥，为敏感信息，请勿对外泄漏。失效后，您可在此处再次申请。
        </span>
      </div>

      <div className={classNames(css.emptyData)}>
        <Form labelCol={{ span: 6 }} form={form} name="control-create">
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
            <Radio.Group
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
              onChange={getSearchServerPageFn}
            ></Radio.Group>
          </Form.Item>

          <Form.Item
            noStyle
            shouldUpdate={(prevValues, curValues) => prevValues.appType !== curValues.appType}
          >
            {({ getFieldValue }) => {
              const appType = getFieldValue('appType')
              const spaceId = getFieldValue('spaceId')
              const txt = '调用方' + (appType != 1 ? '应用' : '智能体')
              const nameTxt = appType != 1 ? 'JDOS应用' : '智能体'
              let notFoundContent
              if (!appType || !spaceId) {
                notFoundContent = '请先选择调用空间和应用类型'
              } else {
                notFoundContent = `该空间下暂无${nameTxt}`
              }
              if (appType) {
                return (
                  <>
                    <Form.Item
                      name="appId"
                      label={txt}
                      rules={[{ required: true, message: '请选择' + nameTxt }]}
                      extra={
                        <div className={css.add}>
                          没找到合适{nameTxt}?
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
                      }
                    >
                      <Select
                        placeholder={'请选择' + nameTxt}
                        notFoundContent={notFoundContent}
                        options={options}
                        popupMatchSelectWidth={false}
                      />
                    </Form.Item>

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
    </Modal>
  )
})

export default AgentApply
