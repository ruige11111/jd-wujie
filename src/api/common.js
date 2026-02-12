import { request } from './http'

// 登录人erp
export function getlLoginErp() {
  return request({
    functionId: 'dev_man_query_login_erp',
  })
}

// 根据erp获取用户信息，精准查找
export function getUserInfo(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_get_user_base_info',
    data,
  })
}

// 获取当前用户的空间列表
export function getSpaceList(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_user_space_list',
    data,
  })
}

// 根据空间获取对应的工作流项目ID
export function getSpaceProjectId(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_get_space_project_id',
    data,
  })
}

// ik_searchUsers
export function searchUsers(data = {}) {
  return request({
    method: 'post',
    functionId: 'ik_searchUsers',
    data,
  })
}

// 获取当前用户 有权限的jDOS 应用
export function getJdosApp(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_query_jdos_app',
    data,
  })
}

// 设置当前用户最新访问空间
export function setUserLatestSpace(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_man_set_lastest_space',
    data,
  })
}

// 检查是否有管理权限
export function checkManagePermission() {
  return request({
    method: 'post',
    functionId: 'common_is_super_manager',
  })
}

// 获取超级管理员空间列表
export function getSuperManagerSpaceList(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_supermanager_space_list',
    data,
  })
}
