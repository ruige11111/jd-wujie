import iconConfig from '@/assets/n8n-icon/config.json'
import css from './index.less'
import { Tooltip } from '@jd/jdesign-react'
const BaseUrl =  process.env.WORKFLOW_URL;

// 单个节点图标渲染
const NodeIcon = ({ icon }) => {
  const iconConfigItem = iconConfig[icon]
  if (!iconConfigItem) return null
  const iconPath =
    (iconConfigItem && typeof iconConfigItem === 'object' ? iconConfigItem.light : iconConfigItem) ||
    ''
  
  // file: 前缀，渲染为图片
  if (iconPath && iconPath.startsWith('file:')) {
    return (
      <div className={css.iconTag}>
        <img src={`${BaseUrl}${iconPath.replace('file:', '')}`} alt="" />
      </div>
    )
  }

  // fa: 前缀，渲染为 FontAwesome 图标，例如 fa:file-archive
  if (iconPath && iconPath.startsWith('fa:')) {
    const faIconName = iconPath.slice(3) // 去掉 'fa:'，得到 file-archive 这种
    // 使用 solid 套件，如需其他风格可按需调整
    const faClass = `fa-solid fa-${faIconName}`
    return (
      <div className={css.iconTag}>
        <i className={faClass} aria-hidden="true" />
      </div>
    )
  }

  return null
}
const NodeIcons = ({ icons = [] }) => {
  console.log(icons)
  const visibleIcons = icons.slice(0, 15)
  const restIcons = icons.slice(15)

  return (
    <div className={css.iconTags}>
      {visibleIcons.map((icon) => (
        <div key={icon}>
          <NodeIcon icon={icon} />
        </div>
      ))}
      {restIcons.length > 0 && (
        <Tooltip
          placement="topRight"
          title={
            <div className={css.iconTagsPopover}>
              {restIcons.map((icon) => (
                <div key={icon}>
                  <NodeIcon icon={icon} />
                </div>
              ))}
            </div>
          }
        >
          <div className={css.iconTagText}>+{restIcons.length}</div>
        </Tooltip>
      )}
    </div>
  )
}
export default NodeIcons
