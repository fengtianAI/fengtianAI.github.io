// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-关于我",
    title: "关于我",
    section: "导航",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-发表论文",
          title: "发表论文",
          description: "",
          section: "导航",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-专利",
          title: "专利",
          description: "34 件中国授权发明专利，其中 5 件为第一发明人",
          section: "导航",
          handler: () => {
            window.location.href = "/patents/";
          },
        },{id: "nav-简历",
          title: "简历",
          description: "",
          section: "导航",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{
        id: 'social-email',
        title: 'email',
        section: '社交媒体',
        handler: () => {
          window.open("mailto:%74%61%6F%6A%69%61%6E%72%6F%6E%67%30@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
      id: 'light-theme',
      title: '切换到亮色主题',
      description: '将网站主题切换为亮色',
      section: '主题',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: '切换到暗色主题',
      description: '将网站主题切换为暗色',
      section: '主题',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: '使用系统默认主题',
      description: '将网站主题切换为系统默认',
      section: '主题',
      handler: () => {
        setThemeSetting("system");
      },
    },];
