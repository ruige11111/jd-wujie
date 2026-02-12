import request from './http'

// 首页获取分类列表
export function getCatServerSum(data = {}) {
  return request({
    method: 'get',
    functionId: 'aw_agent_query_category',
    data,
  })
}

// 获取分页搜索接口
export function getSearchServerPage(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_query_page',
    data,
  })
  // return ajax.post(`/api/man/server/searchServerPage?functionId=mcp_search_server_page`,
  //    params)
}

// 首页获取我的空间列表
export function getSearchServerPageMine(data = {}) {
  return request({
    method: 'post',
    functionId: 'mcp_search_server_page_mine',
    data,
  })
}

// 首页注册新智能体图片上传
export function getImgUploadInfo(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_get_upload_info',
    data,
  })
}

export function uploadInfo(data) {
  return request({
    url: '/api/man/common/uploadInfo',
    method: 'post',
    functionId: 'mcp_man_upload_info',
    data,
  })
}

// 首页注册获取入参格式列表
export function getInputContent(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_query_inputContent',
    data,
  })
}

// 首页注册获取出参格式列表
export function getOutputContent(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_query_outputContent',
    data,
  })
}

// 首页注册
export function registerAgent(data = {}) {
  return request({
    method: 'post',
    functionId: 'aw_agent_registerAgent',
    data,
  })
}
