import css from './index.less'
import QuickStart from './components/QuickStart'
import BestPractice from './components/BestPractice'
/**
 * 首页组件
 * 职责：纯展示型组件，负责渲染“快速开始”与“最佳实践”两大板块
 */
const HomePage = () => {
  return (
    <div className={css.pageWrapper}>
      {/* 快速开始 */}
      <QuickStart />

      {/* 最佳实践 */}
      <BestPractice />
    </div>
  );
};

export default HomePage;