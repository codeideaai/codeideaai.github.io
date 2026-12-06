---
layout: ../../layouts/SeriesPage.astro
title: 15 · 爬楼梯
description: C 解题笔记，从最后一步倒推。附语法示例、完整解法与本地测试。
---

# 15 · 爬楼梯

[返回专栏目录](../) · [同题 Python 版](../../leetcode-python/15-climbing-stairs/)

## 本篇会用到的 C 写法

### 先算新值，再移动两个变量

用 `next` 临时保存和，然后依次赋值。若提前覆盖 previous，后面的加法就会重复使用 current。题目上限为 45，最大的结果可以放进 LeetCode 的 32 位有符号整数。

```c
#include <stdio.h>

int main(void) {
    int previous = 1, current = 2;
    int next = previous + current;
    previous = current;
    current = next;
    printf("%d %d\n", previous, current);
    return 0;
}
```

单独保存为 `demo.c`，运行 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo`，可以看到下面的输出。

```text
2 3
```

## 题意

从第 0 级出发，每次走一级或两级。给定台阶数 n，返回恰好走到第 n 级的不同走法总数。步长排列顺序不同算不同走法。

### 示例 1

**输入**　`n = 2`

**输出**　`2`

**解释**　两种走法分别是 `1 + 1` 和 `2`。

### 示例 2

**输入**　`n = 3`

**输出**　`3`

**解释**　三种走法分别是 `1 + 1 + 1`、`1 + 2` 和 `2 + 1`。后两种迈步顺序不同，要分开计数。

### 提示

- `1 ≤ n ≤ 45`

### 补充示例 2

**输入**　`n = 1`

**输出**　`1`

**解释**　只能走一级。

[LeetCode 第 70 题](https://leetcode.com/problems/climbing-stairs/)

## 从最后一步倒推

到第 4 级的最后一步，要么从第 3 级走一级，要么从第 2 级走两级。两类没有重叠，所以走法数相加。第 1 级有 1 种，第 2 级有 2 种，往后依次得到 3、5、8。每轮只需保存相邻两级的走法数。

时间复杂度为 O(n)，额外空间 O(1)。

## 可提交的 C 解法

```c
int climbStairs(int n) {
    if (n <= 2) {
        return n;
    }
    int previous = 1, current = 2;
    for (int step = 3; step <= n; ++step) {
        int next = previous + current;
        previous = current;
        current = next;
    }
    return current;
}
```

## 在本地运行

把上面的解法和下面的测试依次保存到 `solution.c`。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，所有断言通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    assert(climbStairs(1) == 1);
    assert(climbStairs(4) == 5);
    assert(climbStairs(45) == 1836311903);
    return 0;
}
```

## 动手练习

列出到第 4 级的全部走法，按最后一步的大小分组，检查两组分别有多少种。

[回读 · 二叉树的层序遍历](../14-binary-tree-level-order-traversal/)
