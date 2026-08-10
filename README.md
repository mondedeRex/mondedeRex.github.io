# Academic Personal Website

A clean, responsive academic homepage for an incoming AI Ph.D. student. It includes research interests, publications, projects, education, internships, news, and contact information.

## 回填个人信息（最常用）

只需编辑 `app/site-content.ts`。搜索 `[` 即可找到所有占位符：姓名、学校、导师、方向、论文、项目、教育和实习经历都集中在这里。

1. 将头像命名为 `profile.jpg` 放进 `public/`，再把 `profilePhoto` 改为 `"/profile.jpg"`。
2. 将简历命名为 `cv.pdf` 放进 `public/`。
3. 在 `app/site-content.ts` 中替换邮箱、GitHub 用户名和 Scholar 链接。
4. 在 `app/layout.tsx` 中替换网页标题与搜索引擎描述里的占位符。

数组中的论文、项目和经历可以直接复制一项后修改，也可以整段删除。每次推送到 `main` 分支后，GitHub Pages 会自动更新。

## 本地预览

```bash
pnpm install
pnpm dev
```

## 发布

仓库 Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**。之后推送到 `main` 即会自动部署。
