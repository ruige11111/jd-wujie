import React from 'react';
import { Avatar, Button, Popover } from '@jd/jdesign-react'
import UserInfoPopover from '../UserInfoPopover/index.js'
import css from './index.less'

function UserInfoList({
  list,
  className
}) {
  return <div className={className}>
    <Avatar.Group maxPopoverTrigger='click' maxCount={4} maxStyle={{ color: '#fff', backgroundColor: '#D0D1D6' }} size="mini">
      {
        list.slice(0, 3).map((info, index) => {
          return <UserInfoPopover key={index} info={info} only={list.length === 1}  list={list}/>
        })
      }
      {list.length > 3 && <Popover overlayClassName={css.overlayClassName} title='负责人' content={<div className={css.userList}>
        {
          list.map((info, index) => {
            return <UserInfoPopover key={index} info={info} only={true} list={list}/>
          })
        }
      </div>}>
        <Button key={-1} className={css.more}>
          +{list.length - 3}
        </Button></Popover>}
    </Avatar.Group>

  </div>
}

export default React.memo(UserInfoList);