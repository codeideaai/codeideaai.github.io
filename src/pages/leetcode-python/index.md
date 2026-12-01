---
layout: ../../layouts/SeriesPage.astro
title: 边刷 LeetCode，边学 Python 语法
description: 用 LeetCode 题目练习 Python，从列表、循环和字典开始。每篇附有解法、可运行示例和练习。
---

# 边刷 LeetCode，边学 Python 语法

每篇先用小例子讲清楚解题会用到的 Python 写法，再把它们用到一道 LeetCode 题里。最后用本地断言检查解法，再做一道练习。

如果你刚开始学 Python，或者已经会用其他语言写程序，想熟悉 Python 里常见的表达方式，可以从第一篇开始。示例使用 Python 3.9+，只依赖标准库。

## 章节目录

[阅读同题的 C 语言版](../leetcode-c/)

| 篇目 | Python 写法 | 刷完可以验证什么 |
| --- | --- | --- |
| [01 · 两数之和](./01-two-sum/) | 列表下标、`range()`、`enumerate()`、字典 | 找到两数的下标，处理重复数字和下标 0 |
| [02 · 存在重复元素](./02-contains-duplicate/) | 集合、`set()`、`in`、`add()` | 扫描时发现第一个重复值 |
| [03 · 有效的字母异位词](./03-valid-anagram/) | 字典计数、`dict.get()`、`Counter` | 比较两个字符串的字符频次 |
| [04 · 有效的括号](./04-valid-parentheses/) | 列表作栈、`append()`、`pop()`、短路求值 | 判断括号是否按正确顺序闭合 |
| [05 · 移动零](./05-move-zeroes/) | 列表元素赋值、双指针 | 原地移动零并保持其余元素的相对顺序 |

## 后续选题计划

下表链接指向 LeetCode 原题。第 06～15 篇正文待写。

| 篇目 | Python 写法 | 刷完可以验证什么 |
| --- | --- | --- |
| 06 · [二分查找（704）](https://leetcode.com/problems/binary-search/) | `while`、`//` 整除 | 在有序数组中定位目标，处理目标缺失的情况 |
| 07 · [反转字符串（344）](https://leetcode.com/problems/reverse-string/) | 多变量赋值交换列表元素 | 从两端交换字符，原地反转奇数或偶数长度的输入 |
| 08 · [合并两个有序数组（88）](https://leetcode.com/problems/merge-sorted-array/) | 倒序写入、列表下标 | 从尾部合并，避免覆盖还没读取的值 |
| 09 · [字符串中的第一个唯一字符（387）](https://leetcode.com/problems/first-unique-character-in-a-string/) | `Counter` 配合 `enumerate()` | 先计数再按输入顺序找出首个只出现一次的字符 |
| 10 · [子数组最大平均数 I（643）](https://leetcode.com/problems/maximum-average-subarray-i/) | 窗口和、`max()`、浮点除法 | 滑动固定长度的窗口，处理全负数输入 |
| 11 · [反转链表（206）](https://leetcode.com/problems/reverse-linked-list/) | 对象引用、`.next`、`None` | 保存后继节点，逐个反转链接 |
| 12 · [合并两个有序链表（21）](https://leetcode.com/problems/merge-two-sorted-lists/) | 哨兵节点、更新尾节点引用 | 按顺序连接节点，并接上剩余链表 |
| 13 · [二叉树的最大深度（104）](https://leetcode.com/problems/maximum-depth-of-binary-tree/) | 递归函数、空节点返回值 | 由左右子树的深度算出整棵树的深度 |
| 14 · [二叉树的层序遍历（102）](https://leetcode.com/problems/binary-tree-level-order-traversal/) | `deque.popleft()`、嵌套列表 | 以当前队列长度划分每一层 |
| 15 · [爬楼梯（70）](https://leetcode.com/problems/climbing-stairs/) | 双变量赋值、滚动更新 | 用两个数保存前两级的走法数 |

## 每篇怎么练

1. 先运行文章开头的 Python 小例子，改一组输入看看输出怎么变。
2. 读题后手算一组输入的预期结果，再用刚练过的写法实现解法。
3. 在本地跑断言，再加一组容易写错的输入。提交到 LeetCode 时，按题目的 Python3 模板保留 `Solution` 和指定的方法签名。
