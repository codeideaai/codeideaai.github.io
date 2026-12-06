---
layout: ../../layouts/SeriesPage.astro
title: 05 · 移动零
description: 用 Python 的下标赋值和双指针原地移动零。
---

# 05 · 移动零

[返回专栏目录](../) · [同题 C 版](../../leetcode-c/05-move-zeroes/)

## 本篇会用到的 Python 写法

### 用下标改写列表

两个变量可以指向同一个列表。通过下标赋值后，另一个变量也能读到改动。这正是题目要求的原地修改。

```python
nums = [0, 7]
original = nums
nums[0] = nums[1]
print(original)  # [7, 7]
```

### 用 range 从指定位置填零

`range(start, stop)` 包含起点，走到终点前停止。如果起点已经等于列表长度，循环就执行零次。

```python
nums = [7, 4, 4]
for i in range(2, len(nums)):
    nums[i] = 0
print(nums)  # [7, 4, 0]
```

## 题意

给定整数数组 nums，把所有零移到末尾，保持非零元素原有的相对顺序。必须直接修改传入的数组，不能复制整份数组。评测检查修改后的内容。

### 示例 1

**输入**　`nums = [0,1,0,3,12]`

**输出**　`[1,3,12,0,0]`

**解释**　按原顺序留下 1、3、12，再在原数组末尾补两个零。

### 示例 2

**输入**　`nums = [0]`

**输出**　`[0]`

**解释**　数组只有一个零，已经满足要求。

### 提示

- `1 ≤ nums.length ≤ 10⁴`
- `−2³¹ ≤ nums[i] ≤ 2³¹ − 1`

### 进阶

在满足原地修改和相对顺序不变的前提下，怎样让整个过程的操作总次数尽可能少？

### 补充示例 1

**输入**　`nums = [0, -2, 0, 5]`

**输出**　`[-2, 5, 0, 0]`

**解释**　两个零都移到末尾，-2 仍在 5 前面。

[LeetCode 第 283 题](https://leetcode.com/problems/move-zeroes/)

## 解题思路

用两个下标分工。`read` 逐个读元素，`write` 指向下一个非零元素该写入的位置。读到零就跳过，读到非零值就写到 `write` 并把它向后移一格。

| 读到的值 | 动作 | 操作后的数组 |
| --- | --- | --- |
| 0 | 跳过 | `[0, -2, 0, 5]` |
| -2 | 写入下标 0 | `[-2, -2, 0, 5]` |
| 0 | 跳过 | `[-2, -2, 0, 5]` |
| 5 | 写入下标 1 | `[-2, 5, 0, 5]` |

此时 `write` 等于 2。前两个位置已经按原顺序放好了非零值，从下标 2 开始的部分仍有旧值，需要全部填零。扫描过程中 `write` 至多赶上 `read`，所以写入时不会覆盖还没读过的元素。总时间为 O(n)，额外空间为 O(1)。

## 可提交的 Python3 解法

```python
class Solution:
    def moveZeroes(self, nums: list[int]) -> None:
        write = 0
        for read in range(len(nums)):
            if nums[read] != 0:
                nums[write] = nums[read]
                write += 1
        for i in range(write, len(nums)):
            nums[i] = 0
```

## 在本地运行

把解法与下面的断言依次保存到 `move_zeroes.py`，运行 `python3 move_zeroes.py`。断言直接检查传入的列表。

```python
for nums, expected in [
    ([0, -2, 0, 5], [-2, 5, 0, 0]),
    ([3, 3], [3, 3]),
    ([0, 0], [0, 0]),
    ([4, 0], [4, 0]),
]:
    assert Solution().moveZeroes(nums) is None
    assert nums == expected
print("全部断言通过")
```

## 动手练习

输入换成 `[0, 4, 0, 4]`，先写下第一轮扫描结束时数组的内容，再写下补零后的结果。把这个例子加入测试，验证两个 4 都保留了下来。

[回读 · 有效的括号](../04-valid-parentheses/)

[继续阅读 · 二分查找](../06-binary-search/)
