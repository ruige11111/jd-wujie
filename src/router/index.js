import ErrorBoundary from '@/components/ErrorBoundary/index.js'
import Layout from '@/layout/index.js'
import AgentDetail from '@/pages/Work/Agent/components/AgentDetail/index.js'
// 评估标注同步导入，避免切回时懒加载 chunk 依赖丢失导致 "reading 'call'" 报错
import Evaluation from '@/pages/Work/Evaluation/index.js'
import { Spin } from 'antd'
import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'

// 简单的权限检查组件，当 required 为 null 时直接返回 children
const RequirePermission = ({ children, required }) => {
  if (required === null) {
    return <>{children}</>
  }
  return <>{children}</>
}

const Home = lazy(() => import('@/pages/Home/index.js'))
const Work = lazy(() => import('@/pages/Work/index.js'))
const Space = lazy(() => import('@/pages/Space/index.js'))

const AppDev = lazy(() => import('@/pages/Work/AppDev/index.js'))
const Agent = lazy(() => import('@/pages/Work/Agent/index.js'))
const WorkHome = lazy(() => import('@/pages/Work/Home/index.js'))
const Workflow = lazy(() => import('@/pages/Work/Workflow/index.js'))
const WorkflowNew = lazy(() => import('@/pages/Work/Workflow/New.js'))
const WorkflowCreate = lazy(() => import('@/pages/Work/Workflow/Create/index.js'))
const Knowledge = lazy(() => import('@/pages/Work/Knowledge/index.js'))
const MCP = lazy(() => import('@/pages/Work/MCP/index.js'))
const Register = lazy(() => import('@/pages/Register/index.js'))
const AgentRegister = lazy(() => import('@/pages/Work/Agent/components/AgentRegister/index.js'))
const Detail = lazy(() => import('@/pages/Home/Detail/index'))
const CallRelation = lazy(() => import('@/pages/Work/Agent/CallRelation/index.js'))
const TeamSpaceManagement = lazy(() => import('@/pages/Work/TeamSpace/index.js'))
const WorkflowTemplate = lazy(() => import('@/pages/Work/WorkflowTemplate/index.js'))
const WorkflowTemplateDetail = lazy(() => import('@/pages/Work/WorkflowTemplate/Detail.js'))
const NotFound = lazy(() => import('@/pages/NotFound/index.js'))
const ModelManagement = lazy(() => import('@/pages/BackgroundManagement/Model/index.js'))
const MCPManagement = lazy(() => import('@/pages/BackgroundManagement/MCP/index.js'))
const ModelSquare = lazy(() => import('@/pages/ComponentPreparation/ModelSquare/index.js'))
const GrayscaleList = lazy(() => import('@/pages/Grayscale/index.js'))
const Demo = lazy(() => import('@/pages/Demo/index.js'))
// const Evaluation = lazy(() => import('@/pages/Work/Evaluation/index.js'))
const SuspenseWrapper = ({ component: Component }) => (
  <ErrorBoundary>
    <Suspense
      fallback={
        <div style={{ padding: '50px', textAlign: 'center' }}>
          <Spin size="large" />
        </div>
      }
    >
      <Component />
    </Suspense>
  </ErrorBoundary>
)
const routes = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/work/home" replace />,
        // children: [{
        //   path: 'detail/:id',
        //   element: <SuspenseWrapper component={Detail} />,
        // }],
      },
      {
        path: 'detail/:id',
        element: <SuspenseWrapper component={Detail} />,
      },
      {
        path: 'index',
        element: <SuspenseWrapper component={Home} />,
      },
      {
        path: 'grayscale',
        element: <SuspenseWrapper component={GrayscaleList} />,
      },
      {
        path: 'work',
        element: <Work />,
        children: [
          {
            path: 'home',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={WorkHome} />
              </RequirePermission>
            ),
            handle: { name: 'home', fatherName: 'work' },
          },
          {
            path: 'workflow/new',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={WorkflowNew} />
              </RequirePermission>
            ),
            handle: { name: 'workflowNew', fatherName: 'work' },
          },
          {
            path: 'workflow/create',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={WorkflowCreate} />
              </RequirePermission>
            ),
            handle: { name: 'workflowCreate', fatherName: 'work' },
          },
          {
            path: 'workflow',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={Workflow} />
              </RequirePermission>
            ),
            handle: { name: 'workflow', fatherName: 'work' },
          },
          {
            path: 'agent',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={Agent} />
              </RequirePermission>
            ),
            handle: { name: 'agent', fatherName: 'work' },
          },
          {
            path: 'agent/detail/:id',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={AgentDetail} />
              </RequirePermission>
            ),
            handle: { name: 'agent', fatherName: 'work' },
          },
          {
            path: 'agent/edit/:id?',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={AgentRegister} />
              </RequirePermission>
            ),
            handle: { name: 'agent', fatherName: 'work' },
          },
          {
            path: 'space/:spaceId',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={Space} />
              </RequirePermission>
            ),
            handle: { name: 'space' },
          },
          {
            path: 'appDev',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={AppDev} />
              </RequirePermission>
            ),
          },
          {
            path: 'callRelation/:id',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={CallRelation} />
              </RequirePermission>
            ),
            handle: { name: 'agent', fatherName: 'work' },
          },
          {
            path: 'teamSpace',
            element: <SuspenseWrapper component={TeamSpaceManagement} />,
            handle: { name: 'teamSpace', fatherName: 'manage' },
          },
          {
            path: 'workflowTemplate',
            element: <SuspenseWrapper component={WorkflowTemplate} />,
            handle: { name: 'workflowTemplate', fatherName: 'manage' },
          },
          {
            path: 'workflowTemplate/detail/:id',
            element: <SuspenseWrapper component={WorkflowTemplateDetail} />,
            handle: { name: 'workflowTemplateDetail', fatherName: 'manage' },
          },
          {
            path: 'kb',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={Knowledge} />
              </RequirePermission>
            ),
            handle: { name: 'kb', fatherName: 'component' },
          },
          {
            path: 'mcp',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={MCP} />
              </RequirePermission>
            ),
            handle: { name: 'mcp', fatherName: 'component' },
          },
          {
            path: 'grayscale',
            element: <SuspenseWrapper component={GrayscaleList} />,
          },
          {
            path: 'eval',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={Evaluation} />
              </RequirePermission>
            ),
            handle: { name: 'eval', fatherName: 'component' },
          },
          // {
          //   path: 'evaluation',
          //   element: <SuspenseWrapper component={Evaluation} />,
          // },
        ],
      },
      {
        path: 'preparation',
        element: <Work />,
        children: [
          {
            path: 'square',
            element: <SuspenseWrapper component={ModelSquare} />,
          },
        ],
      },
      {
        path: 'backgroundManagement',
        element: <Work />,
        children: [
          {
            path: 'model',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={ModelManagement} />
              </RequirePermission>
            ),
          },
          {
            path: 'mcp',
            element: (
              <RequirePermission required={null}>
                <SuspenseWrapper component={MCPManagement} />
              </RequirePermission>
            ),
          },
        ],
      },
      {
        path: 'register',
        element: <SuspenseWrapper component={Register} />,
      },
      {
        path: 'demo',
        element: <SuspenseWrapper component={Demo} />,
      },
      // 处理 /kb/* 路径，重定向到 /work/kb (知识库微前端子应用的路由)
      {
        path: 'kb/*',
        element: <Navigate to="/work/kb" replace />,
      },
      {
        path: '404',
        element: <SuspenseWrapper component={NotFound} />,
      },
      {
        path: '*',
        element: <Navigate to="/404" replace />,
      },
    ],
  },
])

export default routes
