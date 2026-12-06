---
layout: ../../layouts/SeriesPage.astro
title: 14 · 二叉树的层序遍历
description: Python 解题笔记，先确定本轮要取几个节点。附语法示例、完整解法与本地测试。
---

# 14 · 二叉树的层序遍历

[返回专栏目录](../) · [同题 C 版](../../leetcode-c/14-binary-tree-level-order-traversal/)

## 本篇会用到的 Python 写法

### 用 deque 从左侧取元素

`append()` 加到右端，`popleft()` 取出最左项。构造 `range(len(queue))` 时长度已经确定，所以本轮新入队的元素会留在队列里。每轮新建一个列表再加入结果，就形成了嵌套列表。

```python
from collections import deque

queue = deque([4, 9])
row = []
for _ in range(len(queue)):
    row.append(queue.popleft())
    queue.append(2)
print(row, list(queue))
```

单独保存为 `demo.py`，运行 `python3 demo.py`，可以看到下面的输出。

```text
[4, 9] [2, 2]
```

## 题意

给定二叉树根节点 root，按从上到下的顺序返回每一层的节点值，每层从左到右单独放入一个数组。输入按层列出节点值，null 表示缺失的孩子。

### 示例 1

**输入**　`root = [3,9,20,null,null,15,7]`

**输出**　`[[3],[9,20],[15,7]]`

**解释**　第一层只有根节点 3。第二层从左到右是 9、20。9 没有孩子，第三层只有 20 的两个孩子 15、7。

### 示例 2

**输入**　`root = [1]`

**输出**　`[[1]]`

**解释**　根节点独占一层，因此外层数组里只有一组 `[1]`。

### 示例 3

**输入**　`root = []`

**输出**　`[]`

**解释**　空树没有任何层，返回空数组。

### 提示

- 树中有 0 到 2000 个节点。
- `−1000 ≤ Node.val ≤ 1000`

### 补充示例 1

**输入**　`root = [8, 4, 9, 2, null, null, 7]`

**输出**　`[[8], [4, 9], [2, 7]]`

**解释**　第三层只有两个实际节点，输出跳过空位。

[LeetCode 第 102 题](https://leetcode.com/problems/binary-tree-level-order-traversal/)

## 先确定本轮要取几个节点

根 8 的左右孩子为 4、9，4 的左孩子为 2。第一轮只取 8，第二轮开始时队列里有 4、9。取出 4 后加入的 2 必须等到第三轮处理。固定每轮开始时的队列长度，结果就是 [[8], [4, 9], [2]]。

时间复杂度为 O(n)，队列和输出合计占 O(n) 空间。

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
from collections import deque

class Solution:
    def levelOrder(self, root):
        if root is None:
            return []
        queue = deque([root])
        result = []
        while queue:
            row = []
            for _ in range(len(queue)):
                node = queue.popleft()
                row.append(node.val)
                if node.left is not None:
                    queue.append(node.left)
                if node.right is not None:
                    queue.append(node.right)
            result.append(row)
        return result
```

## 在本地运行

把上面的解法和下面的测试依次追加到节点定义后面。运行 `python3 solution.py`，预期输出为 `全部断言通过`。

```python
sol = Solution()
root = TreeNode(8, TreeNode(4, TreeNode(2)), TreeNode(9))
assert sol.levelOrder(root) == [[8], [4, 9], [2]]
assert sol.levelOrder(None) == []
assert sol.levelOrder(TreeNode(0)) == [[0]]
print("全部断言通过")
```

## 动手练习

让节点 9 也有一个右孩子 7，先写出第二轮结束时的队列，再加一条断言检查第三行。

[回读 · 二叉树的最大深度](../13-maximum-depth-of-binary-tree/) · [继续阅读 · 爬楼梯](../15-climbing-stairs/)
