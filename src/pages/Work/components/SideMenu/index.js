import { Layout, Popover, Tooltip, message } from '@jd/jdesign-react'
import { useEffect, useState, useRef } from 'react'
import css from './index.less'
import { ReactComponent as Fold } from '@/assets/fold.svg'
import { ReactComponent as MCPIcon } from '@/assets/mcp.svg'
import { ReactComponent as AgentIcon } from '@/assets/agent.svg'
import { ReactComponent as ThinkIcon } from '@/assets/think.svg'
import logoImage from '@/assets/Oxygen Dev.png'
import TeamSpace from '@/pages/Space/components/TeamSpace'
import { setUserLatestSpace } from '@/api/common'
import {
  hasManagePermissionAtom,
  selectedSpaceAtom,
  spaceListAtom,
  userInfoAtom,
  collapsedAtom,
} from '@/store/common.js'
import Icon, {
  AngleDownOutlined,
  BookOpenOutlined,
  BookOutlined,
  ChartGanttOutlined,
  CodeOutlined,
  ExchangeVOutlined,
  HomeOutlined,
  MenuDatacenterOutlined,
  MultidimensionOutlined,
  PlusOutlined,
  QuestionCircleOutlined,
  RobotOutlined,
  UpOutlined,
  DownOutlined,
  SettingOutlined,
  CheckOutlined,
  ClusterOutlined,
  MenuAbOutlined
} from '@jd/jdesign-icons-react'
import classNames from 'classnames'
import { useAtom } from 'jotai'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import ContentIcon from '@/assets/content.svg'
import Frame1Icon from '@/assets/Frame1.svg'
import { ReactComponent as ChartGantt } from '@/assets/chartGantt.svg'
import { ReactComponent as MultidimensionalIcon } from '@/assets/multidimension.svg'
import { ReactComponent as SettingIcon } from '@/assets/settingIcon.svg'
import { ReactComponent as ExchangeIcon } from '@/assets/exchangeIcon.svg'
// import { ErpCard } from '@jd/jdesign-react-pro'

import DefaultAvatar from '@/components/DefaultAvatar'

const { Sider } = Layout

const MenuItem = ({ item, onCollapsed }) => {
  const location = useLocation()
  const [active, setActive] = useState(false)
  useEffect(() => {
    const pathname = location.pathname
    // 注意 进入导航列表时，如果当前路径是导航列表的子路径，则需要高亮
    if (item.url && pathname?.match(item.url)) {
      setActive(true)
    } else {
      setActive(false)
    }
    return () => { }
  }, [location.pathname, item.url])
  const navigate = useNavigate()
  const handleGoPage = () => {
    if (!item.noJump) {
      // 评估标注等子应用：每次点击整体刷新页面，使 micro-app 重新挂载
      if (item.resetSubAppOnClick) {
        // window.location.href = item.url
        navigate(item.url, { state: { subAppHome: Date.now() }, replace: true })
      } else {
        navigate(item.url)
      }
    }
  }
  return (
    <>
      <div
        onClick={handleGoPage}
        className={classNames([css.menuItemLabel, { [css.menuItemActive]: active }])}
      >
        {item.component}
        {!item.component && item.icon && (
          <Tooltip trigger={item.tooltip ? 'hover' : ''} title={item.label} placement="right">
            <Icon component={item.icon} className={css.menuItemLabelIcon} />
          </Tooltip>
        )}
        {!item.component && <div className={css.menuLabel}>{item.label}</div>}
      </div>
      {item.line && <div className={css.line}></div>}
    </>
  )
}

