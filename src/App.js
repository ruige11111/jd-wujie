import { useAsyncEffect } from 'ahooks'
import { RouterProvider } from 'react-router-dom'
import router from './router/index.js' // 导入包含 Layout 的路由配置
import { useAtom } from 'jotai'
import { userInfoAtom, spaceListAtom, hasManagePermissionAtom } from '@/store/common.js'
import { getlLoginErp, getUserInfo, getSpaceList, checkManagePermission } from '@/api/common.js'
import ErrorBoundary from '@/components/ErrorBoundary/index.js'
import WujieReact from 'wujie-react'
const { preloadApp } = WujieReact

function App() {
  const [spaceListStore, setSpaceListStore] = useAtom(spaceListAtom)
  const [userInfoStore, setUserInfoStore] = useAtom(userInfoAtom)
  const [hasManagePermission, setHasManagePermission] = useAtom(hasManagePermissionAtom)
  useAsyncEffect(async () => {
    try {
      const erp = await getlLoginErp()
      const userInfo = await getUserInfo({
        erpList: [erp],
      })
      setUserInfoStore(userInfo?.[0])

      const res = await getSpaceList()
      setSpaceListStore(
        res.map((item) => {
          return {
            ...item,
            label: item.name,
            value: item.id,
          }
        }) || [],
      )

      // 检查管理权限
      try {
        const permissionResult = await checkManagePermission()
        setHasManagePermission(permissionResult)
      } catch (error) {
        setHasManagePermission(false)
      }

      // 无界预加载子应用
      try {
        // 预加载 n8n 工作流应用（使用基础 URL，实际使用时 URL 会动态更新）
        preloadApp({
          name: 'n8n',
          url: process.env.WORKFLOW_URL,
          sync: true,
          exec: true,
          degrade: true,
        })
      } catch (error) {
        console.warn('无界预加载失败:', error)
      }
    } catch (error) {
      console.error(error)
    } finally {
    }
  }, [])
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  )
}

export default App
