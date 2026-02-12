import React, { useEffect, useState, useCallback } from 'react'
import { Upload, Tooltip, message } from 'antd'
import { LoadingOutlined, UserAddOutlined, PlusOutlined } from '@ant-design/icons'
import styles from './index.less'

const uploadToJdCloud = (url, file) => {
  return new Promise((res, rej) => {
    const xhr = new XMLHttpRequest()
    xhr.open('PUT', url, true)
    xhr.onload = function () {
      if (xhr.status !== 200) {
        message.warning('上传文件失败')
        rej(false)
      } else {
        res(true)
      }
    }
    xhr.send(file)
  })
}

const UploadIcon = ({ value, onChange = () => {}, uploadInfo = () => {}, type }) => {
  const [loading, setLoading] = useState(false)

  const beforeUpload = (file) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
    if (!isJpgOrPng) {
      message.error('只能上传 JPG/PNG 文件!')
    }
    const isLt2M = file.size / 1024 / 1024 < 2
    if (!isLt2M) {
      message.error('图片必须小于 2MB!')
    }
    return isJpgOrPng && isLt2M
  }

  const handleChange = (info) => {
    if (info.file.status === 'uploading') {
      setLoading(true)
      return
    }
    if (info.file.status === 'done') {
      setLoading(false)
    }
  }

  const getUploadUrl = useCallback(
    async (file) => {
      try {
        const response = await uploadInfo({
          fileName: file.name,
          type: 'agentIcon',
        })
        return response
      } catch (error) {
        message.error('获取上传地址失败')
        return null
      }
    },
    [uploadInfo],
  )

  const customUpload = async ({ file, onSuccess, onError }) => {
    const uploadUrl = await getUploadUrl(file)
    const { url, fileUrl } = uploadUrl
    if (!url) {
      onError(new Error('获取上传地址失败'))
      return
    }

    await uploadToJdCloud(url, file)

    try {
      onSuccess(fileUrl)
      onChange(fileUrl)
      message.success('图片上传成功')
    } catch (error) {
      onError(error)
      message.error('图片上传失败')
    }
  }

  const modelUplodBtn = (
    <button style={{ border: 0, background: 'none' }} type="button">
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>上传图片</div>
    </button>
  )

  const uploadButton = useCallback(
    () => (
      <div>
        {loading ? (
          <LoadingOutlined />
        ) : type === 'model' ? (
          modelUplodBtn
        ) : (
          <UserAddOutlined style={{ fontSize: 20 }} />
        )}
      </div>
    ),
    [type],
  )

  return (
    <div className={styles.uploadWrapper}>
      <Upload
        name="avatar"
        listType="picture-card"
        className={styles.avatarUploader}
        customRequest={customUpload}
        showUploadList={false}
        onChange={handleChange}
        accept="image/*"
      >
        {value ? <img src={value} alt="avatar" style={{ height: '100%' }} /> : uploadButton()}
      </Upload>
    </div>
  )
}

export default UploadIcon
