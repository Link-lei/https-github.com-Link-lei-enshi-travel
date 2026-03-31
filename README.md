# 恩施旅行研究 H5 静态站点包

## 目录
- `index.html`：主页面
- `style.css`：样式
- `app.js`：滚动进度与悬浮目录逻辑

## 本地预览
在该目录运行：

```bash
python3 -m http.server 8080
```

然后打开：

```text
http://127.0.0.1:8080/
```

## 部署建议
可直接部署到任意静态托管：
- GitHub Pages
- Vercel
- Netlify
- 你的服务器 / 对象存储静态网站

## 微信里打不开 HTML 的原因
微信内置浏览器对本地 `file://` HTML 和部分脚本支持不稳定；建议发布到公网后通过链接访问。
