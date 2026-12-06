---
layout: ../../layouts/SeriesPage.astro
title: 11 · 反转链表
description: Python 解题笔记，改动链接前先保存下一站。附语法示例、完整解法与本地测试。
---

# 11 · 反转链表

[返回专栏目录](../) · [同题 C 版](../../leetcode-c/11-reverse-linked-list/)

## 本篇会用到的 Python 写法

### 对象引用和 next 属性

给变量赋一个节点对象时，变量会引用该对象。把后继保存在另一个变量里，再修改原节点的 `.next`，仍能通过保存的引用访问后继。`None` 表示链尾。

```python
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None


first = Node(1)
first.next = Node(2)
saved = first.next
first.next = None
print(saved.value, first.next)
```

单独保存为 `demo.py`，运行 `python3 demo.py`，可以看到下面的输出。

```text
2 None
```

## 题意

给定单链表头节点 head，将节点顺序反转，返回反转后的头节点。示例用从头到尾的节点值表示链表，空列表表示空链表。

### 示例 1

**输入**　`head = [1,2,3,4,5]`

**输出**　`[5,4,3,2,1]`

**解释**　原链表为 `1 → 2 → 3 → 4 → 5`。反转每条连接后，从新头节点 5 出发依次走到 4、3、2、1。

### 示例 2

**输入**　`head = [1,2]`

**输出**　`[2,1]`

**解释**　原来的尾节点 2 成为头节点，指向 1，节点 1 的后继为空。

### 示例 3

**输入**　`head = []`

**输出**　`[]`

**解释**　空链表没有节点，返回空指针。

### 提示

- 链表包含 0 到 5000 个节点。
- `−5000 ≤ Node.val ≤ 5000`

### 进阶

试着分别用迭代和递归反转链表。

### 补充示例 1

**输入**　`head = [4, 8, 2]`

**输出**　`[2, 8, 4]`

**解释**　原来的尾节点 2 成为新头节点。

[LeetCode 第 206 题](https://leetcode.com/problems/reverse-linked-list/)

## 改动链接前先保存下一站

反转 1 → 2 → 3 时，先记住节点 2，再断开 1 的后继。处理节点 2 时，先保存 3，再把 2 指向 1。最后把 3 指向 2。每轮结束后，prev 指向反转好的部分，head 指向待处理部分。

时间复杂度为 O(n)，额外空间 O(1)。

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
    def reverseList(self, head):
        prev = None
        while head is not None:
            following = head.next
            head.next = prev
            prev = head
            head = following
        return prev
```

## 在本地运行

把上面的解法和下面的测试依次追加到节点定义后面。运行 `python3 solution.py`，预期输出为 `全部断言通过`。

```python
sol = Solution()
a, b, c = ListNode(1), ListNode(2), ListNode(3)
a.next, b.next = b, c
assert sol.reverseList(a) is c
assert c.next is b and b.next is a and a.next is None
assert sol.reverseList(None) is None
print("全部断言通过")
```

## 动手练习

画出只有两个节点时第一轮结束后的两段链表。如果先改链接再读取后继，会丢掉哪一段？

[回读 · 子数组最大平均数 I](../10-maximum-average-subarray-i/) · [继续阅读 · 合并两个有序链表](../12-merge-two-sorted-lists/)
