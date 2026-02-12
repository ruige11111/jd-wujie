import css from './index.less'
import { RightOutlined, ArrowRightOutlined } from '@ant-design/icons'
import classNames from 'classnames'
import { setWorkflowTemplateCreatewf } from '@/api/workflow'
import { selectedSpaceAtom } from '@/store/common'
import { useAtom } from 'jotai'
import { useNavigate } from 'react-router-dom'
import { ReactComponent as ActiveIcon } from '@/assets/work-home/active.svg'
import mcpImg from '@/assets/mcpImg.svg'
import { Tooltip,message } from '@jd/jdesign-react'

/**
 * Tags 组件
 */

/**
 * 将“逗号分隔字符串”解析为字符串数组
 * @param {string} raw - 原始输入，可能为空串或 undefined
 * @returns {string[]} 过滤掉空标签后的数组
 */
const parseTags = (raw) => {
  if (!raw) return [] // 防御：null / undefined / ''
  return raw
    .split(',') // 按逗号拆分
    .map((s) => s.trim()) // 去掉首尾空格，避免“a, b”产生 ' b'
    .filter(Boolean) // 去掉空字符串
}

const Tags = ({ data }) => {
  const tagList = parseTags(data) // 解析一次，避免在 JSX 里写复杂表达式

  return (
    <>
      {tagList.map((tagText, index) => (
        <span key={index} className={css.tag}>
          {tagText}
        </span>
      ))}
    </>
  )
}

/**
 * 工作流模板卡片组件
 */

/**
 * 根据模板信息渲染卡片
 * @param {Object} info - 模板元数据
 */
const Item = ({ info }) => {
  const navigate = useNavigate()

  // 当前选中的空间，用于“做同款”时携带空间 ID
  const [selectedSpace] = useAtom(selectedSpaceAtom)

  /**
   * 点击“做同款”
   * 将当前模板 ID 与空间 ID 写入全局状态，触发后续创建流程
   */
  const handleClickCreate = () => {
    message.success('暂无跳转链接,敬请期待')
    // setWorkflowTemplateCreatewf({
    //   templateId: info.id,
    //   spaceId: selectedSpace.id,
    // }).then((data) => {
    //   navigate(`/work/workflow/create?workflowId=${data.workflowId}`)
    // })
  }

  /**
   * 点击卡片跳转到指定URL
   */
  const handleCardClick = () => {
    if (info.url) {
      window.open(info.url, '_blank')
    }else{
      message.success('暂无跳转链接,敬请期待')
    }
  }

  /**
   * 点击图片跳转到指定URL（保持原有功能，但使用info.url）
   */
  const handleImageClick = (e) => {
    e.stopPropagation() // 阻止事件冒泡，避免触发外层的点击事件
    if (info.url) {
      window.open(info.url, '_blank')
    }
  }
  /**
   * 点击"看详情"
   * 跳转到模板详情页，路由参数保持与原代码一致
   */
  const handleClickDetail = () => {
    // 原代码硬编码 `:id` 属于笔误，这里保持功能不变，仅做跳转
    window.open(info.url, '_blank')
    // navigate(`/work/workflowTemplate/detail/${info.id}`)
  }

  /* **************** 渲染部分：语义化、无嵌套冗余 **************** */
  return (
    <div className={css.item} onClick={handleCardClick}>
      {/* 标题区 */}
      <h3 className={css.title}>{info.name}</h3>

      {/* 描述区：标签 + 简介 */}
      <div className={css.buttom}>
        <div className={css.tags}>
          <Tags data={info.tags} />
        </div>
        <Tooltip title={info.shortDes} size="small" placement="bottom">
          <p className={css.desc}>{info.shortDes}</p>
        </Tooltip>
      </div>

      {/* 封面图 */}
      <div className={css.pic} onClick={handleImageClick} style={{ cursor: 'pointer' }}>
        <img src={info.imgUrl} alt="" className={css.backImg} />
      </div>

      {/* 操作区：做同款 | 看详情 */}
      {/* <div className={classNames(css.buttomMcp, css.option)}> */}
        {/* 做同款 */}
        {/* <div className={css.optItem}>
          <div className={css.navigateButton} onClick={handleClickCreate}>
            做同款
          </div>
        </div>
        <div className={css.line} /> */}
        {/* <div className={css.optItem} style={{ position: 'relative' }}>
          <div className={css.navigateButton} onClick={handleClickDetail}>
            看详情
          </div>
        </div> */}
      {/* </div> */}
    </div>
  )
}

export default Item
