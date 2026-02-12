import { userInfoAtom } from '@/store/common'
import { useAtom } from 'jotai'
import css from './index.less'
import { Button, Dropdown } from 'antd'
import { UpOutlined, CheckOutlined, RightOutlined, DownOutlined } from '@ant-design/icons'
import { useTheme } from '@/hooks/useTheme'
import { useCallback } from 'react'
import classNames from 'classnames'

// 提取用户信息展示为独立组件
const UserProfile = ({ userInfo }) => {
  if (!userInfo) {
    return null
  }
  return (
    <div className={classNames(css.userInfo, css.bordreBottom)}>
      <div className={css.avatar}>
        <img src={userInfo.headImg || ''} alt="用户头像" />
      </div>
      <div className={css.info}>
        <div className={css.realName}>{userInfo.realName || '未登录用户'}</div>
        <div className={css.erpName}>ERP: {userInfo.userName || ''}</div>
      </div>
    </div>
  )
}

// 提取主题切换为独立组件
const ThemeToggle = () => {
  const { toggleTheme, isDark } = useTheme()

  return (
    <div className={css.theme}>
      <div onClick={() => toggleTheme('dark')}>
        {/* 根据当前主题显示勾选状态 */}
        {isDark && <CheckOutlined />}
      </div>
      <div onClick={() => toggleTheme('light')}>
        {/* 根据当前主题显示勾选状态 */}
        {!isDark && <CheckOutlined />}
      </div>
    </div>
  )
}

// 提取用户菜单为独立组件
const UserMenu = ({ userInfo }) => {
  // 语义化事件处理函数命名
  const handleRoleManagementClick = () => {
    // 权限管理逻辑
  }

  const handleLogoutClick = () => {
    if (window.location.href.includes('jdtest.net')) {
      window.location.href = "//ssa.jdtest.net/sso/login?redirect_uri=" + window.location.href;
    } else {
      window.location.href = "//ssa.jd.com/sso/logout?ReturnUrl=" + window.location.href;
    }
    // 退出登录逻辑 
    // window.location.href = "//ssa.jdtest.net/sso/login?redirect_uri=" + window.location.href;
  }

  return (
    <div className={css.user}>
      <UserProfile userInfo={userInfo} />

      {/* 主题切换模块 */}
      <div className={classNames(css.item, css.bordreBottom)}>
        <div>皮肤配置</div>
        <ThemeToggle />
      </div>

      {/* 权限管理模块 */}
      {/* <div onClick={handleRoleManagementClick} className={classNames(css.item, css.bordreBottom)}>
        <div>权限管理</div>
        <div className={css.rightOutlined}><RightOutlined /></div>
      </div> */}

      {/* 退出登录模块 */}
      <div onClick={handleLogoutClick} className={classNames(css.item, css.bordreBottom)}>
        <div>退出登录</div>
      </div>
      <div></div>
    </div>
  )
}

const UserAvatar = ({ headImg, className }) => (
  <div className={classNames([className, css.headImg])}>
    {headImg ? (
      <img src={headImg} alt="用户头像" />
    ) : (
      <div
        style={{ width: '28px', height: '28px', backgroundColor: '#E6E7EB', borderRadius: '50%' }}
      />
    )}
  </div>
)

