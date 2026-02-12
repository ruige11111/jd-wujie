import { ReactComponent as BracketLeftIcon } from "@/assets/work/bracket-left.svg"
import { ReactComponent as BracketRightIcon } from "@/assets/work/bracket-right.svg"
import BannerImg from "@/assets/work/banner.png"
import styles from './index.less'
import TemplateList from "../List"
/**
 * 页面主体：官方工作流模板展示
 */

/**
 * 顶部横幅：只做“展示图片”这一件事
 * 独立成组件后，后续若需加懒加载、错误占位、替换背景色，都可在此收口
 */
const Banner = () => (
  <div className={styles.banner}>
    {/* alt 留空：装饰性图片，无需朗读 */}
    <img src={BannerImg} alt='' />
  </div>
);

/**
 * 标题区：左括号 + 文字 + 右括号
 * 把“拼接标题”做成独立组件，避免 Content 里出现“结构+样式”混杂
 */
const OfficialTitle = () => (
  <div className={styles.title}>
    <BracketLeftIcon />
    <span>官方工作流模版</span>
    <BracketRightIcon />
  </div>
);

/**
 * 页面主体：负责“搭架子”，不再关心细节实现
 * 顺序：Banner -> 标题 -> 模板列表
 * 保持与原函数完全一致的返回结构，确保上游调用方零感知
 */
const Content = () => (
  <>
    <Banner />
    <div className={styles.content}>
      <OfficialTitle />
      {/* TemplateList 为外部已存在组件，保持原调用即可 */}
      <TemplateList />
    </div>
  </>
);

export default Content;

