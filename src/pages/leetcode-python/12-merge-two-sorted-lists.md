---
layout: ../../layouts/SeriesPage.astro
title: 12 · 合并两个有序链表
description: Python 解题笔记，让尾节点始终指向已合并部分的末尾。附语法示例、完整解法与本地测试。
---

# 12 · 合并两个有序链表

[返回专栏目录](../) · [同题 C 版](../../leetcode-c/12-merge-two-sorted-lists/)

## 本篇会用到的 Python 写法

### 区分移动变量和连接节点

`tail.next = node` 修改节点之间的链接，`tail = node` 让变量指向新尾部。下面用标准库的简单对象演示这两步。

```python
from types import SimpleNamespace

dummy = SimpleNamespace(next=None)
tail = dummy
node = SimpleNamespace(val=7, next=None)
tail.next = node
tail = node
print(dummy.next.val, tail is node)
```

单独保存为 `demo.py`，运行 `python3 demo.py`，可以看到下面的输出。

```text
7 True
```

## 题意

给定两条按非递减顺序排列的单链表 list1 和 list2，重新连接已有节点，返回合并后有序链表的头节点。示例用节点值序列表示链表。

### 示例 1

**输入**　`list1 = [1,2,4], list2 = [1,3,4]`

**输出**　`[1,1,2,3,4,4]`

**解释**　两条链表分别为 `1 → 2 → 4` 和 `1 → 3 → 4`。把六个节点串成一条链，两个 1 和两个 4 都要保留。

### 示例 2

**输入**　`list1 = [], list2 = []`

**输出**　`[]`

**解释**　两条链表都为空，合并后仍为空。

### 示例 3

**输入**　`list1 = [], list2 = [0]`

**输出**　`[0]`

**解释**　第一条链表为空，直接返回第二条链表中值为 0 的节点。

### 提示

- 每条链表分别包含 0 到 50 个节点。
- `−100 ≤ Node.val ≤ 100`
- 两条链表的节点值均按非递减顺序排列。

### 补充示例 1

**输入**　`list1 = [1, 4], list2 = [2, 4]`

**输出**　`[1, 2, 4, 4]`

**解释**　两个值为 4 的节点都要保留。

### 补充示例 2

**输入**　`list1 = [], list2 = [7]`

**输出**　`[7]`

**解释**　直接返回第二条链表的头节点。

[LeetCode 第 21 题](https://leetcode.com/problems/merge-two-sorted-lists/)

## 让尾节点始终指向已合并部分的末尾

合并 1 → 4 与 2 → 3 时，依次接上 1、2、3，第二条链表这时已经用完，直接接上第一条剩余的 4。用一个临时哨兵节点放在最前面，第一次插入和后续插入就能共用同一套操作。返回时跳过哨兵。

时间复杂度为 O(m+n)，额外空间 O(1)。

## 本地运行前先定义节点

LeetCode 已提供 `ListNode`。在本地新建 `solution.py`，先写入以下定义，再追加解法和测试。提交时只复制下一节的解法。

```python
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
```

## 可提交的 Python3 解法

```python
class Solution:
    def mergeTwoLists(self, list1, list2):
        dummy = ListNode(0)
        tail = dummy
        while list1 is not None and list2 is not None:
            if list1.val <= list2.val:
                tail.next = list1
                list1 = list1.next
            else:
                tail.next = list2
                list2 = list2.next
            tail = tail.next
        tail.next = list1 if list1 is not None else list2
        return dummy.next
```

## 在本地运行

把上面的解法和下面的测试依次追加到节点定义后面。运行 `python3 solution.py`，预期输出为 `全部断言通过`。

```python
sol = Solution()
a, b = ListNode(2), ListNode(2)
a.next = ListNode(4)
assert sol.mergeTwoLists(a, b) is a
assert a.next is b and b.next.val == 4 and b.next.next is None
assert sol.mergeTwoLists(None, b) is b
assert sol.mergeTwoLists(None, None) is None
print("全部断言通过")
```

## 动手练习

两条链表的首值都为 2 时，哪条链表的节点先接入？把小于等于改成小于，观察节点身份和输出值。

[回读 · 反转链表](../11-reverse-linked-list/) · [继续阅读 · 二叉树的最大深度](../13-maximum-depth-of-binary-tree/)
