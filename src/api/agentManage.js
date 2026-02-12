import request from './http'

// 获取空间下已注册的智能体列表
export function querySpacePage(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_query_space_page',
    data,
  })
}

// 我的智能体调用申请记录
export function queryMyApplyList(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_authorization_my_applyList',
    data,
  })
}

// 获取jdos应用列表
export function queryMyJdosList(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_authorization_jdos_list',
    data,
  })
}

// 导入jdos应用
export function importJdosApp(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_import_jdos_app',
    data,
  })
}

// 删除智能体
export function delAgent(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_delAgent',
    data,
  })
}

//智能体上下线
export function onOffAgent(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_onOff',
    data,
  })
}

// 智能体编辑
export function editSaveAgent(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_editSaveAgent',
    data,
  })
}

// 编辑全量信息
export function queryAgentAllInfo(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_queryAgentAllInfo',
    data,
  })
}

// 调用申请删除
export function authorizationDelete(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_authorization_delete',
    data,
  })
}

// 下游调用申请列表
export function authorizationCallList(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_authorization_callList',
    data,
  })
}

// 上游游调用申请列表
export function authorizationCallMeList(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_authorization_callMeList',
    data,
  })
}

// 调整阈值
export function modifyLimitQps(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_modify_limit_qps',
    data,
  })
}
