## git操作

### git clone 到自定义文件夹名称

```git
git clone git@coding.jd.com:oc-data/oxygen-web-init.git 自定义文件夹名称
```

### 修改origin地址

```git
git remote set-url origin 你的仓库地址
```

## 本地开发

### 环境准备

- 安装 [Node.js](https://nodejs.org/en)
- 安装 [pnpm](https://pnpm.io/installation)

### 操作步骤

- 安装依赖

```sh
pnpm install
```

- 启动 Dev Server

```sh
pnpm run start
```

## hosts 配置

> 127.0.0.1 oxygenflow-fe.jdtest.net

- 在浏览器访问 http://oxygenflow-fe.jdtest.net:8080

## 注意点

### 1. 路由前缀

根据项目需要， 看是不是需要配置路由前缀，路径如下：

> src/router/index.js

```js
{
  basename: "/xxx",
}
```

### 2. 如果是微前端的子应用

需要设置publicpath

## 补充

### 代码格式

建议安装prettier插件，设置保存时风格自动化
