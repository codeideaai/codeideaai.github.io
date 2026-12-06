---
layout: ../../layouts/SeriesPage.astro
title: 02 · 存在重复元素
description: 布尔值、qsort 与比较函数
---

# 02 · 存在重复元素

[C 版目录](../) · [同题 Python 版](../../leetcode-python/02-contains-duplicate/)

## 本篇会用到的 C 写法

下面每个小例子都可以单独保存为 `demo.c`，用 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo` 运行。

### 用 bool 保存比较结果

`<stdbool.h>` 提供 `bool`、`true` 和 `false`。`==` 比较两个值，结果可以直接保存在布尔变量里。

```c
#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int values[] = {4, 4};
    bool same = values[0] == values[1];
    puts(same ? "相等" : "不同");
    return 0;
}
```

运行结果

```text
相等
```

### 给 qsort 传一个比较函数

`qsort()` 依次接收数组、元素个数、单个元素的字节数和比较函数。库会把两个元素的地址传给比较函数。先用 `const int *` 接收地址，再用 `*` 读取整数。返回负数、零、正数分别表示左边更小、相等、更大。

```c
#include <stdio.h>
#include <stdlib.h>

static int compare(const void *left, const void *right) {
    const int *a = left;
    const int *b = right;
    return (*a > *b) - (*a < *b);
}

int main(void) {
    int values[] = {5, -1, 2};
    qsort(values, 3, sizeof values[0], compare);
    printf("%d %d %d\n", values[0], values[1], values[2]);
    return 0;
}
```

运行结果

```text
-1 2 5
```

## 题意

给定整数数组 nums，判断是否有一个值出现至少两次。有重复就返回真，所有值都只出现一次就返回假。

### 示例 1

**输入**　`nums = [1,2,3,1]`

**输出**　`true`

**解释**　下标 0 和 3 的值都是 1。

### 示例 2

**输入**　`nums = [1,2,3,4]`

**输出**　`false`

**解释**　四个整数各出现一次。

### 示例 3

**输入**　`nums = [1,1,1,3,3,4,3,2,4,2]`

**输出**　`true`

**解释**　1 出现了三次，3、4 和 2 也都重复出现。

### 提示

- `1 ≤ nums.length ≤ 10⁵`
- `−10⁹ ≤ nums[i] ≤ 10⁹`

### 补充示例 1

**输入**　`nums = [8, -2, 5, -2]`

**输出**　`true`

**解释**　两个 -2 相隔一个位置，仍然算重复。

### 补充示例 2

**输入**　`nums = [42]`

**输出**　`false`

**解释**　只有一个元素，无法重复。

[LeetCode 第 217 题](https://leetcode.com/problems/contains-duplicate/)

## 解题思路

先原地排序，相等的值就会相邻。例如 `[4, -2, 4]` 排序后是 `[-2, 4, 4]`，最后两个值相等。此解法会改变输入顺序。扫描耗时 O(n)，总时间和额外空间取决于库的排序实现，常见比较排序耗时 O(n log n)。

## 可提交的 C 解法

```c
#include <stdbool.h>
#include <stdlib.h>

static int compareInts(const void *left, const void *right) {
    int a = *(const int *)left;
    int b = *(const int *)right;
    return (a > b) - (a < b);
}

bool containsDuplicate(int *nums, int numsSize) {
    qsort(nums, (size_t)numsSize, sizeof *nums, compareInts);
    for (int i = 1; i < numsSize; ++i) {
        if (nums[i] == nums[i - 1]) {
            return true;
        }
    }
    return false;
}
```

## 在本地运行

将上面的解法和下面的测试依次保存到 `solution.c`。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，断言全部通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    int repeated[] = {4, -2, 4};
    int distinct[] = {3, 0, -1};
    int single[] = {7};
    assert(containsDuplicate(repeated, 3));
    assert(!containsDuplicate(distinct, 3));
    assert(!containsDuplicate(single, 1));
    return 0;
}
```

## 动手练习

分别用 a 小于、等于和大于 b 的值手算比较函数的结果。再想想直接返回 `a - b` 时，两个相差很大的整数可能发生什么。
