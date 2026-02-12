import AgentFilter from '../AgentFilter'
import AgentList from '../AgentList'
import agentCss from "../../index.less"
const AgentSquare = (props) => {
  return (
    <div className={agentCss.body}>
      {/* 搜索条件 */}
      <AgentFilter />
      {/* Agent 列表 */}
      <AgentList {...props} />
    </div>
  )
}

export default AgentSquare