const MenuGroup = ({ group }) => {
  const [collapsed, setCollapsed] = useState(false)
  const handleClick = () => {
    group.isCollapsed !== false && setCollapsed(!collapsed)
  }

  return (
    <>
      <div>
        <div className={css.groupLabel} onClick={handleClick}>
          <span>{group.label}</span>
          {group.isCollapsed !== false && (collapsed ? <DownOutlined /> : <UpOutlined />)}
        </div>
        <div className={classNames(css.groupListCollapsed, collapsed && css.groupListHide)}>
          {group.children.map((item) => (
            <MenuItem onCollapsed={() => setCollapsed(true)} key={item.key} item={item} />
          ))}
        </div>
      </div>
      {group.line && <div className={css.line}></div>}
    </>
  )
}

const Menus = ({ items }) => {
  return (
    <div className={css.menus}>
      {items.map((item) => {
        if (item.children) {
          return <MenuGroup key={item.key} group={item} />
        }
        return <MenuItem key={item.key} item={item} />
      })}
    </div>
  )
}

const NewSideMenu = () => {
  const [collapsed, setCollapsed] = useAtom(collapsedAtom)
  const [userInfo] = useAtom(userInfoAtom)
  const [hasManagePermission] = useAtom(hasManagePermissionAtom)
  const [spaceListStore] = useAtom(spaceListAtom)
  const [selectedSpace, setSelectedSpace] = useAtom(selectedSpaceAtom)
  const [open, setOpen] = useState(false)
  const TeamSpaceRef = useRef(null)
  const navigate = useNavigate()
  const { spaceId } = useParams()

  const handleSpaceChange = (item) => {
    navigate('/work/home')
    setSelectedSpace(item)
    setUserLatestSpace({ spaceId: item.value })
    // 注意 type=0 个人空间type=1 是团队空间
    message.success(`已切换至${item.label}${item.type === 0 ? '' : '空间'}`)
    setOpen(false)
  }
  const handleSpaceSetting = (item) => {
    setSelectedSpace(item)
    setUserLatestSpace({ spaceId: item.value })
    navigate(`/work/space/${item.value}`)
    setOpen(false)
  }

  const spacePopoverContent = () => (
    <div className={css.spacePopover}>
      <div className={css.spaceListContainer}>
        {spaceListStore.map((item) => (
          <div
            key={item.id}
            className={classNames([
              css.spaceDropdownItem,
              { [css.activeSpace]: selectedSpace?.id === item.id },
            ])}
            onClick={() => handleSpaceChange(item)}
          >
            <div className={css.spaceItemContent}>
              {item.icon ? (
                <img className={css.avatar} src={item.icon} alt={item.label} />
              ) : (
                <img
                  className={css.avatar}
                  src={item.type === 0 ? ContentIcon : Frame1Icon}
                  alt={item.label}
                />
              )}
              <span className={css.spaceItemName}>{item.label}</span>
              {selectedSpace?.id === item.id ? <span className={css.tick}></span> : null}
            </div>
            {/* <span
              className={css.spaceItemSetting}
              onClick={(e) => {
                e.stopPropagation()
                handleSpaceSetting(item)
              }}
            >
              <SettingOutlined />
            </span> */}
          </div>
        ))}
      </div>
      <div
        className={css.createTeamButton}
        onClick={(e) => {
          e.stopPropagation()
          TeamSpaceRef.current.changeOpen(true)
          setOpen(false)
        }}
      >
        <PlusOutlined />
        创建新团队
      </div>
    </div>
  )

  const SpacePopover = () => {
    const popoverContent = (
      <Popover
        content={spacePopoverContent}
        overlayClassName={css.sideMenuPopover}
        title={null}
        placement="bottomLeft"
        open={open}
        onOpenChange={setOpen}
        trigger="click"
        showArrow={false}
      >
        {collapsed ? (
          <div className={css.collapsedSpaceIcon}>
            {selectedSpace?.icon ? (
              <img className={css.avatar} src={selectedSpace?.icon} alt={selectedSpace?.label} />
            ) : (
              <img
                className={css.avatar}
                src={selectedSpace?.type === 0 ? ContentIcon : Frame1Icon}
                alt={selectedSpace?.label}
              />
            )}
          </div>
        ) : (
          <div className={css.teamSpaceSection}>
            <div className={css.teamSpaceLeft}>
              <div className={css.teamSpaceIcon}>
                {selectedSpace?.icon ? (
                  <img
                    className={css.avatar}
                    src={selectedSpace?.icon}
                    alt={selectedSpace?.label}
                  />
                ) : (
                  <img
                    className={css.avatar}
                    src={selectedSpace?.type === 0 ? ContentIcon : Frame1Icon}
                    alt={selectedSpace?.label}
                  />
                )}
              </div>
              <span className={css.teamSpaceName}>{selectedSpace?.label}</span>
            </div>
            <div className={css.teamSpaceActions}>
              {selectedSpace?.type !== 0 && (
                <span
                  onClick={(e) => {
                    e.stopPropagation()
                    navigate(`/work/space/${selectedSpace?.id}`)
                  }}
                >
                  <div style={{ color: '#8C8C8C', width: 16, height: 16 }}>
                    {/* <SettingOutlined /> */}
                    <SettingIcon />
                  </div>
                </span>
              )}
              <span
                onClick={(e) => {
                  e.stopPropagation()
                  setOpen(true)
                }}
              >
                <div style={{ color: '#8C8C8C', width: 16, height: 16 }}>
                  {/* <ExchangeVOutlined /> */}
                  <ExchangeIcon />
                </div>
              </span>
            </div>
          </div>
        )}
      </Popover>
    )
    return popoverContent
  }

  const menuItems = [
    {
      key: 'homePage',
      icon: HomeOutlined,
      label: '首页',
      url: '/work/home',
      tooltip: collapsed,
    },
    {
      key: 'space',
      component: <SpacePopover />,
      noJump: true,
      line: true,
    },
    {
      key: 'integratedDev',
      label: '集成开发',
      children: [
        {
          key: 'workflow',
          icon: MultidimensionalIcon,
          url: '/work/workflow/new',
          label: '工作流',
          tooltip: collapsed,
        },
      ],
      line: collapsed,
    },
    {
      key: 'component',
      label: '组件管理',
      children: [
        {
          key: 'modelSquare',
          icon: ThinkIcon,
          url: '/preparation/square',
          label: '模型',
          tooltip: collapsed,
        },
        {
          key: 'mcp',
          icon: ChartGantt,
          url: '/work/mcp',
          label: 'MCP',
          tooltip: collapsed,
        },
        {
          key: 'knowledge',
          icon: BookOpenOutlined,
          url: '/work/kb',
          label: '知识库',
          tooltip: collapsed,
        },
        {
          key: 'agent',
          icon: AgentIcon,
          url: '/work/agent',
          label: '智能体',
          tooltip: collapsed,
        },
      ],
      line: collapsed && hasManagePermission,
    },
    {
      key: 'operations',
      label: '应用运维',
      // 跟产品确认需要加折叠
      // isCollapsed: false,
      children: [
        {
          key: 'grayscale',
          icon: ClusterOutlined,
          url: "/work/grayscale",
          label: '灰度策略',
          tooltip: collapsed,
        },
      ],
      line: collapsed,
    },
    ...(selectedSpace?.type === 1
      ? [
          {
            key: 'assessment',
            label: '评测管理',
            children: [
              {
                key: 'evaluationTask',
                icon: MenuAbOutlined,
                url: '/work/eval',
                label: '评估标注',
                tooltip: collapsed,
                resetSubAppOnClick: true,
              },
            ],
            line: collapsed,
          },
        ]
      : []),
    ...(hasManagePermission
      ? [
        {
          key: 'config',
          label: '系统配置',
          // 跟产品确认需要加折叠
          // isCollapsed: false,
          children: [
            {
              key: 'modelManage',
              icon: CodeOutlined,
              url: '/backgroundManagement/model',
              label: '模型配置',
              tooltip: collapsed,
            },
            // {
            //   key: 'mcpManage',
            //   icon: MCPIcon,
            //   url: '/backgroundManagement/mcp',
            //   label: 'MCP配置',
            //   tooltip: collapsed,
            // },
            {
              key: 'teamSpace',
              icon: MenuDatacenterOutlined,
              url: '/work/teamSpace',
              label: '空间配置',
              tooltip: collapsed,
            },
            {
              key: 'workflowTemplate',
              icon: BookOutlined,
              url: '/work/workflowTemplate',
              label: '工作流配置',
              tooltip: collapsed,
            },
          ],
        },
      ]
      : []),
  ]

  const handleLogoutClick = () => {
    const ssoBaseUrl = process.env.SSO_BASE_URL
    window.location.href = `${ssoBaseUrl}/sso/login?redirect_uri=${window.location.href}`
  }
  const userPopoverContent = (
    <div className={css.userPopover}>
      <div className={css.userPopoverHeader}>
        {userInfo?.headImg ? (
          <img src={userInfo?.headImg} alt="用户头像" />
        ) : (
          <DefaultAvatar size={{ width: 48, height: 48 }} userName={userInfo?.realName} />
        )}
        <div className={css.userPopoverInfo}>
          <p className={css.userRealName}>{userInfo?.realName}</p>
          <p className={css.userNameText}>{userInfo?.userName}</p>
        </div>
      </div>
      <div onClick={handleLogoutClick} className={css.logoutButton}>
        <span>退出登录</span>
      </div>
    </div>
  )

  const handleHelpClick = () => {
    window.open('https://joyspace.jd.com/teams/n3vkCkmWi2Uvv4FUZYzKe/root', '_blank')
  }

  const handleFeedbackClick = () => {
    window.open('timline://chat/?topin=10223380655&type=2', '_blank')
  }

  const helpPopoverContent = (
    <div className={css.helpContent}>
      <div onClick={handleHelpClick}>
        <span>帮助文档</span>
      </div>
      <div onClick={handleFeedbackClick}>
        <span>问题反馈</span>
      </div>
    </div>
  )

  useEffect(() => {
    if (!selectedSpace) {
      setSelectedSpace(spaceListStore.find((item) => item.id == spaceId) || spaceListStore[0])
    }
  }, [spaceListStore])

  return (
    <Sider
      className={classNames([css.sider, { [css.collapsed]: collapsed }])}
      collapsible={false}
      collapsed={collapsed}
      width={200}
      collapsedWidth={52}
    >
      <div className={css.header}>
        {!collapsed && (
          <div className={css.logo}>
            <img src={logoImage} alt="Oxygen Dev" />
          </div>
        )}
        <div className={css.foldContainer} onClick={() => setCollapsed(!collapsed)}>
          <Fold className={css.fold} />
        </div>
      </div>
      <div className={css.content}>
        <Menus items={menuItems} />
      </div>
      {collapsed && (
        <div className={css.helpIcon}>
          <Popover content={helpPopoverContent} title={null} placement="topLeft">
            <QuestionCircleOutlined />
          </Popover>
        </div>
      )}
      <div className={css.footer}>
        <div className={css.userInfo}>
          <Popover
            content={userPopoverContent}
            title={null}
            overlayClassName={css.sideMenuPopover}
            placement="topLeft"
          >
            {userInfo?.headImg ? (
              <img src={userInfo?.headImg} alt="用户头像" />
            ) : (
              <DefaultAvatar userName={userInfo.realName} />
            )}
            {!collapsed && (
              <>
                <span className={css.userName}>{userInfo?.realName}</span>
                <AngleDownOutlined />
              </>
            )}
          </Popover>
        </div>
        {!collapsed && (
          <div className={css.helpIcon}>
            <Popover content={helpPopoverContent} title={null}>
              <QuestionCircleOutlined />
            </Popover>
          </div>
        )}
      </div>
      <TeamSpace ref={TeamSpaceRef} />
    </Sider>
  )
}
export default NewSideMenu
