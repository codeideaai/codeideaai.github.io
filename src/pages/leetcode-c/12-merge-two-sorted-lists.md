---
layout: ../../layouts/SeriesPage.astro
title: 12 · 合并两个有序链表
description: C 解题笔记，让尾节点始终指向已合并部分的末尾。附语法示例、完整解法与本地测试。
---

# 12 · 合并两个有序链表

[返回专栏目录](../) · [同题 Python 版](../../leetcode-python/12-merge-two-sorted-lists/)

## 本篇会用到的 C 写法

### 用局部变量做哨兵

`tail` 开始时保存哨兵地址。接入节点后，移动 `tail` 就能继续追加。函数返回 `dummy.next`，这个指针指向调用者提供的节点，局部哨兵的生命周期到函数返回为止。

```c
#include <stdio.h>

int main(void) {
    struct Node { int val; struct Node *next; };
    struct Node dummy = {0, NULL}, node = {7, NULL};
    struct Node *tail = &dummy;
    tail->next = &node;
    tail = tail->next;
    printf("%d %d\n", dummy.next->val, tail == &node);
    return 0;
}
```

单独保存为 `demo.c`，运行 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo`，可以看到下面的输出。

```text
7 1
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

LeetCode 已提供 `ListNode`。在本地新建 `solution.c`，先写入以下定义，再追加解法和测试。提交时只复制下一节的解法。

```c
struct ListNode {
    int val;
    struct ListNode *next;
};
```

## 可提交的 C 解法

```c
#include <stddef.h>

struct ListNode *mergeTwoLists(struct ListNode *list1, struct ListNode *list2) {
    struct ListNode dummy = {0, NULL};
    struct ListNode *tail = &dummy;
    while (list1 && list2) {
        if (list1->val <= list2->val) {
            tail->next = list1;
            list1 = list1->next;
        } else {
            tail->next = list2;
            list2 = list2->next;
        }
        tail = tail->next;
    }
    tail->next = list1 ? list1 : list2;
    return dummy.next;
}
```

## 在本地运行

把上面的解法和下面的测试依次追加到节点定义后面。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，所有断言通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    struct ListNode end = {4, NULL}, a = {2, &end}, b = {2, NULL};
    assert(mergeTwoLists(&a, &b) == &a);
    assert(a.next == &b && b.next == &end && end.next == NULL);
    assert(mergeTwoLists(NULL, &b) == &b);
    assert(mergeTwoLists(NULL, NULL) == NULL);
    return 0;
}
```

## 动手练习

两条链表的首值都为 2 时，哪条链表的节点先接入？把小于等于改成小于，观察节点身份和输出值。

[回读 · 反转链表](../11-reverse-linked-list/) · [继续阅读 · 二叉树的最大深度](../13-maximum-depth-of-binary-tree/)
