# GitHub Pages 部署说明

## 方案 A：发布仓库根目录
把 `index.html`、`style.css`、`app.js` 放到仓库根目录，然后在 GitHub 仓库设置里开启 Pages。

## 方案 B：发布 `docs/` 目录
把这些文件放进 `docs/`，然后在 GitHub Pages 里选择 `Deploy from a branch -> /docs`。

## 建议
- 仓库名可用 `enshi-travel`
- 页面路径可直接是仓库根路径
- 如果资源路径有问题，确保 `index.html` 里使用的是相对路径 `./style.css`、`./app.js`
