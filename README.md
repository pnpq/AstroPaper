# One Small Step · Engineering

**以工程实践为核心，记录技术探索、系统构建与工程思考。**

One Small Step · Engineering 是 One Small Step 个人技术平台的工程技术站点，主要关注基础设施、Linux、云原生、DevOps、自动化运维与软件工程实践。

这里不仅关注工具如何使用，也关注系统如何构建、技术方案如何取舍，以及工程问题背后的原理。

文章尽可能基于真实实践，记录问题背景、实施过程、遇到的困难与最终结论。

## 内容方向

- **Infrastructure & Linux**：服务器、Linux 系统、网络、存储与基础设施管理。
- **Cloud Native**：容器、Kubernetes、云原生架构与相关生态。
- **DevOps & Automation**：自动化运维、Infrastructure as Code、CI/CD 与 GitOps。
- **Engineering Practice**：工程项目、技术选型、问题排查与实践总结。

## Tech Stack

| Category          | Technology                                            |
| ----------------- | ----------------------------------------------------- |
| Framework         | [Astro](https://astro.build/)                         |
| Blog Theme        | [AstroPaper](https://github.com/satnaing/astro-paper) |
| Language          | TypeScript                                            |
| Styling           | Tailwind CSS                                          |
| Static Search     | [Pagefind](https://pagefind.app/)                     |
| Dynamic OG Images | Satori + Sharp                                        |
| Package Manager   | pnpm                                                  |
| Deployment Target | Cloudflare Pages                                      |

## Getting Started

### Requirements

- Node.js 22+
- pnpm 10+

### Install Dependencies

```bash
pnpm install
```

### Start Development Server

```bash
pnpm dev
```

默认开发地址：

```text
http://localhost:4321/engineering/
```

### Build

```bash
pnpm build
```

构建流程包括：

1. Astro 类型检查。
2. 生成静态网站。
3. 使用 Pagefind 建立搜索索引。
4. 将搜索索引复制到 `public/pagefind/`。

### Preview Production Build

```bash
pnpm preview
```

默认预览地址：

```text
http://localhost:4321/engineering/
```

## Project Structure

```text
/
├── public/
│   ├── fonts/
│   ├── pagefind/             # Generated search index
│   └── ...
├── src/
│   ├── assets/
│   ├── components/
│   ├── content/
│   │   ├── pages/
│   │   │   └── about.md
│   │   └── posts/            # Technical articles
│   ├── i18n/
│   ├── layouts/
│   ├── pages/
│   ├── scripts/
│   ├── styles/
│   ├── types/
│   └── utils/
├── astro-paper.config.ts
├── astro.config.ts
├── package.json
└── pnpm-lock.yaml
```

## Configuration

主要配置文件：

- `astro.config.ts`：Astro 构建配置、站点 URL、部署子路径与国际化设置。
- `astro-paper.config.ts`：站点标题、描述、作者、主题功能与页面展示配置。
- `src/i18n/`：界面语言与本地化文案。
- `src/content/`：文章和独立页面内容。

当前站点部署路径为 `/engineering/`。

## Content Guidelines

本站重视工程实践的真实性与技术内容的可复现性。

技术文章尽可能包含：

- 问题背景与目标
- 环境与版本信息
- 技术方案及选型理由
- 实施步骤与配置
- 验证过程与结果
- 遇到的问题及解决方法
- 总结与后续改进方向

## License & Acknowledgements

This project is based on [AstroPaper](https://github.com/satnaing/astro-paper), an open-source Astro blog theme created by [Sat Naing](https://satnaing.dev) and its contributors.

Thanks to the original author and all contributors for their excellent work.

AstroPaper is licensed under the MIT License. Please refer to the repository's `LICENSE` file for license details.

---

**One Small Step.**  
Small steps, continuous progress.
