---
layout: ../../layouts/SeriesPage.astro
title: 07 · 反转字符串
description: Python 解题笔记，从两端向中间交换。附语法示例、完整解法与本地测试。
---

# 07 · 反转字符串

[返回专栏目录](../) · [同题 C 版](../../leetcode-c/07-reverse-string/)

## 本篇会用到的 Python 写法

### 用多变量赋值交换元素

Python 先求出右边两个表达式的值，再依次写入左边的位置。这样第二次写入仍然能拿到原来的首字符。`-1` 表示最后一个位置。

```python
letters = list("cat")
letters[0], letters[-1] = letters[-1], letters[0]
print("".join(letters))
```

单独保存为 `demo.py`，运行 `python3 demo.py`，可以看到下面的输出。

```text
tac
```

## 题意

给定字符数组 s，把其中字符的顺序完全反转，直接修改原数组。评测检查修改后的数组，额外空间限 O(1)。

### 示例 1

**输入**　`s = ["h","e","l","l","o"]`

**输出**　`["o","l","l","e","h"]`

**解释**　交换首尾的 h 和 o，再交换 e 和倒数第二个 l，中间的 l 不动。

### 示例 2

**输入**　`s = ["H","a","n","n","a","h"]`

**输出**　`["h","a","n","n","a","H"]`

**解释**　首尾的 H 和 h 大小写不同，反转后小写 h 在开头，大写 H 在末尾。

### 提示

- `1 ≤ s.length ≤ 10⁵`
- 每个元素都是可打印的 ASCII 字符。

### 补充示例 1

**输入**　`s = ["c", "a", "t"]`

**输出**　`["t", "a", "c"]`

**解释**　首尾交换，中间的字符留在原位。

### 补充示例 2

**输入**　`s = ["x"]`

**输出**　`["x"]`

**解释**　单个字符反转后仍在原位。

[LeetCode 第 344 题](https://leetcode.com/problems/reverse-string/)

## 从两端向中间交换

以 abcde 为例，交换 a 和 e 得到 ebcda，再交换 b 和 d 得到 edcba。每轮两端各有一个字符就位。左右下标相遇时，中间字符已经在正确位置。

时间复杂度为 O(n)，额外空间 O(1)。

## 可提交的 Python3 解法

```python
class Solution:
    def reverseString(self, s: list[str]) -> None:
        left, right = 0, len(s) - 1
        while left < right:
            s[left], s[right] = s[right], s[left]
            left += 1
            right -= 1
```

## 在本地运行

把上面的解法和下面的测试依次保存到 `solution.py`。运行 `python3 solution.py`，预期输出为 `全部断言通过`。

```python
sol = Solution()
for word, expected in [("abcde", "edcba"), ("ab", "ba"), ("x", "x")]:
    letters = list(word)
    assert sol.reverseString(letters) is None
    assert "".join(letters) == expected
print("全部断言通过")
```

## 动手练习

用 abcd 手算每次交换后的结果。两端交错时如果再交换一次，哪两个字符会被换回去？

[回读 · 二分查找](../06-binary-search/) · [继续阅读 · 合并两个有序数组](../08-merge-sorted-array/)
