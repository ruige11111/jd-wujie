import { useSearchParams } from 'react-router-dom'
import WujieReact from 'wujie-react'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAtom } from 'jotai'
import { selectedSpaceAtom, collapsedAtom } from '@/store/common.js'
import { getSpaceProjectId } from '@/api/common.js'
import { setWorkflowTemplateCreatewf, getWorkflowTemplateSquareList } from '@/api/workflow'
import Loading from '@/components/Loading'

const { bus, destroyApp } = WujieReact
const Create = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const workflowId = searchParams.get('workflowId')
  // const workflowId = 'MuGzPlXrriOaEj7P'
  const subAppUrl = `${process.env.WORKFLOW_URL}/workflow/${workflowId}`
  const [selectedSpace] = useAtom(selectedSpaceAtom)
  const [_, setCollapsed] = useAtom(collapsedAtom)
  const [n8nProjectId, setN8nProjectId] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const fetchProjectId = async () => {
      if (!selectedSpace) {
        return
      }
      try {
        const res = await getSpaceProjectId({
          spaceId: selectedSpace.value || selectedSpace.id,
        })
        if (res) {
          setN8nProjectId(res)
        }
      } catch (error) {
        console.error('获取空间工作流项目ID失败:', error)
      }
    }

    fetchProjectId()
  }, [selectedSpace])

  // 监听子应用发送的事件
  useEffect(() => {
    // 监听 template:detail 事件
    const handleTemplateDetail = (data) => {
      // 根据接收到的数据跳转到详情页
      if (data?.templateId) {
        navigate(`/work/workflowTemplate/detail/${data.templateId}`)
      }
    }
    const handleTemplateCreate = (data) => {
      setWorkflowTemplateCreatewf({
        templateId: data.templateId,
        spaceId: selectedSpace.id,
      }).then((data) => {
        bus.$emit('template:newWorkflow', {
          workflowId: data.workflowId,
        })
      })
    }
    const handleTemplateList = (data) => {
      // 调用接口获取模板列表
      getWorkflowTemplateSquareList(data || { page: 1, pageSize: 2000 }).then((res) => {
        // 将结果发送给子应用
        bus.$emit('template:list:response', {
          list: res?.content || [],
        })
      })
    }
    const handleLoad = () => {
      setLoading(false)
    }

    const handleGoBack = () => {
      navigate(-1)
    }

    const handleWorkflowOpen = (data) => {
      // 根据子应用传递的 href 进行路由跳转
      if (data?.href) {
        window.open(window.location.origin + window.location.pathname + '?n8n=' + encodeURIComponent(data.href), '_blank')
      }
    }

    const handleSidebarCollapse = (data) => {
      // 监听子应用发送的侧边栏折叠事件
      if (typeof data === 'boolean') {
        setCollapsed(data)
      } 
    }

    // 使用 wujie bus 监听事件
    bus.$on('template:detail', handleTemplateDetail)
    bus.$on('template:create', handleTemplateCreate)
    bus.$on('template:list', handleTemplateList)
    bus.$on('ready', handleLoad)
    bus.$on('goBack', handleGoBack)
    bus.$on('workflow:open', handleWorkflowOpen)
    bus.$on('sidebar:collapse', handleSidebarCollapse)
    // 组件卸载时取消事件监听
    return () => {
      bus.$off('template:detail', handleTemplateDetail)
      bus.$off('template:create', handleTemplateCreate)
      bus.$off('template:list', handleTemplateList)
      bus.$off('ready', handleLoad)
      bus.$off('goBack', handleGoBack)
      bus.$off('workflow:open', handleWorkflowOpen)
      bus.$off('sidebar:collapse', handleSidebarCollapse)
    }
  }, [navigate, selectedSpace, setCollapsed])
  // 组件卸载时销毁无界子应用，避免遗留页面与监听
  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 5000)
    return () => {
      destroyApp?.('workflow-create')
    }
  }, [])
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Loading loading={loading} />
        {n8nProjectId && selectedSpace?.uuid && (
        <WujieReact
          name="workflow-create"
          url={subAppUrl}
          sync={true}
          width="100%"
          // 减去8px是因为有滚动条
          style={{ height: 'calc(100% - 8px)',display: loading ? 'none' : 'block'  }}
          degrade={false}
          props={{
            n8nProjectId: n8nProjectId,
            selectedSpaceUuid: selectedSpace?.uuid,
            selectedSpaceId: selectedSpace?.id,
            window: window,
            subAppUrl: process.env.WORKFLOW_URL,
          }}
        />
      )}
    </div>
    
  )
}

export default Create
