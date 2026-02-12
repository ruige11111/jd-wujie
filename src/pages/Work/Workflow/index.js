import React, { useState } from 'react'
import WorkflowList from './WorkflowList'
import Template from './Template'

const Workflow = () => {
  // 定义工作流数量数组
  const [workflowList, setWorkflowList] = useState([])

  // 当数组长度为0时，显示第一个页面（空状态页面）
  if (workflowList.length === 0) {
    return <Template />
  }

  // 当数组长度大于0时，显示另一个页面
  return <WorkflowList />
}

export default Workflow
