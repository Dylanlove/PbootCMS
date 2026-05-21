# SaaS 前端模板设计计划

## 一、设计方向

**定位**: 面向企业 SaaS 产品官网的现代化前端模板

**设计美学**: 现代极简 + 微动效，采用深蓝/藏青主色调配合明亮的蓝绿渐变点缀，营造科技感与专业信赖感。使用独特的字体搭配、精心设计的间距系统、精致的微交互动效，避免通用的 Bootstrap 默认样式。

**字体方案**:
- 标题字体: 使用 Google Fonts 的 DM Serif Display 或 Zodiak（优雅衬线字体）
- 正文字体: 使用 DM Sans 或 Satoshi（现代几何无衬线）

**配色方案**:
- 主色: 深藏青 #0F172A / #1E293B
- 强调色: 蓝绿渐变 #06B6D4 → #3B82F6  
- 辅助色: 暖金 #F59E0B（用于 CTA 按钮等强调元素）
- 中性色: 冰川白 #F8FAFC, 石板灰 #64748B

## 二、文件结构

```
/template/saas/
├── html/
│   ├── index.html              # SaaS 首页：Hero + 产品特性 + 定价 + 客户案例 + CTA
│   ├── about.html              # 关于我们
│   ├── product.html            # 产品详情
│   ├── productlist.html        # 产品列表/解决方案列表
│   ├── pricing.html            # 定价页面（SaaS 核心页面）
│   ├── news.html               # 文章详情
│   ├── newslist.html           # 文章列表/博客
│   ├── case.html               # 客户案例详情
│   ├── caselist.html           # 客户案例列表
│   ├── job.html                # 招聘详情
│   ├── joblist.html            # 招聘列表
│   ├── search.html             # 搜索页面
│   ├── tags.html               # 标签聚合
│   ├── message.html            # 留言/联系我们
│   ├── faq.html                # FAQ 常见问题（SaaS 特色）
│   ├── member/
│   │   ├── login.html          # 会员登录
│   │   ├── register.html       # 会员注册
│   │   ├── ucenter.html        # 个人中心
│   │   ├── umodify.html        # 资料修改
│   │   ├── mycomment.html      # 我的评论
│   │   ├── retrieve.html       # 找回密码
│   │   └── left.html           # 会员侧边栏
│   └── comm/
│       ├── head.html           # 公共头部（含导航、SEO标签）
│       ├── foot.html           # 公共底部（含页脚、在线客服、统计）
│       ├── top.html            # 内页顶部横幅
│       ├── position.html       # 面包屑导航
│       ├── page.html           # 分页组件
│       ├── sortnav.html        # 分类导航
│       ├── comment.html        # 评论模块
│       └── upload.html         # 文件上传组件
├── css/
│   ├── style.css               # 主题主样式
│   └── custom.css              # 自定义覆盖样式
├── js/
│   ├── main.js                 # 主题主脚本
│   └── jquery-1.12.4.min.js   # jQuery（复用现有）
├── fonts/                      # 本地字体文件
├── images/                     # 模板图片资源
│   ├── logo.svg
│   ├── hero-bg.jpg
│   ├── user.png
│   └── qq.jpg
└── swiper-4.3.5/              # Swiper 轮播库（复用现有）
```

## 三、各页面详细功能覆盖

### 3.1 首页 (index.html)
**PbootCMS 标签使用**: `{pboot:slide}`, `{pboot:sort}`, `{pboot:list}`, `{pboot:content}`, `{pboot:nav}`, `{pboot:company*}`, `{pboot:qrcode}`, `{include}`
- ✅ Hero 区域：全屏轮播幻灯片
- ✅ 信任标识区：合作伙伴/客户 Logo 展示
- ✅ 产品/服务特性区：{pboot:list} 调用推荐内容
- ✅ 解决方案区：按分类展示产品/服务
- ✅ 客户案例区：轮播展示成功案例
- ✅ 数据展示区：用户数、客户数等 metrics
- ✅ 定价预览区：三种套餐快速对比
- ✅ 客户评价区：{pboot:message} 调用精选评价
- ✅ FAQ 预览区：常见问题手风琴
- ✅ CTA 区域：免费试用/联系销售
- ✅ 最新动态区：{pboot:list} 调用新闻
- ✅ 页脚：公司信息、导航链接、二维码、版权

### 3.2 定价页 (pricing.html) — **SaaS 核心页面**
- ✅ 定价套餐切换（月付/年付）
- ✅ 三种套餐卡片：基础版、专业版、企业版
- ✅ 功能对比表格
- ✅ FAQ 手风琴
- ✅ 底部 CTA

### 3.3 关于我们 (about.html)
- ✅ 公司介绍：{content:content}
- ✅ 发展历程时间线
- ✅ 团队介绍区
- ✅ 企业数据展示

### 3.4 产品/服务详情页 (product.html)
- ✅ 产品图集 Swiper：{pboot:pics}
- ✅ 产品信息：标题、时间、访问量、扩展字段
- ✅ 产品详情：{content:content}
- ✅ 上下篇导航：{content:precontent}/{content:nextcontent}
- ✅ 评论系统：{pboot:comment}
- ✅ 侧边联系 CTA

### 3.5 产品列表页 (productlist.html)
- ✅ 分类导航：{include sortnav}
- ✅ 扩展字段筛选：{pboot:select} + {pboot:selectall}
- ✅ 图文卡片列表：{pboot:list}
- ✅ 分页：{include page}
- ✅ 搜索框：{pboot:scaction}

### 3.6 文章详情页 (news.html)
- ✅ 文章标题、时间、访问量
- ✅ 文章内容：{content:content}
- ✅ 标签：{pboot:tags}
- ✅ 上下篇
- ✅ 评论系统

