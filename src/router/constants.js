import { registerMicroApps, start, loadMicroApp } from 'qiankun';
export const Knowledge_MICRO_APPS = {
  knowledgeManage: {
    name: 'kb-knowledge',
    // entry: process.env.REACT_APP_SUB_APP1_URL || '//mcp-man.jd.com',
    // entry: 'http://pre-oxygen-kb.jd.com',
    entry: process.env.KB_ENTRY,
    // entry: 'http://pre-oxygen-kb.jd.com/knowledge',
    key: 'knowledge',
    activeRule: '/work/kb/',
    title: '知识库',
  },
};

export const initMicroApps = () => {
  const microApps = Object.values(Knowledge_MICRO_APPS).map(app => ({
    ...app,
    container: '#micro-app-knowledge',
    props: {
      basePath: app.activeRule,
      mainAppApi: {
        navigate: (path) => window.history.pushState(null, '', `${app.activeRule}${path}`),
        getState: () => ({ theme: 'light' })
      }
    }
  }));

  registerMicroApps(microApps);
  start({
    // prefetch: 'all',
    sandbox: {
      strictStyleIsolation: true, 
      experimentalStyleIsolation: false 
    }, 
    debug: true 
  });
};




export const DemandLoadMicroApp = (appConfig, mainAppApi) => {
  const app = {
    ...appConfig,
    container: '#micro-app-knowledge',
    props: {
      mainAppApi, // 包含 globalActions
    },
  };

  return loadMicroApp(app, {
    sandbox: {
      strictStyleIsolation: false,
      experimentalStyleIsolation: false,
    },
  });
};