---
layout: ../../layouts/SeriesPage.astro
title: 09 · 字符串中的第一个唯一字符
description: C 解题笔记，先计数，再按原顺序查找。附语法示例、完整解法与本地测试。
---

# 09 · 字符串中的第一个唯一字符

[返回专栏目录](../) · [同题 Python 版](../../leetcode-python/09-first-unique-character-in-a-string/)

## 本篇会用到的 C 写法

### 把字符转换成数组下标

在题目的 ASCII 环境里，`'a'` 到 `'z'` 连续排列。减去 `'a'` 得到计数表的位置。字符所在的字符串下标与这个位置有不同用途。

```c
#include <stdio.h>

int main(void) {
    char s[] = "za";
    for (int i = 0; s[i] != '\0'; ++i) {
        printf("%d %d\n", i, s[i] - 'a');
    }
    return 0;
}
```

单独保存为 `demo.c`，运行 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo`，可以看到下面的输出。

```text
0 25
1 0
```

## 题意

给定字符串 s，找出从左到右第一个在整个字符串里只出现一次的字符，返回它从 0 开始的下标。如果没有这样的字符，返回 -1。

### 示例 1

**输入**　`s = "leetcode"`

**输出**　`0`

**解释**　第一个字符 l 在整个字符串中只出现一次，直接返回下标 0。

### 示例 2

**输入**　`s = "loveleetcode"`

**输出**　`2`

**解释**　l 和 o 都出现了两次，接下来的 v 只出现一次，下标是 2。

### 示例 3

**输入**　`s = "aabb"`

**输出**　`-1`

**解释**　a 和 b 都出现两次，没有符合要求的字符。

### 提示

- `1 ≤ s.length ≤ 10⁵`
- 字符串只包含小写英文字母。

### 补充示例 1

**输入**　`s = "swiss"`

**输出**　`1`

**解释**　s 出现三次，w 是最靠前的唯一字符。

[LeetCode 第 387 题](https://leetcode.com/problems/first-unique-character-in-a-string/)

## 先计数，再按原顺序查找

读到 swiss 的第一个 s 时，还不知道末尾也有一个 s。先统计完整字符串，再从头看，s 出现三次，w 只出现一次，所以返回 1。第二遍沿原字符串走，就能保证得到最早的位置。

时间复杂度为 O(n)，固定字母表下额外空间 O(1)。

## 可提交的 C 解法

```c
int firstUniqChar(char *s) {
    int count[26] = {0};
    for (int i = 0; s[i] != '\0'; ++i) {
        ++count[s[i] - 'a'];
    }
    for (int i = 0; s[i] != '\0'; ++i) {
        if (count[s[i] - 'a'] == 1) {
            return i;
        }
    }
    return -1;
}
```

## 在本地运行

把上面的解法和下面的测试依次保存到 `solution.c`。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，所有断言通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    assert(firstUniqChar("swiss") == 1);
    assert(firstUniqChar("aabb") == -1);
    assert(firstUniqChar("zaaab") == 0);
    return 0;
}
```

## 动手练习

输入 zaaab 时，按字母表顺序找和按原字符串顺序找，分别会选中哪个字符？

[回读 · 合并两个有序数组](../08-merge-sorted-array/) · [继续阅读 · 子数组最大平均数 I](../10-maximum-average-subarray-i/)