const Settings = ({ collapsed }) => {
  const [userInfo] = useAtom(userInfoAtom)
  const renderDropdownContent = useCallback(() => <UserMenu userInfo={userInfo} />, [userInfo])
  const UserInfoDropdown = () => (
    <Dropdown key={2} popupRender={renderDropdownContent}>
      <Button
        className={css.realName}
        type="link"
        icon={<DownOutlined />}
        iconPosition="end"
        aria-label="展开用户菜单"
        aria-haspopup="menu"
      >
        {userInfo?.realName || '未登录用户'}
      </Button>
    </Dropdown>
  )

  return (
    <div className={css.siderBottom}>
      {collapsed ? (
        <Dropdown trigger={['click', 'hover']} popupRender={renderDropdownContent}>
          <a onClick={(e) => e.preventDefault()}>
            <UserAvatar headImg={userInfo?.headImg} />
          </a>
        </Dropdown>
      ) : (
        <>
          <UserAvatar headImg={userInfo?.headImg} />
          <UserInfoDropdown />
          <div className={css.iconList}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.99994 0.474004C7.61874 0.116738 8.38114 0.116738 8.99994 0.474004L14.0175 3.37087C14.6363 3.72814 15.0175 4.38839 15.0175 5.10292V10.8967C15.0175 11.6112 14.6363 12.2714 14.0175 12.6287L8.99994 15.5256C8.38114 15.8828 7.61874 15.8828 6.99994 15.5256L1.98242 12.6287C1.36362 12.2714 0.982422 11.6112 0.982422 10.8967V5.10292C0.982422 4.38839 1.36362 3.72814 1.98242 3.37087L6.99994 0.474004ZM8.33328 1.6287C8.12701 1.50962 7.87288 1.50962 7.66661 1.6287L2.64909 4.52557C2.44282 4.64466 2.31576 4.86474 2.31576 5.10292V10.8967C2.31576 11.1348 2.44282 11.3549 2.64909 11.474L7.66661 14.3709C7.87288 14.49 8.12701 14.49 8.33328 14.3709L13.3508 11.474C13.5571 11.3549 13.6841 11.1348 13.6841 10.8967V5.10292C13.6841 4.86474 13.5571 4.64466 13.3508 4.52557L8.33328 1.6287Z"
                fill="#262626"
              />
              <path
                d="M7.99994 5.66645C6.71128 5.66645 5.66661 6.71112 5.66661 7.99979C5.66661 9.28845 6.71128 10.3331 7.99994 10.3331C9.28861 10.3331 10.3333 9.28845 10.3333 7.99979C10.3333 6.71112 9.28861 5.66645 7.99994 5.66645ZM4.33328 7.99979C4.33328 5.97474 5.9749 4.33312 7.99994 4.33312C10.025 4.33312 11.6666 5.97474 11.6666 7.99979C11.6666 10.0248 10.025 11.6665 7.99994 11.6665C5.9749 11.6665 4.33328 10.0248 4.33328 7.99979Z"
                fill="#262626"
              />
            </svg>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.00032 5.00033C7.14497 5.00033 6.66699 5.55669 6.66699 6.00033C6.66699 6.10771 6.57994 6.19477 6.47255 6.19477H5.5281C5.42071 6.19477 5.33366 6.10771 5.33366 6.00033C5.33366 4.60301 6.64654 3.66699 8.00032 3.66699C9.35411 3.66699 10.667 4.60301 10.667 6.00033C10.667 6.66327 10.3406 7.28373 9.79431 7.65931L9.20205 8.06649C8.8671 8.29677 8.66699 8.67719 8.66699 9.08366V9.47255C8.66699 9.59528 8.5675 9.69477 8.44477 9.69477H7.55588C7.43315 9.69477 7.33366 9.59528 7.33366 9.47255V9.08366C7.33366 8.23812 7.74993 7.44679 8.44668 6.96777L9.03894 6.56059C9.22344 6.43375 9.33366 6.22421 9.33366 6.00033C9.33366 5.55669 8.85568 5.00033 8.00032 5.00033Z"
                fill="#262626"
              />
              <path
                d="M8.00051 12.3336C8.46075 12.3336 8.83384 11.9605 8.83384 11.5002C8.83384 11.04 8.46075 10.6669 8.00051 10.6669C7.54027 10.6669 7.16718 11.04 7.16718 11.5002C7.16718 11.9605 7.54027 12.3336 8.00051 12.3336Z"
                fill="#262626"
              />
              <path
                d="M8.00032 15.3337C12.0504 15.3337 15.3337 12.0504 15.3337 8.00032C15.3337 3.95024 12.0504 0.666992 8.00032 0.666992C3.95024 0.666992 0.666992 3.95024 0.666992 8.00032C0.666992 12.0504 3.95024 15.3337 8.00032 15.3337ZM8.00032 14.0003C4.68662 14.0003 2.00033 11.314 2.00033 8.00032C2.00033 4.68662 4.68662 2.00033 8.00032 2.00033C11.314 2.00033 14.0003 4.68662 14.0003 8.00032C14.0003 11.314 11.314 14.0003 8.00032 14.0003Z"
                fill="#262626"
              />
            </svg>
          </div>
        </>
      )}
    </div>
  )
}
export default Settings
