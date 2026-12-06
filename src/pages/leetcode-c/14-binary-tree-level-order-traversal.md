---
layout: ../../layouts/SeriesPage.astro
title: 14 · 二叉树的层序遍历
description: C 解题笔记，先确定本轮要取几个节点。附语法示例、完整解法与本地测试。
---

# 14 · 二叉树的层序遍历

[返回专栏目录](../) · [同题 Python 版](../../leetcode-python/14-binary-tree-level-order-traversal/)

## 本篇会用到的 C 写法

### 用两个下标管理队列，用指针数组保存行

`head` 指向下一个待读位置，`tail` 指向下一个可写位置。二者之差是剩余个数。下面用整数演示队列，再让 `rows[0]` 指向第一行。提交版队列保存节点地址，每行用 `malloc` 单独分配。`*returnSize` 写回行数，`*returnColumnSizes` 写回每行的长度数组。

```c
#include <stdio.h>

int main(void) {
    int queue[3] = {4, 9};
    int head = 0, tail = 2;
    int width = tail - head;
    int row[2];
    int *rows[] = {row};
    for (int i = 0; i < width; ++i) {
        rows[0][i] = queue[head++];
    }
    queue[tail++] = 2;
    printf("%d %d %d\n", rows[0][0], rows[0][1], tail - head);
    return 0;
}
```

单独保存为 `demo.c`，运行 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo`，可以看到下面的输出。

```text
4 9 1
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

LeetCode 已提供 `TreeNode`。在本地新建 `solution.c`，先写入以下定义，再追加解法和测试。提交时只复制下一节的解法。

```c
struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
};
```

## 可提交的 C 解法

```c
#include <stdlib.h>

int **levelOrder(struct TreeNode *root, int *returnSize, int **returnColumnSizes) {
    *returnSize = 0;
    *returnColumnSizes = NULL;
    if (!root) {
        return NULL;
    }

    // 题目最多有 2000 个节点，每个节点入队一次。
    enum { capacity = 2000 };
    struct TreeNode *queue[capacity];
    int **rows = malloc(capacity * sizeof *rows);
    int *sizes = malloc(capacity * sizeof *sizes);
    int levels = 0;
    if (!rows || !sizes) {
        goto cleanup;
    }

    int head = 0, tail = 0;
    queue[tail++] = root;
    while (head < tail) {
        int width = tail - head;
        rows[levels] = malloc((size_t)width * sizeof(int));
        if (!rows[levels]) {
            goto cleanup;
        }
        sizes[levels] = width;
        for (int i = 0; i < width; ++i) {
            struct TreeNode *node = queue[head++];
            rows[levels][i] = node->val;
            if (node->left) {
                queue[tail++] = node->left;
            }
            if (node->right) {
                queue[tail++] = node->right;
            }
        }
        ++levels;
    }
    *returnSize = levels;
    *returnColumnSizes = sizes;
    return rows;

cleanup:
    for (int i = 0; i < levels; ++i) {
        free(rows[i]);
    }
    free(rows);
    free(sizes);
    return NULL;
}
```

分配失败时，`goto cleanup` 统一释放已经创建的行和两个外层数组。成功返回后，调用者负责逐行释放，再释放行指针数组和长度数组。

## 在本地运行

把上面的解法和下面的测试依次追加到节点定义后面。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，所有断言通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    struct TreeNode leaf = {2, NULL, NULL};
    struct TreeNode left = {4, &leaf, NULL}, right = {9, NULL, NULL};
    struct TreeNode root = {8, &left, &right};
    int count, *sizes;
    int **rows = levelOrder(&root, &count, &sizes);
    assert(rows && count == 3);
    assert(sizes[0] == 1 && sizes[1] == 2 && sizes[2] == 1);
    assert(rows[0][0] == 8 && rows[1][0] == 4);
    assert(rows[1][1] == 9 && rows[2][0] == 2);
    for (int i = 0; i < count; ++i) {
        free(rows[i]);
    }
    free(rows);
    free(sizes);
    assert(levelOrder(NULL, &count, &sizes) == NULL);
    assert(count == 0 && sizes == NULL);
    return 0;
}
```

## 动手练习

让节点 9 也有一个右孩子 7，先写出第二轮结束时的队列，再加一条断言检查第三行。

[回读 · 二叉树的最大深度](../13-maximum-depth-of-binary-tree/) · [继续阅读 · 爬楼梯](../15-climbing-stairs/)
