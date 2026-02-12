export const transportOptions = [
  { label: 'JSONRPC', value: 'JSONRPC' },
  { label: 'GRPC', value: 'GRPC' },
  { label: 'HTTP+JSON', value: 'HTTP+JSON' },
]

export const abilityOptions = [
  { label: 'streaming 流式输出', value: 'capabilitiesStreaming' },
  {
    label: 'pushNotifications 任务历史状态传输（主动推送通知）',
    value: 'capabilitiesStateTransitionHistory',
  },
  {
    label: 'stateTransitionHistory 任务更新信息推送（历史互动信息更新）',
    value: 'capabilitiesPushNotifications',
  },
]

export const ROLE_OPTIONS = [
  // { label: '空间所有者', value: '空间所有者' },
  { label: '管理员', value: 0 },
  { label: '普通成员', value: 1 },
]

export const mapRole = {
  0: '管理员',
  1: '普通成员',
  2: '所有者',
}

export const optionsList = [
  { value: true, label: '是' },
  { value: false, label: '否' },
]

export const squareTabItems = [
  // {
  //   key: 'square',
  //   label: '模型广场',
  // },
  // {
  //   key: 'myModel',
  //   label: '我的模型',
  // },
  // {
  //   key: 'myVoucher',
  //   label: '我的凭证',
  // },
  {
    key: 'square',
    label: '模型广场',
  },
  {
    key: 'myModel',
    label: '模型管理',
  },
]
/**
 * 智能体tab配置
 */
export const agentTabItems = [
  {
    key: 'square',
    label: '智能体广场',
  },
  {
    key: 'myAgent',
    label: '智能体管理',
  },
]

/**
 * 评测tab配置
 */
export const evaluationTabItems = [
  {
    key: 'evaluationSet',
    label: '评测集',
  },
  {
    key: 'evaluationTask',
    label: '评测任务',
  },
  {
    key: 'tags',
    label: '标签管理',
  },
]