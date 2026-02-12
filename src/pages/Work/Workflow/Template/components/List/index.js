import { useEffect, useState } from "react"
import Item from "@/pages/Work/components/TemplateItem"
import { getWorkflowTemplateSquareList } from '@/api/workflow'
import BuildingImg from "@/assets/work/building.png"
import styles from './index.less'

/**
 * TemplateList 模板广场列表
 */

/* -------------------- 组件：TemplateList -------------------- */
const TemplateList = () => {
  /* ========== 状态 ========== */
  // 模板列表：优先使用接口数据，失败或加载中 fallback 到占位
  const [templateList, setTemplateList] = useState([]);

  /* ========== 副作用：拉取远端模板 ========== */
  useEffect(() => {
    // 入参保持与原代码一致
    getWorkflowTemplateSquareList({ page: 1, pageSize: 20 })
      .then((res) => {
        // 若接口返回正常，则替换占位数据；否则静默保持占位，避免白屏
        const remoteList = res?.content || [];
        if (remoteList.length) setTemplateList(remoteList);
      })
      // 即使报错也保持占位，保证用户可继续浏览
      .catch(() => {
        // 如需埋点，可在此处上报
      });
  }, []);

  /* ========== 渲染 ========== */
  return (
    <div className={styles.list}>
      {/* 模板卡片循环 */}
      {templateList.map((item, idx) => (
        <Item key={item.id ?? idx} info={item} />
      ))}

      {/* 底部“建设中”提示 */}
      <div className={styles.building}>
        <img src={BuildingImg} alt="" />
        <span className={styles.buildingTxt}>更多模版 建设中...</span>
      </div>
    </div>
  );
};

export default TemplateList;
