import React, { useState, useEffect } from 'react'
import classNames from 'classnames'
import { useNavigate } from 'react-router-dom'
import { Pagination, Tabs, Tooltip, Tag, Empty } from 'antd'
import { useAtom } from 'jotai'
import dayjs from 'dayjs'
import { activeKeyAtom, curPageAtom, spaceTypeAtom } from '@/store/home.js'
import { ProEmpty } from '@jd/jdesign-react-pro'
import { spaceListAtom } from '@/store/common'

import { EyeOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons'
import Loading from '@/components/Loading'
import { commafy } from '@jd/mcp-ui-components'

import css from './index.less'
const Persion = 'https://storage.jd.com/hub-static/images/default-avatar.png'

const tabs = [
  {
    key: 'all',
    label: (
      <span>
        {/* <GlobalOutlined style={{ marginRight: 5 }} /> */}
        全部
      </span>
    ),
    children: null,
  },
  {
    key: 'a2a',
    label: (
      <span>
        {/* <GlobalOutlined style={{ marginRight: 5 }} /> */}
        A2A协议
      </span>
    ),
    children: null,
  },
  {
    key: 'oxygen',
    label: (
      <span>
        {/* <UsbOutlined style={{ marginRight: 5 }} /> */}
        Oxygent协议
      </span>
    ),
    children: null,
  },
]

const List = (props) => {
  const { fetchNextPage, list = [], loading, totalPage } = props

  const [activeKeyStore, setActiveKeyStore] = useAtom(activeKeyAtom)
  const [curPageStore, setCurPageStore] = useAtom(curPageAtom)
  const [pageSize, setPageSize] = useState(window.innerWidth <= 1800 ? 21 : 20)

  const navigate = useNavigate()

  return (
    <div className={css['page-wrapper']}>
      <div className={css['deploy-type']}>
        <span className={css.label}>协议类型：</span>
        <Tabs
          activeKey={activeKeyStore}
          onChange={(key) => {
            setActiveKeyStore(key)
            fetchNextPage({
              page: 1,
              size: 30,
              protocolType: key === 'all' ? undefined : key,
            })
          }}
          items={tabs}
        />
      </div>
      <div className={classNames(css['list-wrapper'], list.length === 0 ? css.itemEmpty : '')}>
        {list.map((ele, index) => {
          return (
            <div
              key={index}
              style={{ cursor: 'pointer' }}
              onClick={(e) => {
                navigate(`/detail/${ele.id}`)
              }}
              className={classNames(css['item'])}
            >
              <div className={css['item-header']}>
                <span className={css['item-header-logo']}>
                  <img src={ele.iconUrl} />
                </span>
                <div className={css['leftWrapper']}>
                  <div className={css['top']}>
                    <h3 className={css['item-header-name']}>
                      <p className={css.serverName}>
                        <Tooltip title={ele.name} placement="topLeft">
                          <span className={css.serverNamespan}>{ele.name}</span>
                        </Tooltip>
                      </p>
                    </h3>

                    <div className={classNames(css['item-header-icons'])}>
                      <div className={classNames(css['item-header-icons-wrapper'])}>
                        {ele.protocolType ? (
                          <span
                            className={classNames(
                              css['item-header-type'],
                              ele.protocolType === 'a2a' ? 'a2a' : css.oxygent,
                            )}
                          >
                            {ele.protocolType === 'a2a' ? 'A2A协议' : 'Oxygent协议'}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                  <div className={css.bottom}>
                    <a
                      href={'timline://chat/?topin=' + ele.contactErps}
                      onClick={(e) => {
                        e.stopPropagation()
                      }}
                    >
                      <span className={classNames(css['user-info'])}>
                        <img src={ele.headImg || Persion} alt="" />
                        {ele.realName || ele.contactErps || '-'}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
              <p className={css['item-desc']}>
                <Tooltip title={ele.description} placement="topLeft">
                  <span className={css['item-desc-con']}>{ele.description}</span>
                </Tooltip>
              </p>
              <div className={css['item-tags']}>
                {ele.agentTags?.split(new RegExp(',|，')).map((ele, index) => {
                  return <Tag key={index}>{ele}</Tag>
                })}
              </div>
              <div className={css['item-footer']}>
                <p className={css['item-footer-visits']}>
                  {/* <SettingOutlined />
              {commafy(ele.browseNum || 0)}
              <UserOutlined style={{ marginLeft: 5 }} />
              {commafy(ele.browseNum || 0)} */}
                  <EyeOutlined style={{ marginLeft: 5 }} />
                  {commafy(ele.visitNum || 0)}
                </p>
                <span className={css['item-footer-time']}>
                  {dayjs(ele.createTime).format('YYYY-MM-DD HH:mm:ss')}
                </span>
              </div>
            </div>
          )
          // </Link>
        })}
        {list.length === 0 && !loading ? (
          <div className={css.noData}>
            {/* <Empty /> */}
            <ProEmpty description="暂无数据" />
          </div>
        ) : null}
        <Loading loading={loading} />
      </div>
      <div className={css['pagination-wrapper']}>
        <Pagination
          onChange={(page, size) => {
            setPageSize(size)
            if (size !== pageSize) {
              page = 1
            }
            setCurPageStore(page)
            fetchNextPage({
              page: page,
              pageSize: size,
            })
          }}
          showSizeChanger={false}
          pageSize={pageSize}
          current={curPageStore}
          total={totalPage}
          showTotal={(total) => `共 ${total} 条`}
        />
      </div>
    </div>
  )
}

export default React.memo(List)
