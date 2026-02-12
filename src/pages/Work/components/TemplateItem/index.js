import css from './index.less'
import { ArrowRightOutlined } from '@ant-design/icons'
import classNames from 'classnames'
import { setWorkflowTemplateCreatewf } from '@/api/workflow'
import { selectedSpaceAtom } from '@/store/common'
import { useAtom } from 'jotai'
import { useNavigate } from 'react-router-dom'
import { ReactComponent as ActiveIcon } from '@/assets/work-home/active.svg'

/**
 * Tags 组件
 */

/**
 * 将"逗号分隔字符串"解析为字符串数组
 * @param {string} raw - 原始输入，可能为空串或 undefined
 * @returns {string[]} 过滤掉空标签后的数组
 */
const parseTags = (raw) => {
  if (!raw) return [] // 防御：null / undefined / ''
  return raw
    .split(',') // 按逗号拆分
    .map((s) => s.trim()) // 去掉首尾空格，避免"a, b"产生 ' b'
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

  // 当前选中的空间，用于"做同款"时携带空间 ID
  const [selectedSpace] = useAtom(selectedSpaceAtom)

  /**
   * 点击"做同款"
   * 将当前模板 ID 与空间 ID 写入全局状态，触发后续创建流程
   */
  const handleClickCreate = () => {
    setWorkflowTemplateCreatewf({
      templateId: info.id,
      spaceId: selectedSpace.id,
    }).then((data) => {
      console.log(data)
      navigate(`/work/workflow/create?workflowId=${data.workflowId || data.id}`)
    })
  }

  /**
   * 点击"看详情"
   * 跳转到模板详情页，路由参数保持与原代码一致
   */
  const handleClickDetail = () => {
    // 原代码硬编码 `:id` 属于笔误，这里保持功能不变，仅做跳转
    navigate(`/work/workflowTemplate/detail/${info.id}`)
  }

  /* **************** 渲染部分：语义化、无嵌套冗余 **************** */
  return (
    <div className={css.item}>
      {/* 标题区 */}
      <h3 className={css.title}>{info.name}</h3>

      {/* 封面图 */}
      <div className={css.pic}>
        <img src={info.picUrl} alt={info.name} />
      </div>

      {/* 描述区：标签 + 简介 */}
      <div className={css.buttom}>
        <div className={css.tags}>
          <Tags data={info.tags} />
        </div>
        <p className={css.desc}>{info.shortDes}</p>
      </div>

      {/* 操作区：做同款 | 看详情 */}
      <div className={classNames(css.buttom, css.option)}>
        <div className={css.optItem}>
          {/* 做同款 */}
          {/* <div className={css.activeIcon}>
            <ActiveIcon />
          </div>
          <div className={css.navigateButton} onClick={handleClickCreate}>
          </div> */}
          <div
            className={css.navigateButton}
            onClick={handleClickCreate}
          >
            做同款
            {/* <RightOutlined /> */}
            {/* <div className={css.rightIcon}>
              <ArrowRightOutlined />
            </div> */}
          </div>
        </div>
        <div className={css.line} />
        <div className={css.optItem} style={{ position: 'relative' }}>
          {/* <div className={css.activeIcon}>
            <ActiveIcon />
          </div> */}
          <div
            className={css.navigateButton}
            onClick={handleClickDetail}
          >
            看详情
            {/* <div className={css.rightIcon}>
              <ArrowRightOutlined />
            </div> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Item
