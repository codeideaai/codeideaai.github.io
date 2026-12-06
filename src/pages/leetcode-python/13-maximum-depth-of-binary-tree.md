---
layout: ../../layouts/SeriesPage.astro
title: 13 · 二叉树的最大深度
description: Python 解题笔记，记录通往最深叶子的路径。附语法示例、完整解法与本地测试。
---

# 13 · 二叉树的最大深度

[返回专栏目录](../) · [同题 C 版](../../leetcode-c/13-maximum-depth-of-binary-tree/)

## 本篇会用到的 Python 写法

### 从递归返回值到显式栈

下面用嵌套元组表示左右子树。空节点返回 0，非空节点取两边较大的深度再加一。很深的单链形树可能触及 Python 递归深度限制，提交版把待访问节点和深度组成元组放进列表，用 `pop()` 取出并解包。

```python
def depth(tree):
    if tree is None:
        return 0
    left, right = tree
    return 1 + max(depth(left), depth(right))


leaf = (None, None)
print(depth((leaf, None)))
```

单独保存为 `demo.py`，运行 `python3 demo.py`，可以看到下面的输出。

```text
2
```

## 题意

给定二叉树根节点 root，返回从根到最远叶子路径上的节点数。叶子没有孩子。示例按层列出节点值，null 表示该位置没有节点。

### 示例 1

**输入**　`root = [3,9,20,null,null,15,7]`

**输出**　`3`

**解释**　根节点 3 的左右孩子是 9 和 20，20 的孩子是 15 和 7。最长路径之一为 `3 → 20 → 15`，包含三个节点。

### 示例 2

**输入**　`root = [1,null,2]`

**输出**　`2`

**解释**　根节点 1 没有左孩子，右孩子为 2。路径 `1 → 2` 包含两个节点。

### 提示

- 树中有 0 到 10⁴ 个节点。
- `−100 ≤ Node.val ≤ 100`

### 补充示例 1

**输入**　`root = [8, 4, 9, null, 2]`

**输出**　`3`

**解释**　最长路径是 8 → 4 → 2，共三个节点。

[LeetCode 第 104 题](https://leetcode.com/problems/maximum-depth-of-binary-tree/)

## 记录通往最深叶子的路径

假设根为 8，左孩子为 4，右孩子为 9，4 还有一个孩子 2。左子树深度为 2，右子树为 1，加上根得到 3。沿一条路径向下走时，每经过一个孩子，深度就加一。

时间复杂度为 O(n)，深度优先遍历额外空间 O(h)，h 为树高。

## 本地运行前先定义节点

LeetCode 已提供 `TreeNode`。在本地新建 `solution.py`，先写入以下定义，再追加解法和测试。提交时只复制下一节的解法。

```python
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
```

## 可提交的 Python3 解法

```python
class Solution:
    def maxDepth(self, root):
        if root is None:
            return 0
        stack = [(root, 1)]
        deepest = 0
        while stack:
            node, depth = stack.pop()
            deepest = max(deepest, depth)
            if node.left is not None:
                stack.append((node.left, depth + 1))
            if node.right is not None:
                stack.append((node.right, depth + 1))
        return deepest
```

## 在本地运行

把上面的解法和下面的测试依次追加到节点定义后面。运行 `python3 solution.py`，预期输出为 `全部断言通过`。

```python
sol = Solution()
root = TreeNode(8, TreeNode(4, TreeNode(2)), TreeNode(9))
assert sol.maxDepth(root) == 3
assert sol.maxDepth(None) == 0
assert sol.maxDepth(TreeNode(1)) == 1
print("全部断言通过")
```

## 动手练习

给根节点再加一条更短的分支，观察为什么节点总数增加了，最大深度却没有变化。

[回读 · 合并两个有序链表](../12-merge-two-sorted-lists/) · [继续阅读 · 二叉树的层序遍历](../14-binary-tree-level-order-traversal/)
