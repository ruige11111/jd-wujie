import React, { useEffect, useState, useCallback } from 'react'
import { Upload, Tooltip, message } from 'antd'
import { LoadingOutlined, UserAddOutlined, DeleteFilled } from '@ant-design/icons'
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

const UploadIcon = ({ value, onChange = () => {}, uploadInfo = () => {} }) => {
  const [loading, setLoading] = useState(false)

  const beforeUpload = (file) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
    if (!isJpgOrPng) {
      message.error('只能上传 JPG/PNG 文件!')
    }
    const isLt2M = file.size / 1024 / 1024 < 20
    if (!isLt2M) {
      message.error('图片必须小于 20MB!')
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
    if (!uploadUrl || !uploadUrl.url) {
      message.error('获取上传地址失败')
      onError(new Error('获取上传地址失败'))
      return
    }
    const { url, fileUrl } = uploadUrl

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

  const uploadButton = (
    <div>{loading ? <LoadingOutlined /> : <UserAddOutlined style={{ fontSize: 20 }} />}</div>
  )

  return (
    <div className={styles.uploadWrapper}>
      {/* {value ? <Tooltip title="删除">
        <DeleteFilled onClick={() => {
          onChange('');
        }} />
      </Tooltip> : null} */}
      <Upload
        name="avatar"
        listType="picture-card"
        className={styles.avatarUploader}
        customRequest={customUpload}
        showUploadList={false}
        onChange={handleChange}
        accept="image/*"
      >
        {value ? <img src={value} alt="avatar" style={{ height: '100%' }} /> : uploadButton}
      </Upload>
    </div>
  )
}

export default UploadIcon
