---
layout: ../../layouts/SeriesPage.astro
title: 边刷 LeetCode，边学 C 语言
description: 15 道 LeetCode 选题，从数组和指针逐步学到链表与树。已发布章节附 C17 解法与测试。
---

# 边刷 LeetCode，边学 C 语言

每篇从一道题需要的 C 写法讲起，再把它们用到解法里。写完函数后，用文末的测试检查结果，再改一组输入做练习。

如果你刚开始用 C 刷题，可以从《两数之和》练习数组下标和指针。如果你读过 Python 版，也可以直接选同一道题，对照两种语言怎样保存和处理数据。示例使用 C17 和标准库。

## 章节目录

[阅读同题的 Python 版](../leetcode-python/)

| 篇目 | C 写法 | 刷完可以验证什么 |
| --- | --- | --- |
| [01 · 两数之和](./01-two-sum/) | 数组下标、指针、`malloc()` 和 `free()` | 返回两个不同的下标，让调用者取得结果长度并释放内存 |
| [02 · 存在重复元素](./02-contains-duplicate/) | `qsort()`、比较函数、布尔值 | 给整数数组排序，通过相邻元素判断是否有重复值 |
| [03 · 有效的字母异位词](./03-valid-anagram/) | 字符串结束符、字符下标、计数数组 | 用 26 个计数判断两个单词的字母和出现次数是否相同 |
| [04 · 有效的括号](./04-valid-parentheses/) | 字符数组作栈、栈顶下标、短路求值 | 检查括号的嵌套顺序，识别多余或缺失的右括号 |
| [05 · 移动零](./05-move-zeroes/) | 数组下标、指针参数、双指针 | 原地移动零并保持其余元素的相对顺序 |

## 后续选题计划

下表链接指向 LeetCode 原题。第 06～15 篇正文待写。

| 篇目 | C 写法 | 刷完可以验证什么 |
| --- | --- | --- |
| 06 · [二分查找（704）](https://leetcode.com/problems/binary-search/) | 整数除法、区间上下界 | 在有序数组中定位目标，处理目标缺失的情况 |
| 07 · [反转字符串（344）](https://leetcode.com/problems/reverse-string/) | 临时变量、可写字符数组 | 从两端交换字符，原地反转奇数或偶数长度的输入 |
| 08 · [合并两个有序数组（88）](https://leetcode.com/problems/merge-sorted-array/) | 数组容量与有效长度 | 从尾部合并，避免覆盖还没读取的值 |
| 09 · [字符串中的第一个唯一字符（387）](https://leetcode.com/problems/first-unique-character-in-a-string/) | 频次数组、字符下标 | 先计数再按输入顺序找出首个只出现一次的字符 |
| 10 · [子数组最大平均数 I（643）](https://leetcode.com/problems/maximum-average-subarray-i/) | 滚动求和、转换为 `double` | 滑动固定长度的窗口，处理全负数输入 |
| 11 · [反转链表（206）](https://leetcode.com/problems/reverse-linked-list/) | 结构体指针、`->next`、`NULL` | 保存后继节点，逐个反转链接 |
| 12 · [合并两个有序链表（21）](https://leetcode.com/problems/merge-two-sorted-lists/) | 局部哨兵节点、链接已有节点 | 按顺序连接节点，并接上剩余链表 |
| 13 · [二叉树的最大深度（104）](https://leetcode.com/problems/maximum-depth-of-binary-tree/) | 树节点指针、递归返回值 | 由左右子树的深度算出整棵树的深度 |
| 14 · [二叉树的层序遍历（102）](https://leetcode.com/problems/binary-tree-level-order-traversal/) | 节点指针队列、逐层分配结果数组 | 以当前队列长度划分每一层 |
| 15 · [爬楼梯（70）](https://leetcode.com/problems/climbing-stairs/) | 临时变量、循环递推 | 用两个数保存前两级的走法数 |

## 每篇怎么练

1. 读完开头的 C 写法，先在纸上走一遍题目示例，写下函数应该返回什么。
2. 把解法和文末带有 `main()` 的测试放在同一个 `solution.c` 文件里，运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`。程序正常退出就表示所有断言通过。
3. 加一组容易写错的输入，例如两个相同的数或一个单独的右括号。提交到 LeetCode 时选择 C，复制文章的「可提交的 C 解法」。
