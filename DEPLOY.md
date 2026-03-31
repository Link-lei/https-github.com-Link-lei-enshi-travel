# GitHub Pages 一步步部署

## 1. 创建仓库
在 GitHub 新建仓库，例如：`enshi-travel`

## 2. 上传文件
把当前目录里的文件上传到仓库根目录：
- `index.html`
- `style.css`
- `app.js`
- `.nojekyll`

## 3. 推送代码
如果你本地有 git：

```bash
./deploy-github-pages.sh . git@github.com:你的用户名/enshi-travel.git
```

## 4. 开启 Pages
进入 GitHub 仓库：
- Settings -> Pages
- Source: Deploy from a branch
- Branch: `main`
- Folder: `/root`

## 5. 访问链接
几分钟后 GitHub 会给你一个类似下面的地址：

```text
https://你的用户名.github.io/enshi-travel/
```
