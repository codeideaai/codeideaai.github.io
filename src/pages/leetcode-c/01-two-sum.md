---
layout: ../../layouts/SeriesPage.astro
title: 01 · 两数之和
description: 数组下标、指针与动态内存
---

# 01 · 两数之和

[C 版目录](../) · [同题 Python 版](../../leetcode-python/01-two-sum/)

## 本篇会用到的 C 写法

`nums[i]` 读取第 i 个元素，下标从 0 开始。函数参数 `int *nums` 指向数组首元素，长度由 `numsSize` 单独传入。`*returnSize = 2` 通过指针把结果长度写回给调用者。返回两个下标需要分配能在函数结束后继续使用的空间，调用者用完后调用 `free()`。

## 题意与思路

给定目标值，从整数数组中找出两个不同位置，使它们的值相加等于目标值。题目保证恰好一组答案。[LeetCode 第 1 题](https://leetcode.com/problems/two-sum/)

固定下标 i，让 j 从 i + 1 开始检查。对于 `[3, 3]` 和目标 6，这样会选到两个不同位置。最多检查 n(n−1)/2 对，时间 O(n²)，除两个返回值外只用常数空间。

## 可提交的 C 解法

```c
#include <stdlib.h>

int *twoSum(int *nums, int numsSize, int target, int *returnSize) {
    *returnSize = 0;
    for (int i = 0; i < numsSize; ++i) {
        for (int j = i + 1; j < numsSize; ++j) {
            if ((long long)nums[i] + nums[j] == target) {
                int *indices = malloc(2 * sizeof *indices);
                if (indices == NULL) {
                    return NULL;
                }
                indices[0] = i;
                indices[1] = j;
                *returnSize = 2;
                return indices;
            }
        }
    }
    return NULL;
}
```

## 在本地运行

将上面的解法和下面的测试依次保存到 `solution.c`。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，断言全部通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    int nums[] = {4, 1, 8, 3};
    int size;
    int *pair = twoSum(nums, 4, 11, &size);
    assert(pair && size == 2 && pair[0] == 2 && pair[1] == 3);
    free(pair);

    int repeated[] = {3, 3};
    pair = twoSum(repeated, 2, 6, &size);
    assert(pair && size == 2 && pair[0] == 0 && pair[1] == 1);
    free(pair);
    return 0;
}
```

## 动手练习

把内层循环的起点改成 i，然后用两个 3 的用例检查返回下标。
