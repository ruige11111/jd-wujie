import { request } from './http'
// 查询MCP列表
export function devMCPQuery(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_mcp_query',
    data,
  })
}