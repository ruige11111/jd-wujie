import request from './http'

// 获取首页详情页基础信息接口
export function getDetailBaseInfo(data = {}, params) {
  return request({
    method: 'post',
    functionId: 'aw_agent_query_base',
    data,
    params,
  })
}

// 获取MCP服务配置接口
export function configInfo(data = {}) {
  return request({
    url: '/api/man/server/configInfo',
    method: 'post',
    functionId: 'mcp_man_server_config_info',
    data,
  })
}

// 生成配置接口
export function generalConfig(data = {}) {
  return request({
    url: '/api/man/server/generalConfig',
    method: 'post',
    functionId: 'mcp_man_server_general_config',
    data,
  })
}

// 详情页详细信息接口
export function agentQueryDetail(data = {}, params) {
  return request({
    method: 'post',
    functionId: 'aw_agent_query_detail',
    data,
    params,
  })
}

// 智能体 gent Card 接口
export function agentCardInfo(data = {}, params) {
  return request({
    method: 'post',
    functionId: 'aw_agent_agentCardInfo',
    data,
    params,
  })
}

// 智能体 技能列表接口

export function queryAgentSkills(data = {}, params) {
  return request({
    method: 'post',
    functionId: 'aw_agent_queryAgentSkills',
    data,
    params,
  })
}

// 应用类型 jdons应用 接口
export function agentAuthorizationJdosList(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_authorization_jdos_list',
    data,
  })
}

// 调用申请接口
export function agentAuthorizationApply(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_authorization_apply',
    data,
  })
}
