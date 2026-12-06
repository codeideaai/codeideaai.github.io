---
layout: ../../layouts/SeriesPage.astro
title: 10 · 子数组最大平均数 I
description: Python 解题笔记，窗口右移时只更新两项。附语法示例、完整解法与本地测试。
---

# 10 · 子数组最大平均数 I

[返回专栏目录](../) · [同题 C 版](../../leetcode-c/10-maximum-average-subarray-i/)

## 本篇会用到的 Python 写法

### 用 max 保存较大的和

`+=` 更新已有变量。`max` 返回较大值，`/` 保留除法的小数部分。下面把窗口从前两个数移到后两个数。

```python
nums = [4, -2, 7]
total = nums[0] + nums[1]
best = total
total += nums[2] - nums[0]
print(max(best, total) / 2)
```

单独保存为 `demo.py`，运行 `python3 demo.py`，可以看到下面的输出。

```text
2.5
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

## 可提交的 Python3 解法

```python
class Solution:
    def findMaxAverage(self, nums: list[int], k: int) -> float:
        total = 0
        for i in range(k):
            total += nums[i]
        best = total
        for i in range(k, len(nums)):
            total += nums[i] - nums[i - k]
            best = max(best, total)
        return best / k
```

## 在本地运行

把上面的解法和下面的测试依次保存到 `solution.py`。运行 `python3 solution.py`，预期输出为 `全部断言通过`。

```python
sol = Solution()
assert sol.findMaxAverage([4, -2, 7, 1], 2) == 4.0
assert sol.findMaxAverage([-3, -2], 2) == -2.5
assert sol.findMaxAverage([7], 1) == 7.0
print("全部断言通过")
```

## 动手练习

把初始最大和改成 0，再用全负数组运行，观察哪条断言失败。

[回读 · 字符串中的第一个唯一字符](../09-first-unique-character-in-a-string/) · [继续阅读 · 反转链表](../11-reverse-linked-list/)
