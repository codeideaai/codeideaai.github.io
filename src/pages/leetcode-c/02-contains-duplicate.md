---
layout: ../../layouts/SeriesPage.astro
title: 02 · 存在重复元素
description: 布尔值、qsort 与比较函数
---

# 02 · 存在重复元素

[C 版目录](../) · [同题 Python 版](../../leetcode-python/02-contains-duplicate/)

## 本篇会用到的 C 写法

C17 中的 `bool`、`true` 和 `false` 来自 `<stdbool.h>`。`qsort()` 接收数组首地址、元素个数、每个元素占用的字节数和比较函数。比较函数接收两个 `const void *`，把它们当作指向整数的只读指针后，就可以用 `*` 读取数值。

## 题意与思路

只要数组中有一个值出现至少两次，就返回 true。[LeetCode 第 217 题](https://leetcode.com/problems/contains-duplicate/)

先原地排序，相等的值就会相邻。例如 `[4, -2, 4]` 排序后是 `[-2, 4, 4]`，最后两个值相等。此解法会改变输入顺序。扫描耗时 O(n)，总时间和额外空间取决于库的排序实现，常见比较排序耗时 O(n log n)。

## 可提交的 C 解法

```c
#include <stdbool.h>
#include <stdlib.h>

static int compareInts(const void *left, const void *right) {
    int a = *(const int *)left;
    int b = *(const int *)right;
    return (a > b) - (a < b);
}

bool containsDuplicate(int *nums, int numsSize) {
    qsort(nums, (size_t)numsSize, sizeof *nums, compareInts);
    for (int i = 1; i < numsSize; ++i) {
        if (nums[i] == nums[i - 1]) {
            return true;
        }
    }
    return false;
}
```

## 在本地运行

将上面的解法和下面的测试依次保存到 `solution.c`。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，断言全部通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    int repeated[] = {4, -2, 4};
    int distinct[] = {3, 0, -1};
    int single[] = {7};
    assert(containsDuplicate(repeated, 3));
    assert(!containsDuplicate(distinct, 3));
    assert(!containsDuplicate(single, 1));
    return 0;
}
```

## 动手练习

分别用 a 小于、等于和大于 b 的值手算比较函数的结果。再想想直接返回 `a - b` 时，两个相差很大的整数可能发生什么。
