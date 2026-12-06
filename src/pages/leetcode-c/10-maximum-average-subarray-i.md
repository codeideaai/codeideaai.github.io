---
layout: ../../layouts/SeriesPage.astro
title: 10 · 子数组最大平均数 I
description: C 解题笔记，窗口右移时只更新两项。附语法示例、完整解法与本地测试。
---

# 10 · 子数组最大平均数 I

[返回专栏目录](../) · [同题 Python 版](../../leetcode-python/10-maximum-average-subarray-i/)

## 本篇会用到的 C 写法

### 在除法之前转换成 double

两个整数做除法时，C 会舍去小数部分。先把其中一个操作数转成 `double`，这次除法就会使用浮点数。

```c
#include <stdio.h>

int main(void) {
    int sum = -5;
    printf("%d %.1f\n", sum / 2, (double)sum / 2);
    return 0;
}
```

单独保存为 `demo.c`，运行 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo`，可以看到下面的输出。

```text
-2 -2.5
```

## 题意

给定整数数组 nums 和正整数 k，从所有恰好包含 k 个连续元素的片段中，返回最大的算术平均值。

记数组长度为 `n`。片段中的元素必须相邻，长度恰好为 `k`。答案与真实最大平均值的绝对误差须小于 `10⁻⁵`。

### 示例 1

**输入**　`nums = [1,12,-5,-6,50,3], k = 4`

**输出**　`12.75000`

**解释**　三个连续片段的平均值依次为 0.5、12.75 和 10.5。最大值来自 `(12 - 5 - 6 + 50) / 4 = 51 / 4 = 12.75`。

### 示例 2

**输入**　`nums = [5], k = 1`

**输出**　`5.00000`

**解释**　只有一个长度为 1 的片段，平均值就是 5。

### 提示

- `n == nums.length`
- `1 ≤ k ≤ n ≤ 10⁵`
- `−10⁴ ≤ nums[i] ≤ 10⁴`

### 补充示例 1

**输入**　`nums = [4, -2, 7, 1], k = 2`

**输出**　`4.0`

**解释**　最后两个数的平均值最大。

### 补充示例 2

**输入**　`nums = [-3, -2], k = 2`

**输出**　`-2.5`

**解释**　只有一个窗口，结果可以为负数。

[LeetCode 第 643 题](https://leetcode.com/problems/maximum-average-subarray-i/)

## 窗口右移时只更新两项

在 [4, -2, 7, 1] 中取 k=2，窗口和依次是 2、5、8。第二次移动时减去离开的 -2，再加上进入的 1。窗口长度相同，只在最后除一次即可。最大值从首个窗口开始，才能处理全负数组。

时间复杂度为 O(n)，额外空间 O(1)。

## 可提交的 C 解法

```c
double findMaxAverage(int *nums, int numsSize, int k) {
    long long sum = 0;
    for (int i = 0; i < k; ++i) {
        sum += nums[i];
    }
    long long best = sum;
    for (int i = k; i < numsSize; ++i) {
        sum += nums[i] - nums[i - k];
        if (sum > best) {
            best = sum;
        }
    }
    return (double)best / k;
}
```

## 在本地运行

把上面的解法和下面的测试依次保存到 `solution.c`。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，所有断言通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    int a[] = {4, -2, 7, 1}, b[] = {-3, -2};
    assert(findMaxAverage(a, 4, 2) == 4.0);
    assert(findMaxAverage(b, 2, 2) == -2.5);
    assert(findMaxAverage(a, 4, 1) == 7.0);
    return 0;
}
```

## 动手练习

把初始最大和改成 0，再用全负数组运行，观察哪条断言失败。

[回读 · 字符串中的第一个唯一字符](../09-first-unique-character-in-a-string/) · [继续阅读 · 反转链表](../11-reverse-linked-list/)
