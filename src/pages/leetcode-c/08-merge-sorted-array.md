---
layout: ../../layouts/SeriesPage.astro
title: 08 · 合并两个有序数组
description: C 解题笔记，最大的数先写到末尾。附语法示例、完整解法与本地测试。
---

# 08 · 合并两个有序数组

[返回专栏目录](../) · [同题 Python 版](../../leetcode-python/08-merge-sorted-array/)

## 本篇会用到的 C 写法

### 区分容量和有效长度

数组初始化时省略的元素会补零。`sizeof a / sizeof a[0]` 可以在数组定义处计算容量。传进函数后用题目提供的长度参数。

```c
#include <stdio.h>

int main(void) {
    int a[4] = {2, 6};
    int m = 2;
    printf("%zu %d\n", sizeof a / sizeof a[0], a[m - 1]);
    return 0;
}
```

单独保存为 `demo.c`，运行 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo`，可以看到下面的输出。

```text
4 6
```

## 题意

两个数组都按非递减顺序排列。第一个数组共有 m+n 个位置，前 m 个有效，剩下的留给第二个数组的 n 个值。把合并结果写回第一个数组。[LeetCode 第 88 题](https://leetcode.com/problems/merge-sorted-array/)

## 最大的数先写到末尾

把 [2, 6, 0, 0] 和 [1, 5] 合并。先将 6 写到下标 3，再把 5 写到下标 2，接着写 2、1。只要第二个数组还有元素，写入位置就在第一个数组待读位置的右边。第二个数组耗尽后，前面剩下的元素已经就位。

时间复杂度为 O(m+n)，额外空间 O(1)。

## 可提交的 C 解法

```c
void merge(int *nums1, int nums1Size, int m, int *nums2, int nums2Size, int n) {
    (void)nums2Size;
    int i = m - 1, j = n - 1, dest = nums1Size - 1;
    while (j >= 0) {
        if (i >= 0 && nums1[i] > nums2[j]) {
            nums1[dest] = nums1[i--];
        } else {
            nums1[dest] = nums2[j--];
        }
        --dest;
    }
}
```

## 在本地运行

把上面的解法和下面的测试依次保存到 `solution.c`。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，所有断言通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    int a[4] = {2, 6}, b[] = {1, 5};
    merge(a, 4, 2, b, 2, 2);
    assert(a[0] == 1 && a[1] == 2 && a[2] == 5 && a[3] == 6);
    int empty[2] = {0};
    merge(empty, 2, 0, b, 2, 2);
    assert(empty[0] == 1 && empty[1] == 5);
    return 0;
}
```

## 动手练习

用 [0, 2, 0]、m=2 和 [1] 试一次。为什么只能根据 m 判断哪些位置有效？

[回读 · 反转字符串](../07-reverse-string/) · [继续阅读 · 字符串中的第一个唯一字符](../09-first-unique-character-in-a-string/)
