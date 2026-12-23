# 管理员后台设计

[English](README.md) | 简体中文

一套可复用的 Agent Skill 与可直接运行的示例，用于构建紧凑的石墨深色管理员后台。提供统一的信息层级、数据卡片、额度仪表、可搜索列表、记录详情、表单、响应式导航与无障碍反馈，而不强制改变公开应用的主题。

## 使用 Skill

克隆本仓库或下载 ZIP。将内部 `admin-dashboard-design/` 文件夹复制到支持 Agent Skills 的编程助手所使用的技能目录，其中包含 `SKILL.md`、参考文档及可复用素材。可以向助手提出：

> 使用 admin-dashboard-design skill 扩展我的管理员后台。保留无关界面和后端权限机制，按照我的应用适配设计变量、列表详情流程、用量组件和响应式行为，然后验证虚构数据和错误状态。

本技能是设计和实现指南，并不是托管 API，也不是自动改动应用的安装程序。请适配示例，而不是替换无关页面。

## 包含内容

- 四级石墨灰表面、统一边框、系统字体、明确状态标签与动效规范。
- 桌面端 236px 固定侧栏与简笔线性图标，移动端紧凑横向导航。
- 三张核心 KPI 卡片、双列资源卡片、8px 额度条、88px 环形图、百分比/单位/上限及数据不可用提示。
- 分段筛选、带标签的搜索、独立操作按钮的记录列表、详情、可滚动语义表格、原生弹窗及 Toast。
- 960、900、640、480px 响应式断点，焦点样式、减少动态效果和无障碍标签。
- 加载、空态、错误、数据接口契约、请求竞态、权限校验、安全渲染与审计集成建议。

## 预览示例

在本地浏览器打开 `admin-dashboard-design/assets/index.html`。也可从仓库目录运行：

```sh
python3 -m http.server 8000
```

然后访问 `http://localhost:8000/admin-dashboard-design/assets/`。无需 npm 依赖、外部字体、网络 API 或凭据。可以体验概览/记录切换、筛选搜索、打开详情、编辑状态并取消或保存。示例使用虚构数据，改动仅在当前页面临时生效，刷新浏览器后重置。概览使用演示快照，并非由三条演示列表记录计算得出。

## 接入应用

1. 检查现有后台视觉风格，判断是否适用石墨深色主题。将设计变量与样式限制在后台，而非整个公开网站。
2. 参考视觉系统和组件文档实现符合现有技术栈的可复用组件，将示例布局对应到实际后台栏目。
3. 使用经过授权的后端数据替换虚构记录，显示真实时间窗口和单位，区分不可用与零值。超过上限时显示真实超额百分比，图形填充最多为 100%。
4. 实现真正的路由、权限校验、请求处理、验证与审计。隐藏界面或本地演示不代表认证。避免将敏感值写入日志与公开示例。
5. 根据验证文档检查不同屏幕宽度、键盘操作、减少动效、加载错误、无结果及服务集成。

## 文件

- [技能指令](admin-dashboard-design/SKILL.md)
- [视觉系统](admin-dashboard-design/references/visual-system.md)
- [组件模式](admin-dashboard-design/references/component-patterns.md)
- [验证清单](admin-dashboard-design/references/verification.md)
- [运行示例 HTML](admin-dashboard-design/assets/index.html)、[CSS](admin-dashboard-design/assets/dashboard.css)、[JavaScript](admin-dashboard-design/assets/dashboard.js)

## 限制

示例使用原生 HTML/CSS/JS，不是生产数据服务。它不实现登录、后端授权、持久存储、真实指标或分析 API。演示导航仅切换当前页面面板；生产应用应接入自身路由和浏览历史。无障碍及响应式行为仍需实际集成测试。所有演示数值均为虚构。

## 许可证

[MIT](LICENSE)。