### 3.7 文章列表页 (newslist.html)
- ✅ 分类导航
- ✅ 文章列表
- ✅ 分页

### 3.8 客户案例 (case.html / caselist.html)
- ✅ 案例详情和列表，结构同文章

### 3.9 招聘 (job.html / joblist.html)
- ✅ 职位详情和列表

### 3.10 搜索 (search.html)
- ✅ 搜索结果列表：{pboot:search}
- ✅ 搜索分页
- ✅ 搜索表单

### 3.11 标签 (tags.html)
- ✅ 全站标签内容聚合

### 3.12 FAQ 页面 (faq.html) — **SaaS 特色**
- ✅ 分类手风琴
- ✅ 侧边分类导航
- ✅ 底部联系 CTA

### 3.13 留言/联系 (message.html)
- ✅ 留言记录列表：{pboot:message}
- ✅ 管理员回复
- ✅ 留言表单（联系人、手机、内容）
- ✅ 验证码
- ✅ 分页

### 3.14 会员系统 (member/*)
**复用 PbootCMS 现有标签和 Ajax 逻辑**：
- ✅ 登录页：{pboot:login}, {pboot:logincodestatus}, {pboot:checkcode}
- ✅ 注册页：{pboot:register}, {pboot:registercodestatus}, {pboot:isregister}, {pboot:sendemail}
- ✅ 个人中心：{user:*} 标签
- ✅ 资料修改：{pboot:umodify}, 文件上传
- ✅ 我的评论：{pboot:mycomment}
- ✅ 找回密码：{pboot:retrieve}, 邮箱验证
- ✅ 会员侧边栏：{pboot:ucenter}, {pboot:mycommentpage}, {pboot:logout}

### 3.15 公共组件 (comm/*)
- ✅ head.html: 导航栏（{pboot:nav}, {pboot:islogin}, {pboot:registerstatus}, {pboot:loginstatus}） + SEO 标签 + CSS/JS 引入
- ✅ foot.html: 页脚（公司信息, 二维码, 版权, 在线客服, 返回顶部, Ajax 表单提交, {pboot:sitestatistical}）
- ✅ top.html: 内页 Banner（{sort:pic}, {sort:name}）
- ✅ position.html: 面包屑（{pboot:position}）
- ✅ page.html: 分页器（{page:*}, {pboot:if}）
- ✅ sortnav.html: 子分类导航（{pboot:nav}, {sort:*}, {pboot:if}）
- ✅ comment.html: 评论模块（{pboot:comment}, {pboot:commentsub}, 回复弹窗）
- ✅ upload.html: 文件上传（Bootstrap Fileinput, {pboot:upload}）

## 四、SaaS 前端必备功能覆盖清单

| 功能 | 页面 | 状态 |
|------|------|------|
| 首屏 Hero 区 | index.html | ✅ |
| 产品特性展示 | index.html | ✅ |
| 定价方案 | pricing.html | ✅ |
| 定价切换（月/年） | pricing.html | ✅ |
| 功能对比表 | pricing.html | ✅ |
| 客户案例展示 | case.html/caselist.html | ✅ |
| 客户 Logo 墙 | index.html | ✅ |
| 数据指标展示 | index.html | ✅ |
| 用户评价/推荐 | index.html + message.html | ✅ |
| FAQ 常见问题 | faq.html | ✅ |
| CTA 转化按钮 | 全站多处 | ✅ |
| 博客/内容营销 | news.html/newslist.html | ✅ |
| 关于我们/团队 | about.html | ✅ |
| 联系/留言 | message.html | ✅ |
| 搜索 | search.html | ✅ |
| 会员注册/登录 | member/* | ✅ |
| 个人中心 | member/ucenter.html | ✅ |
| 响应式设计 | 全站 | ✅ |
| SEO 优化 | 全站 head | ✅ |
| 轮播幻灯片 | index.html | ✅ |
| 在线客服 | foot.html | ✅ |
| 社交媒体分享 | 内页 | ✅ |
| Footer 导航 | foot.html | ✅ |
| 新闻订阅 | foot.html | ✅ |

## 五、实施步骤

### 步骤 1: 创建目录结构
在 `/workspace/template/saas/` 下创建完整目录结构

### 步骤 2: 编写基础框架
- 创建 CSS 变量系统（颜色、字体、间距、阴影、圆角）
- 创建全局排版样式
- 创建通用组件样式（按钮、卡片、表单、标签等）

### 步骤 3: 实现公共组件
- head.html（导航栏 + SEO）
- foot.html（页脚 + 在线客服 + JS）
- top.html（内页 Banner）
- position.html（面包屑）
- page.html（分页）
- sortnav.html（分类导航）
- comment.html（评论模块）
- upload.html（文件上传）

### 步骤 4: 实现核心页面
- index.html（Saas 首页 - 最重要）
- pricing.html（定价页）
- faq.html（FAQ 页）

### 步骤 5: 实现内容页面
- about.html
- product.html / productlist.html
- news.html / newslist.html
- case.html / caselist.html
- job.html / joblist.html
- search.html
- tags.html
- message.html

### 步骤 6: 实现会员页面
- member/login.html
- member/register.html
- member/ucenter.html
- member/umodify.html
- member/mycomment.html
- member/retrieve.html
- member/left.html

### 步骤 7: 编写主题 JS
- main.js（导航滚动、动效触发、定价切换、FAQ 手风琴、数字滚动动画等）

### 步骤 8: 测试验证
- 验证所有 PbootCMS 标签正确使用
- 验证响应式布局
- 验证各页面功能完整性