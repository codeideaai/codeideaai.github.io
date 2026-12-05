---
layout: ../../layouts/SeriesPage.astro
title: 08 · 合并两个有序数组
description: Python 解题笔记，最大的数先写到末尾。附语法示例、完整解法与本地测试。
---

# 08 · 合并两个有序数组

[返回专栏目录](../) · [同题 C 版](../../leetcode-c/08-merge-sorted-array/)

## 本篇会用到的 Python 写法

### 用倒序下标写入预留位置

`range(3, 1, -1)` 每次减一，依次产生 3 和 2。Python 的负下标会从末尾取值，所以在访问已经耗尽的一侧前要先检查下标。

```python
nums = [2, 6, 0, 0]
for i in range(3, 1, -1):
    nums[i] = nums[i - 2]
print(nums)
```

单独保存为 `demo.py`，运行 `python3 demo.py`，可以看到下面的输出。

```text
[2, 6, 2, 6]
```

## 题意

两个数组都按非递减顺序排列。第一个数组共有 m+n 个位置，前 m 个有效，剩下的留给第二个数组的 n 个值。把合并结果写回第一个数组。[LeetCode 第 88 题](https://leetcode.com/problems/merge-sorted-array/)

## 最大的数先写到末尾

把 [2, 6, 0, 0] 和 [1, 5] 合并。先将 6 写到下标 3，再把 5 写到下标 2，接着写 2、1。只要第二个数组还有元素，写入位置就在第一个数组待读位置的右边。第二个数组耗尽后，前面剩下的元素已经就位。

时间复杂度为 O(m+n)，额外空间 O(1)。

## 可提交的 Python3 解法

```python
class Solution:
    def merge(self, nums1: list[int], m: int, nums2: list[int], n: int) -> None:
        i, j = m - 1, n - 1
        for dest in range(m + n - 1, -1, -1):
            if j < 0:
                break
            if i >= 0 and nums1[i] > nums2[j]:
                nums1[dest] = nums1[i]
                i -= 1
            else:
                nums1[dest] = nums2[j]
                j -= 1
```

## 在本地运行

把上面的解法和下面的测试依次保存到 `solution.py`。运行 `python3 solution.py`，预期输出为 `全部断言通过`。

```python
sol = Solution()
for a, m, b, expected in [
    ([2, 6, 0, 0], 2, [1, 5], [1, 2, 5, 6]),
    ([0], 0, [-1], [-1]),
    ([3], 1, [], [3]),
]:
    sol.merge(a, m, b, len(b))
    assert a == expected
print("全部断言通过")
```

## 动手练习

用 [0, 2, 0]、m=2 和 [1] 试一次。为什么只能根据 m 判断哪些位置有效？

[回读 · 反转字符串](../07-reverse-string/) · [继续阅读 · 字符串中的第一个唯一字符](../09-first-unique-character-in-a-string/)
