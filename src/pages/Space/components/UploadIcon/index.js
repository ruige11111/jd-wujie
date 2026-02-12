import React, { useState, useCallback } from 'react'
import { Upload, message } from '@jd/jdesign-react'
import { CameraFilled, LoadingOutlined } from '@jd/jdesign-icons-react'
import Frame1 from '@/assets/Frame1.svg'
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
      return false
    }
    const isLt2M = file.size / 1024 / 1024 < 20
    if (!isLt2M) {
      message.error('图片必须小于 20MB!')
      return false
    }
    return true
  }

  const handleChange = (info) => {
    if (info.file.status === 'uploading') {
      setLoading(true)
      return
    }
    if (info.file.status === 'done') {
      setLoading(false)
    }
    if (info.file.status === 'error') {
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

  const customRequest = async ({ file, onSuccess, onError }) => {
    const uploadUrl = await getUploadUrl(file)
    if (!uploadUrl || !uploadUrl.url) {
      message.error('获取上传地址失败')
      onError(new Error('获取上传地址失败'))
      return
    }
    const { url, fileUrl } = uploadUrl

    try {
      await uploadToJdCloud(url, file)
      onSuccess(fileUrl)
      onChange(fileUrl)
      message.success('图片上传成功')
    } catch (error) {
      onError(error)
      message.error('图片上传失败')
    }
  }

  const uploadButton = (
    <div className={styles.uploadButton}>
      {loading ? <LoadingOutlined className={styles.uploadIcon} /> : <img src={Frame1} alt="avatar" className={styles.uploadedImage} />}
      <div className={styles.hoverMask}>
        <CameraFilled style={{ color: '#ffffff', fontSize: '24px' }} />
      </div>
    </div>
  )

  return (
    <div className={styles.uploadWrapper}>
      <Upload
        name="avatar"
        listType="picture-card"
        className={styles.avatarUploader}
        customRequest={customRequest}
        beforeUpload={beforeUpload}
        showUploadList={false}
        onChange={handleChange}
        accept="image/*"
      >
        {value ? (
          <div className={styles.imageWrapper}>
            <img src={value} alt="avatar" className={styles.uploadedImage} />
            <div className={styles.hoverMask}>
              <CameraFilled className={styles.cameraIcon} style={{ color: '#ffffff' }} />
            </div>
          </div>
        ) : (
          uploadButton
        )}
      </Upload>
    </div>
  )
}

export default UploadIcon
