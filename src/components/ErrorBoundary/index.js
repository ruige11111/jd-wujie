import React from 'react'
import { Button } from '@jd/jdesign-react'
import { ProEmpty } from '@jd/jdesign-react-pro'
import { ReloadOutlined } from '@ant-design/icons'
import { UserGroupOutlined } from '@jd/jdesign-icons-react'

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px',
    flexDirection: 'column',
  },
  title: {
    fontSize: 'var(--jd-font-size-18)',
    lineHeight: 'var(--jd-line-height-18)',
    fontWeight: 'bold',
    color: 'var(--jd-color-gray-12)',
    marginBottom: '4px',
  },
  desc: {
    fontSize: 'var(--jd-font-size-14)',
    lineHeight: 'var(--jd-line-height-14)',
    marginTop: '4px',
    marginBottom: '16px',
    color: 'var(--jd-color-gray-8)',
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
  },
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)

    // 处理 ChunkLoadError
    if (error?.name === 'ChunkLoadError' || error?.message?.includes('Loading chunk')) {
      // 清除缓存并重试
      this.handleChunkError(error)
    }
  }

  handleChunkError = (error) => {
    // 尝试重新加载失败的 chunk
    const chunkMatch = error.message?.match(/Loading chunk (\S+) failed/)
    if (chunkMatch) {
      const chunkName = chunkMatch[1]
      console.warn(`Chunk load failed: ${chunkName}, attempting to reload...`)

      // 清除 webpack chunk 缓存
      if (window.__webpack_require__?.cache) {
        delete window.__webpack_require__.cache[chunkName]
      }
    }
  }

  handleReload = () => {
    // 清除所有缓存并重新加载页面
    if ('caches' in window) {
      caches.keys().then((names) => {
        names.forEach((name) => {
          caches.delete(name)
        })
      })
    }
    window.location.reload()
  }

  handleOpenUserGroup = () => {
    window.open('timline://chat/?topin=10223380655&type=2', '_blank')
  }

  render() {
    if (this.state.hasError) {
      const isChunkError =
        this.state.error?.name === 'ChunkLoadError' ||
        this.state.error?.message?.includes('Loading chunk')

      return (
        <div style={styles.container}>
          <ProEmpty description="">
            <p style={styles.title}>{isChunkError ? '资源加载失败' : '页面出现错误'}</p>
            <p style={styles.desc}>
              {isChunkError
                ? '代码块加载失败，可能是网络问题或缓存问题，请尝试刷新页面'
                : '如果您有相关需求，欢迎加入用户群反馈'}
            </p>
            <div style={styles.buttonGroup}>
              <Button type="primary" icon={<ReloadOutlined />} onClick={this.handleReload}>
                刷新页面
              </Button>
              <Button ghost icon={<UserGroupOutlined />} onClick={this.handleOpenUserGroup}>
                加入用户群
              </Button>
            </div>
          </ProEmpty>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
