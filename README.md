# Project Demo

AI Native 项目脚手架，基于 Next.js 15 App Router。结构设计参考 [AI Native 初创公司建设指南 3.9.1](https://github.com/xiaobin86/ai-project-template)。

## 项目结构总览

```
project-demo/
├── .ai/                          # 通用 Harness 中枢（工具无关，L4 编排层的物理载体）
├── .claude/                      # Claude Code 适配层
├── .cursor/rules/                # Cursor 适配层
├── .windsurf/rules/              # Windsurf 适配层
├── AGENTS.md                     # OpenAI Codex 兼容入口
├── src/                          # 应用代码（Next.js 15 App Router）
├── e2e/                          # E2E 端到端测试（Playwright）
├── docs/                         # 项目级文档（SDD 任务层 Spec）
├── scripts/                      # 自动化脚本
├── infra/                        # 基础设施即代码
├── .github/workflows/            # CI/CD + 质量门禁
├── .env.example                  # 环境变量模板
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

## `.ai/` — 通用 Harness 中枢

Spec 栈的"通用层"：跨所有功能不变的 Agent 行为准则。独立于任何 Agent 工具（Claude Code、Cursor、Codex 等），各工具的配置目录只做"适配层"负责引用指向。

| 文件/目录 | 说明 |
|-----------|------|
| `AGENT.md` | 主指令文件，定义通用行为准则和上下文引用 |
| `specs/_base.md` | 所有 Agent 共享的安全红线与基础规则 |
| `specs/coding.md` | 编码行为准则（适用于所有功能的编码） |
| `specs/review.md` | 审查行为准则（适用于所有代码审查） |
| `specs/testing.md` | 测试行为准则（适用于所有测试编写） |
| `specs/refactor.md` | 重构行为准则 |
| `specs/docs.md` | 文档行为准则 |
| `specs/devops.md` | 运维行为准则 |
| `skills/@company/` | 公司级 Skills（npm 包安装） |
| `skills/@team/` | 团队级 Skills（npm 包安装） |
| `skills/project/` | 项目级 Skills（本地新建） |
| `templates/` | 脚手架模板文件 |
| `evals/` | Prompt 评估用例 |
| `hooks/pre-commit-ai-check.sh` | Pre-commit hook：AI 代码检查 |
| `hooks/loop-detection.sh` | 检测 Agent 是否进入死循环 |

---

## Agent 工具适配层

各工具只做"指针"，引用 `.ai/` 中的内容。

| 文件/目录 | 说明 |
|-----------|------|
| `.claude/CLAUDE.md` | Claude Code 入口，引用 `.ai/AGENT.md` + `.ai/specs/*` |
| `.claude/settings.json` | Claude Code hooks 配置，指向 `.ai/hooks/` |
| `.cursor/rules/.cursorrules` | Cursor 规则，从 `.ai/specs/` 生成或引用 |
| `.windsurf/rules/.windsurfrules` | Windsurf 规则，从 `.ai/specs/` 生成或引用 |
| `AGENTS.md` | OpenAI Codex 兼容入口 |

---

## `src/` — 应用代码（Next.js 15 App Router）

| 文件/目录 | 说明 |
|-----------|------|
| `app/layout.tsx` | 根 Layout |
| `app/not-found.tsx` | 404 页面 |
| `app/error.tsx` | 全局错误边界 |
| `app/(marketing)/` | 路由组：营销/落地页（`page.tsx`, `layout.tsx`） |
| `app/(dashboard)/` | 路由组：登录后功能区（`page.tsx`, `layout.tsx`, `settings/`） |
| `app/api/webhooks/route.ts` | Route Handler：Webhook 接收端点 |
| `components/ui/` | 原子组件（shadcn/ui 风格） |
| `components/forms/` | 表单组件 |
| `components/layouts/` | 布局组件（Header, Sidebar） |
| `lib/ai/gateway.ts` | LLM 网关调用封装（L3 AI 平台层客户端） |
| `lib/ai/models.ts` | 模型路由配置 |
| `lib/ai/prompts/` | Prompt 模板 |
| `lib/db/schema.ts` | Drizzle/Prisma schema（L2 数据层） |
| `lib/db/client.ts` | 数据库连接 |
| `lib/db/migrations/` | 数据库迁移文件 |
| `lib/auth/` | 认证逻辑 |
| `lib/api/` | 外部 API 客户端封装 |
| `lib/utils/` | 通用工具函数 |
| `hooks/` | React Hooks |
| `types/` | TypeScript 类型定义 |
| `config/` | 应用配置（非密钥） |
| `styles/` | 全局样式 |

---

## `src/__tests__/` — 单元测试

镜像 `src/` 目录结构，Agent 改代码时能就近找到对应测试一起改。

| 文件 | 说明 |
|------|------|
| `lib/ai/gateway.test.ts` | LLM 网关单元测试 |
| `lib/utils/helpers.test.ts` | 工具函数单元测试 |
| `components/ui/button.test.tsx` | UI 组件单元测试 |

---

## `e2e/` — E2E 端到端测试（Playwright）

独立于源码结构，按用户流程组织。

| 文件/目录 | 说明 |
|-----------|------|
| `playwright.config.ts` | Playwright 配置 |
| `fixtures/` | 测试夹具（登录态、种子数据等） |
| `flows/auth.spec.ts` | 注册/登录/登出流程测试 |
| `flows/checkout.spec.ts` | 下单/支付流程测试 |
| `flows/dashboard.spec.ts` | 仪表盘核心功能测试 |
| `helpers/` | E2E 测试工具函数 |

---

## `docs/` — 项目级文档（SDD 任务层 Spec）

在 SDD（Spec Driven Development）工作流中，`docs/` 下的文档都是驱动 Agent 工作的**任务层 Spec**。Agent 编码时同时叠加两层 Spec：`.ai/specs/`（通用行为准则）+ `docs/` 中对应功能的任务 Spec。

### `docs/product/` — 产品 Spec：做什么功能

| 文件 | 说明 |
|------|------|
| `prd/v1.0-core-mvp.md` | 产品需求文档（PRD），按版本/功能模块组织 |
| `features/user-auth.md` | 功能规格：用户认证的交互/逻辑/边界 |
| `wireframes/` | 原型/线框图（图片或 Figma 链接） |

### `docs/technical/` — 技术 Spec：怎么实现

| 文件 | 说明 |
|------|------|
| `architecture/001-tech-stack.md` | ADR：技术栈选型决策 |
| `architecture/002-auth-strategy.md` | ADR：认证方案选型 |
| `design/api-gateway.md` | SDD 技术详设：API 网关模块方案 |
| `design/data-model.md` | SDD 技术详设：数据模型设计 |
| `api/rest-api.md` | REST API 端点定义 |
| `api/webhooks.md` | Webhook 事件规范 |

### `docs/qa/` — 测试 Spec：怎么验证

| 文件 | 说明 |
|------|------|
| `test-plan.md` | 总体测试计划（策略/范围/环境） |
| `test-cases/auth.cases.md` | 认证模块测试用例 |
| `test-cases/checkout.cases.md` | 支付模块测试用例 |
| `bug-reports/` | 缺陷记录与复现步骤 |

### `docs/runbooks/` — 运维手册

| 文件 | 说明 |
|------|------|
| `deploy.md` | 部署流程 |
| `incident-response.md` | 故障响应 SOP |
| `rollback.md` | 回滚操作 |

### `docs/summary/` — 总结与复盘

| 目录 | 说明 |
|------|------|
| `sprint-reviews/` | Sprint 复盘 |
| `post-mortems/` | 事故复盘 |
| `agent-retrospectives/` | Agent 表现复盘（双周） |

---

## `scripts/` — 自动化脚本

| 文件 | 说明 |
|------|------|
| `setup.sh` | 一键初始化开发环境 |
| `cost-check.sh` | LLM 成本快速检查 |
| `kill-switch.sh` | 紧急制动脚本，立即停止所有 Agent 操作 |

---

## `infra/` — 基础设施即代码

| 文件/目录 | 说明 |
|-----------|------|
| `docker-compose.yml` | 本地开发环境（PostgreSQL） |
| `terraform/` | 云资源定义 |

---

## `.github/workflows/` — CI/CD + 质量门禁

| 文件 | 说明 |
|------|------|
| `ci.yml` | 基础 CI（lint + test） |
| `ai-review.yml` | Agent 代码审查（PR 触发） |
| `cost-report.yml` | 定期 LLM 成本报告（每周一） |

---

## 根目录配置文件

| 文件 | 说明 |
|------|------|
| `.env.example` | 环境变量模板（数据库、Auth、LLM API Key） |
| `package.json` | 项目依赖与脚本（Next.js 15 + Vitest + Playwright） |
| `tsconfig.json` | TypeScript 编译配置（严格模式，路径别名 `@/*`） |
| `next.config.ts` | Next.js 配置 |

---

## Getting Started

```bash
# 1. 安装依赖
pnpm install

# 2. 复制环境变量并填写
cp .env.example .env.local

# 3. 启动开发服务器
pnpm dev

# 4. 运行测试
pnpm test          # 单元测试
pnpm test:e2e      # E2E 测试
```
