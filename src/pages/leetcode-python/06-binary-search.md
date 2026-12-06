---
layout: ../../layouts/SeriesPage.astro
title: 06 · 二分查找
description: Python 解题笔记，每次排除半个区间。附语法示例、完整解法与本地测试。
---

# 06 · 二分查找

[返回专栏目录](../) · [同题 C 版](../../leetcode-c/06-binary-search/)

## 本篇会用到的 Python 写法

### 用 // 选中间下标

`//` 向下取整。`while` 在每轮开始前检查条件。下面每次把左端点移到中点右边，观察最后一轮只剩哪个位置。

```python
left, right = 0, 3
while left <= right:
    mid = (left + right) // 2
    print(mid)
    left = mid + 1
```

单独保存为 `demo.py`，运行 `python3 demo.py`，可以看到下面的输出。

```text
1
2
3
```

## 题意

给定严格递增的整数数组 nums 和整数 target。找到目标时返回从 0 开始的下标，找不到就返回 -1。要求查找时间为 O(log n)。

### 示例 1

**输入**　`nums = [-1,0,3,5,9,12], target = 9`

**输出**　`4`

**解释**　从 0 开始计数，第五个元素 9 的下标是 4。

### 示例 2

**输入**　`nums = [-1,0,3,5,9,12], target = 2`

**输出**　`-1`

**解释**　2 介于 0 和 3 之间，数组里没有这个值。

### 提示

- `1 ≤ nums.length ≤ 10⁴`
- `−10⁴ < nums[i], target < 10⁴`
- 数组中没有重复值。
- 数组按升序排列。

### 补充示例 1

**输入**　`nums = [2, 5, 8, 12], target = 8`

**输出**　`2`

**解释**　下标 2 的元素是 8。

### 补充示例 2

**输入**　`nums = [5], target = 3`

**输出**　`-1`

**解释**　唯一的元素与目标不同。

[LeetCode 第 704 题](https://leetcode.com/problems/binary-search/)

## 每次排除半个区间

在 [2, 5, 8, 12] 中找 8。初始闭区间是 [0, 3]，中点下标 1 的值为 5，接下来只查 [2, 3]。新中点恰好是 2。左右端点相等时还剩一个候选，所以循环条件包含等号。每轮都排除已经检查过的中点。

时间复杂度为 O(log n)，额外空间 O(1)。

## 可提交的 Python3 解法

```python
class Solution:
    def search(self, nums: list[int], target: int) -> int:
        left, right = 0, len(nums) - 1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                return mid
            if nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1
        return -1
```

## 在本地运行

把上面的解法和下面的测试依次保存到 `solution.py`。运行 `python3 solution.py`，预期输出为 `全部断言通过`。

```python
sol = Solution()
assert sol.search([2, 5, 8, 12], 8) == 2
assert sol.search([5], 5) == 0
assert sol.search([5], 3) == -1
print("全部断言通过")
```

## 动手练习

把循环条件改成严格小于，用只有一个元素且刚好命中的输入检查结果。

[回读 · 移动零](../05-move-zeroes/) · [继续阅读 · 反转字符串](../07-reverse-string/)
