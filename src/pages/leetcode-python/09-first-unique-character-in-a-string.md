---
layout: ../../layouts/SeriesPage.astro
title: 09 · 字符串中的第一个唯一字符
description: Python 解题笔记，先计数，再按原顺序查找。附语法示例、完整解法与本地测试。
---

# 09 · 字符串中的第一个唯一字符

[返回专栏目录](../) · [同题 C 版](../../leetcode-c/09-first-unique-character-in-a-string/)

## 本篇会用到的 Python 写法

### 把 Counter 和 enumerate 放在一起

`Counter` 记录次数，`enumerate` 同时给出下标和字符。下面把每个位置及其字符的总次数一起打印出来。

```python
from collections import Counter

counts = Counter("aba")
for i, ch in enumerate("aba"):
    print(i, ch, counts[ch])
```

单独保存为 `demo.py`，运行 `python3 demo.py`，可以看到下面的输出。

```text
0 a 2
1 b 1
2 a 2
```

## 题意

在只含小写英文字母的字符串中，返回第一个只出现一次的字符下标。找不到时返回 -1。[LeetCode 第 387 题](https://leetcode.com/problems/first-unique-character-in-a-string/)

## 先计数，再按原顺序查找

读到 swiss 的第一个 s 时，还不知道末尾也有一个 s。先统计完整字符串，再从头看，s 出现三次，w 只出现一次，所以返回 1。第二遍沿原字符串走，就能保证得到最早的位置。

时间复杂度为 O(n)，固定字母表下额外空间 O(1)。

## 可提交的 Python3 解法

```python
from collections import Counter

class Solution:
    def firstUniqChar(self, s: str) -> int:
        counts = Counter(s)
        for i, ch in enumerate(s):
            if counts[ch] == 1:
                return i
        return -1
```

## 在本地运行

把上面的解法和下面的测试依次保存到 `solution.py`。运行 `python3 solution.py`，预期输出为 `全部断言通过`。

```python
sol = Solution()
assert sol.firstUniqChar("swiss") == 1
assert sol.firstUniqChar("aabb") == -1
assert sol.firstUniqChar("zaaab") == 0
print("全部断言通过")
```

## 动手练习

输入 zaaab 时，按字母表顺序找和按原字符串顺序找，分别会选中哪个字符？

[回读 · 合并两个有序数组](../08-merge-sorted-array/) · [继续阅读 · 子数组最大平均数 I](../10-maximum-average-subarray-i/)
