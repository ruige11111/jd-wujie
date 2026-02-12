import { Form, Input, Modal, Button, message } from '@jd/jdesign-react'
import React, { useCallback, useState, useEffect, forwardRef, useImperativeHandle } from 'react'
import { useAtom } from 'jotai'
import UploadIcon from '../UploadIcon/index'
import { getSpaceList, setUserLatestSpace } from '@/api/common.js'
import { createSpace, spaceDetail, spaceDetailEdit } from '@/api/space'
import { userInfoAtom, spaceListAtom, selectedSpaceAtom } from '@/store/common'
import { useNavigate } from 'react-router-dom'

import { getImgUploadInfo } from '@/api/home.js'

import css from './index.less'
const { TextArea } = Input

const TeamSpace = forwardRef(({ id, onEditSuccess }, ref) => {
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [userInfoStore] = useAtom(userInfoAtom)
  const [spaceListStore, setSpaceListStore] = useAtom(spaceListAtom)
  const [selectedSpace, setSelectedSpace] = useAtom(selectedSpaceAtom)

  const changeOpen = (data) => {
    setIsModalOpen(data)
  }

  useImperativeHandle(ref, () => ({
    changeOpen,
  }))

  const fetchSpaceList = async () => {
    const res = await getSpaceList()
    const formattedList =
      res.map((item) => {
        return {
          ...item,
          label: item.name,
          value: item.id,
        }
      }) || []
    setSpaceListStore(formattedList)
    return formattedList
  }

  const fetchSpaceDetail = useCallback(async () => {
    try {
      const res = await spaceDetail({ spaceId: id })
      form.setFieldsValue({
        ...(res || {}),
      })
    } catch (error) {
      console.error(error)
    }
  }, [id, form])

  useEffect(() => {
    if (id && isModalOpen) {
      fetchSpaceDetail()
    } else if (!id && isModalOpen) {
      form.resetFields()
    }
  }, [id, isModalOpen, fetchSpaceDetail, form])

  const createTeamSpace = useCallback(async (data) => {
    try {
      return await createSpace({
        ...data,
      })
    } catch (error) {
      console.error(error)
    }
  }, [])

  const spaceDetailEditSpace = useCallback(async (data) => {
    try {
      await spaceDetailEdit({
        ...data,
      })
    } catch (error) {
      console.error(error)
    }
  }, [])

  const handleCancel = () => {
    form.resetFields()
    setIsModalOpen(false)
  }

  const onFinish = useCallback(async () => {
    try {
      const values = await form.validateFields()
      const data = {
        ...values,
      }
      let createdSpaceId = null
      if (id) {
        await spaceDetailEditSpace({
          id,
          ...data,
        })
        createdSpaceId = id
      } else {
        // 创建新空间时，默认带上当前用户作为拥有者
        const userList = []
        if (userInfoStore && Object.keys(userInfoStore).length) {
          userList.push({
            name: userInfoStore?.realName,
            erp: userInfoStore?.userName,
            userType: 2, // 0管理员、1普通成员、2拥有者
            userInfo: userInfoStore,
          })
        }
        const result = await createTeamSpace({
          ...data,
          userList: userList,
        })
        createdSpaceId = result?.id || result
      }
      // 更新空间列表并获取更新后的列表
      const updatedSpaceList = await fetchSpaceList()
      // 如果是创建新空间，自动选中新创建的空间
      if (!id && createdSpaceId) {
        const newSpace = updatedSpaceList.find(
          (item) => item.id === createdSpaceId || item.value === createdSpaceId,
        )
        if (newSpace) {
          setSelectedSpace(newSpace)
          // 调用接口设置当前用户最新访问空间
          setUserLatestSpace({ spaceId: newSpace.value || newSpace.id })
          // 去首页
          // navigate('/work/home')
          navigate(`/work/space/${newSpace.value}`)
        }
      } else if (id && createdSpaceId) {
        // 如果是编辑空间，更新当前选中的空间信息
        const updatedSpace = updatedSpaceList.find(
          (item) => item.id === createdSpaceId || item.value === createdSpaceId,
        )
        if (
          updatedSpace &&
          selectedSpace &&
          (selectedSpace.id === createdSpaceId || selectedSpace.value === createdSpaceId)
        ) {
          setSelectedSpace(updatedSpace)
          await setUserLatestSpace({ spaceId: updatedSpace.value || updatedSpace.id })
        }
      }
      message.success(id ? '编辑成功' : '创建成功')
      // 如果是编辑成功，调用回调通知父组件刷新详情
      if (id && onEditSuccess) {
        onEditSuccess(id)
      }
      handleCancel()
    } catch (error) {
      console.log(error)
    }
  }, [
    id,
    selectedSpace,
    form,
    fetchSpaceList,
    createTeamSpace,
    spaceDetailEditSpace,
    setSelectedSpace,
    userInfoStore,
    onEditSuccess,
  ])

  const onFinishFailed = useCallback((errorInfo) => {
    message.error(errorInfo.errorFields[0].errors[0])
  }, [])

  return (
    <Modal
      title={id ? '编辑团队' : '创建新团队'}
      width={487}
      open={isModalOpen}
      onCancel={handleCancel}
      footer={[
        <Button key="submit" type="primary" onClick={() => form.submit()}>
          确定
        </Button>,
        <Button key="cancel" onClick={handleCancel} ghost>
          取消
        </Button>,
      ]}
    >
      <p className={css.title}>
        通过创建工作空间，将支持项、智能体、插件、工作流和知识库在工作空间内进行协作和共享。
      </p>
      <Form
        form={form}
        name="team-space"
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
        initialValues={{
        }}
      >
        <Form.Item
          name="icon"
          style={{ textAlign: 'center', marginBottom: 24 }}
        >
          <UploadIcon uploadInfo={getImgUploadInfo} />
        </Form.Item>
        <Form.Item
          name="name"
          rules={[{ required: true, message: '请输入团队名称' }]}
          label="团队名称"
        >
          <Input placeholder="请输入团队名称" allowClear maxLength={30} showCount />
        </Form.Item>
        <Form.Item name="description" label="空间描述">
          <TextArea placeholder="请输入团队描述" allowClear maxLength={100} showCount rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  )
})

export default TeamSpace
