# CodeIdea AI Blog

基于 [Astro](https://astro.build/) 的个人技术博客，支持 Markdown、MDX、RSS、站点地图和响应式页面。

## 本地开发

需要 Node.js 22.12 或更高版本。

```sh
pnpm install
pnpm dev
```

开发服务器默认运行在 `http://localhost:4321`。

## 博客专题

`/blog` 页面目前聚合以下独立维护的博客与学习笔记：

- [C 博客](https://codeideaai.github.io/c/)
- [iOS 博客](https://codeideaai.github.io/ios/)
- [React 博客](https://codeideaai.github.io/react/)
- [Linux 黑客基础笔记](https://codeideaai.github.io/linux-basics-for-hackers-notes/)

两个刷题专栏按相同顺序讲解 15 道题。每篇都有语法示例、解法、测试和练习。

| 章节 | [Python 目录](src/pages/leetcode-python/index.md) | [C 目录](src/pages/leetcode-c/index.md) |
| --- | --- | --- |
| 01 · 两数之和 | [Python](src/pages/leetcode-python/01-two-sum.md) | [C](src/pages/leetcode-c/01-two-sum.md) |
| 02 · 存在重复元素 | [Python](src/pages/leetcode-python/02-contains-duplicate.md) | [C](src/pages/leetcode-c/02-contains-duplicate.md) |
| 03 · 有效的字母异位词 | [Python](src/pages/leetcode-python/03-valid-anagram.md) | [C](src/pages/leetcode-c/03-valid-anagram.md) |
| 04 · 有效的括号 | [Python](src/pages/leetcode-python/04-valid-parentheses.md) | [C](src/pages/leetcode-c/04-valid-parentheses.md) |
| 05 · 移动零 | [Python](src/pages/leetcode-python/05-move-zeroes.md) | [C](src/pages/leetcode-c/05-move-zeroes.md) |
| 06 · 二分查找 | [Python](src/pages/leetcode-python/06-binary-search.md) | [C](src/pages/leetcode-c/06-binary-search.md) |
| 07 · 反转字符串 | [Python](src/pages/leetcode-python/07-reverse-string.md) | [C](src/pages/leetcode-c/07-reverse-string.md) |
| 08 · 合并两个有序数组 | [Python](src/pages/leetcode-python/08-merge-sorted-array.md) | [C](src/pages/leetcode-c/08-merge-sorted-array.md) |
| 09 · 字符串中的第一个唯一字符 | [Python](src/pages/leetcode-python/09-first-unique-character-in-a-string.md) | [C](src/pages/leetcode-c/09-first-unique-character-in-a-string.md) |
| 10 · 子数组最大平均数 I | [Python](src/pages/leetcode-python/10-maximum-average-subarray-i.md) | [C](src/pages/leetcode-c/10-maximum-average-subarray-i.md) |
| 11 · 反转链表 | [Python](src/pages/leetcode-python/11-reverse-linked-list.md) | [C](src/pages/leetcode-c/11-reverse-linked-list.md) |
| 12 · 合并两个有序链表 | [Python](src/pages/leetcode-python/12-merge-two-sorted-lists.md) | [C](src/pages/leetcode-c/12-merge-two-sorted-lists.md) |
| 13 · 二叉树的最大深度 | [Python](src/pages/leetcode-python/13-maximum-depth-of-binary-tree.md) | [C](src/pages/leetcode-c/13-maximum-depth-of-binary-tree.md) |
| 14 · 二叉树的层序遍历 | [Python](src/pages/leetcode-python/14-binary-tree-level-order-traversal.md) | [C](src/pages/leetcode-c/14-binary-tree-level-order-traversal.md) |
| 15 · 爬楼梯 | [Python](src/pages/leetcode-python/15-climbing-stairs.md) | [C](src/pages/leetcode-c/15-climbing-stairs.md) |

入口信息统一配置在 `src/consts.ts` 的 `BLOG_REPOSITORIES` 中，并同时用于首页、博客页面和 RSS。

## 构建

```sh
pnpm build
pnpm preview
```

部署时请通过 `SITE_URL` 指定正式域名，以生成正确的 canonical URL 和站点地图：

```sh
SITE_URL=https://blog.example.com pnpm build
```

构建产物位于 `dist/`。

## 访问统计

正式站点通过 [Vercount](https://vercount.one/) 统计全站访问量和访客数，并在页脚展示。统计脚本仅在 `codeideaai.github.io` 的生产构建中启用，本地开发不会产生统计数据。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 构建生产版本 |
| `pnpm preview` | 预览生产构建 |
| `pnpm astro --help` | 查看 Astro CLI 帮助 |
