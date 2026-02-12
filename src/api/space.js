import { request } from './http'

// 分类管理
export function queryPaginationCatManager(data) {
  return request({
    url: '/api',
    method: 'post',
    functionId: 'mcp_man_cat_man_query',
    data,
  })
}

// 新增分类
export function addMcpServerCat(data) {
  return request({
    url: '/api/man/space/addMcpServerCat',
    method: 'post',
    functionId: 'mcp_man_add_cat',
    data,
  })
}
// 编辑分类
export function updateMcpServerCat(data) {
  return request({
    url: '/api/man/spcae/updateMcpServerCat',
    method: 'post',
    functionId: 'mcp_man_edit_cat',
    data,
  })
}
// 删除分类
export function deleteMcpServerCat(data) {
  return request({
    url: '/api/man/space/deleteMcpServerCat',
    method: 'post',
    functionId: 'mcp_man_del_cat',
    data,
  })
}

// 分类 获取未选择的Server
export function unselectServer(data) {
  return request({
    method: 'post',
    functionId: 'mcp_query_unselect_server_page',
    data,
  })
}

// 删除配置服务
export function deleteCatServer(data) {
  return request({
    method: 'post',
    functionId: 'mcp_cat_delete_mcp_server',
    data,
  })
}

// 获取是否能看到分类管理的权限
export function catPermission(data) {
  return request({
    method: 'post',
    functionId: 'mcp_man_permission_query',
    data,
  })
}

export function createSpace(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_create_space',
    data,
  })
}

export function spaceDetail(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_space_detail_info',
    data,
  })
}

export function spaceDetailEdit(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_space_edit_save',
    data,
  })
}

export function spaceChangeOwner(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_space_change_owner',
    data,
  })
}

export function querySpaceMember(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_query_space_member',
    data,
  })
}

// 添加空间成员
export function addSpaceMember(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_add_space_member',
    data,
  })
}

export function deleteSpaceMember(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_del_space_member',
    data,
  })
}

// 修改空间成员角色
export function editSpaceMember(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_edit_space_member',
    data,
  })
}

// 批量删除 成员
export function batchDeleteSpaceMember(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_del_space_member',
    data,
  })
}
