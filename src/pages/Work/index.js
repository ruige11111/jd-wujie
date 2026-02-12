import styles from './index.less'
import NewSideMenu from './components/SideMenu/index.js'
import { Outlet } from 'react-router-dom'

const Work = () => {
  return (
    <div className={styles['work']}>
      <NewSideMenu />
      {/* <SideMenu /> */}
      <div className={styles['work-wrapper']} id="work-wrapper">
        <Outlet />
      </div>
    </div>
  )
}

export default Work
