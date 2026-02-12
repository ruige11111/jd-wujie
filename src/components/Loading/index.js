import React from 'react'
import { Loading as JDesignLoading } from '@jd/jdesign-react'
import css from './index.less'

const Loading = (props) => {
  const { loading, text } = props
  return loading ? (
    <div className={css.loading}>
      <div className={css.content}>
        <JDesignLoading spinning={loading} size="large" />
        {text && <div className={css.text}>{text}</div>}
      </div>
    </div>
  ) : null
}

export default React.memo(Loading)
