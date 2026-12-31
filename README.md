# 力特海静态展示版

这是力特海完整业务版的静态展示版本。它使用公开内容快照生成 HTML、CSS、JavaScript 和图片，可以直接部署到 Cloudflare Pages 或 Workers Static Assets。

## 构建

```sh
npm run build
npm run preview
```

本地预览地址为 `http://localhost:4173`。构建输出位于 `dist/`。Cloudflare Pages 使用以下设置即可部署：

- Build command `npm run build`
- Build output directory `dist`
- Root directory `static-site`

## 更新公开内容

在业务版项目根目录运行：

```sh
node --import tsx scripts/export-static-content.ts
cd static-site
npm run build
```

快照只包含已发布产品、行业方案、技术文章、公司页面和站点公开设置。客户账户、密码、会话、咨询记录、后台日志和 SQLite 数据库不会进入静态仓库。

## 与完整业务版的关系

- 业务版位于项目根目录，保留注册、咨询、客户门户和管理后台。
- 静态版位于 `static-site/`，只负责公开展示和浏览器端搜索筛选。
- 静态版的登录、注册、客户门户、后台和咨询提交页面会明确提示当前为展示版。
- 静态版修改内容需要重新导出快照并重新构建。
