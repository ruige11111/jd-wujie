import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function MicroAppContainer({ appConfig }) {
  /*
  const location = useLocation();
  useEffect(() => {
    const handleRouteChange = () => {
      // 通知微应用路由变化
      window.dispatchEvent(
        new CustomEvent(`[qiankun]${appConfig.name}-route-change`, {
          detail: { pathname: location.pathname }
        })
      );
    };

    handleRouteChange();
  }, [location, appConfig.name]);
  */
  return (
    <div 
      // id={`${appConfig.name}-container`}
      // data-micro-app={appConfig.name}
    />
  );
}