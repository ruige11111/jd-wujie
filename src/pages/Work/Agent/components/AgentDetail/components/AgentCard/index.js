import React, { useMemo } from 'react'
import { Typography, Empty } from '@jd/jdesign-react'
import { CopyButton } from '@jd/mcp-ui-components'
import { Markdown } from '@jd/mcp-ui-components'

import css from './index.less'

const { Title } = Typography

const AgentCard = (props) => {
  const { data } = props

  const value = useMemo(() => {
    try {
      return JSON.stringify(JSON.parse(data || '{}'), null, 2)
    } catch (error) {
      console.error(error)
      return ''
    }
  }, [data])

  return (
    <div className={css.overview}>
      <div className={css.content}>{value ? <Markdown content={value} /> : <Empty />}</div>
    </div>
  )
}

export default React.memo(AgentCard)
