---
layout: ../../layouts/SeriesPage.astro
title: 05 · 移动零
description: 用 C 的下标赋值和双指针原地移动零。
---

# 05 · 移动零

[返回专栏目录](../) · [同题 Python 版](../../leetcode-python/05-move-zeroes/)

## 本篇会用到的 C 写法

### 通过指针修改调用者的数组

调用 `copySecond(nums)` 时，数组名会转换成首元素的地址。参数 `values` 接收这个地址，所以赋值会改到 `main()` 中的数组。`void` 表示函数不返回值。

```c
#include <stdio.h>

static void copySecond(int *values) {
    values[0] = values[1];
}

int main(void) {
    int nums[] = {0, 7};
    copySecond(nums);
    printf("%d %d\n", nums[0], nums[1]);  // 7 7
    return 0;
}
```

### 用长度限定写入范围

指针本身没有记录数组的元素个数，所以题目的函数还会收到参数 `numsSize`。下面用 `i < size` 限制下标，从第一个待填的位置一直写到数组末尾。

```c
#include <stdio.h>

int main(void) {
    int nums[] = {7, 4, 4};
    int size = 3;
    for (int i = 2; i < size; ++i) {
        nums[i] = 0;
    }
    printf("%d %d %d\n", nums[0], nums[1], nums[2]);  // 7 4 0
    return 0;
}
```

每个小例子可单独保存为 `demo.c`，运行 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo`，输出见注释。

## 题意与思路

把所有零移到末尾，直接修改原来的数组，同时保留非零元素的相对顺序。例如 `[0, -2, 0, 5]` 应变成 `[-2, 5, 0, 0]`。[LeetCode 第 283 题](https://leetcode.com/problems/move-zeroes/)

用两个下标分工。`read` 逐个读元素，`write` 指向下一个非零元素该写入的位置。读到零就跳过，读到非零值就写到 `write` 并把它向后移一格。

| 读到的值 | 动作 | 操作后的数组 |
| --- | --- | --- |
| 0 | 跳过 | `[0, -2, 0, 5]` |
| -2 | 写入下标 0 | `[-2, -2, 0, 5]` |
| 0 | 跳过 | `[-2, -2, 0, 5]` |
| 5 | 写入下标 1 | `[-2, 5, 0, 5]` |

此时 `write` 等于 2。前两个位置已经按原顺序放好了非零值，从下标 2 开始的部分仍有旧值，需要全部填零。扫描过程中 `write` 至多赶上 `read`，所以写入时不会覆盖还没读过的元素。总时间为 O(n)，额外空间为 O(1)。

## 可提交的 C 解法

```c
void moveZeroes(int *nums, int numsSize) {
    int write = 0;
    for (int read = 0; read < numsSize; ++read) {
        if (nums[read] != 0) {
            nums[write] = nums[read];
            ++write;
        }
    }
    for (int i = write; i < numsSize; ++i) {
        nums[i] = 0;
    }
}
```

## 在本地运行

把解法与下面的测试依次保存到 `solution.c`。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`。全部断言通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    int mixed[] = {0, -2, 0, 5};
    moveZeroes(mixed, 4);
    assert(mixed[0] == -2 && mixed[1] == 5);
    assert(mixed[2] == 0 && mixed[3] == 0);

    int repeated[] = {3, 3};
    moveZeroes(repeated, 2);
    assert(repeated[0] == 3 && repeated[1] == 3);

    int zeros[] = {0, 0};
    moveZeroes(zeros, 2);
    assert(zeros[0] == 0 && zeros[1] == 0);
    return 0;
}
```

## 动手练习

输入换成 `[0, 4, 0, 4]`，先写下第一轮扫描结束时数组的内容，再写下补零后的结果。把这个例子加入测试，验证两个 4 都保留了下来。

[回读 · 有效的括号](../04-valid-parentheses/)

[继续阅读 · 二分查找](../06-binary-search/)
