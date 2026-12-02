// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'CodeIdea AI';
export const SITE_DESCRIPTION = '把想法变成代码，记录软件开发、Go、Kotlin 与 AI 实践。';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const BLOG_REPOSITORIES = [
	{
		name: 'C',
		title: 'C 博客',
		tagline: 'Systems & Fundamentals',
		description: 'C 语言学习笔记、底层原理与工程实践。',
		href: 'https://codeideaai.github.io/c/',
		accent: 'c',
	},
	{
		name: 'iOS',
		title: 'iOS 博客',
		tagline: 'Apple Platforms',
		description: 'iOS、Swift 与 Apple 平台开发记录。',
		href: 'https://codeideaai.github.io/ios/',
		accent: 'ios',
	},
	{
		name: 'React',
		title: 'React 博客',
		tagline: 'Web Interfaces',
		description: 'React、前端开发与 Web 工程实践。',
		href: 'https://codeideaai.github.io/react/',
		accent: 'react',
	},
	{
		name: 'Linux',
		title: 'Linux 黑客基础笔记',
		tagline: 'Linux Basics for Hackers',
		description: '《Linux Basics for Hackers》中文课程笔记，涵盖终端、网络、权限管理与脚本实践。',
		href: 'https://codeideaai.github.io/linux-basics-for-hackers-notes/',
		accent: 'linux',
	},
	{
		name: 'Java',
		title: '一步步手写 Spring',
		tagline: 'Spring from Scratch',
		description: '从 IoC 到 MVC、AOP 与事务，亲手实现框架核心。每篇附完整代码与运行示例。',
		href: 'https://codeideaai.github.io/spring-from-scratch/',
		accent: 'c',
	},
	{
		name: 'Go',
		title: '从零写一个 Web 框架',
		tagline: 'Pocket Framework',
		description: '14 篇中英双语文章，从第一个 HTTP 请求到完整笔记服务，配套可运行的 Go 示例。',
		href: 'https://codeideaai.github.io/pocket-framework/zh.html',
		accent: 'react',
	},
	{
		name: 'Python',
		title: '从零写一个 Agent',
		tagline: 'First Agent',
		description: '5 章中文教程，从 Python 项目搭建到只读工具调用循环，用示例 trace 理解请求和结果如何衔接。',
		href: '/first_agent/',
		accent: 'react',
	},
	{
		name: 'Python',
		title: '边刷 LeetCode，边学 Python 语法',
		tagline: 'LeetCode with Python',
		description: '每篇用一道题练一组 Python 写法，从列表、循环和字典开始。附可运行的解法与边界用例。',
		href: `${base}/leetcode-python/`,
		accent: 'c',
	},
	{
		name: 'C',
		title: '边刷 LeetCode，边学 C 语言',
		tagline: 'LeetCode with C',
		description: '15 道 LeetCode 选题，从数组和指针逐步学到链表与树。已发布章节附 C17 解法与测试。',
		href: `${base}/leetcode-c/`,
		accent: 'c',
	},
] as const;
