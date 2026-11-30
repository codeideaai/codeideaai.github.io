---
layout: ../../layouts/SeriesPage.astro
title: 01 · 两数之和
description: 数组下标、指针与动态内存
---

# 01 · 两数之和

[C 版目录](../) · [同题 Python 版](../../leetcode-python/01-two-sum/)

## 本篇会用到的 C 写法

下面每个小例子都可以单独保存为 `demo.c`，用 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo` 运行。

### 用下标取元素，用参数传长度

数组下标从 0 开始。调用函数时，数组名可以传给指针参数。函数还需要知道可以读取多少个元素，所以调用者把长度一起传进去。

```c
#include <stdio.h>
static int last(const int *values, int length) {
    return values[length - 1];
}

int main(void) {
    int values[] = {4, 9, 6};
    printf("%d\n", last(values, 3));
    return 0;
}
```

运行结果

```text
6
```

### 用地址把结果写回调用者

`&size` 取出变量的地址。参数 `int *out` 接收这个地址，`*out = 2` 就会改到调用者的变量。两数之和用同样的方式写回结果数组的长度。

```c
#include <stdio.h>
static void setSize(int *out) {
    *out = 2;
}

int main(void) {
    int size = 0;
    setSize(&size);
    printf("%d\n", size);
    return 0;
}
```

运行结果

```text
2
```

### 用 malloc 分配两个整数的位置

`sizeof *pair` 是一个元素占用的字节数。`malloc()` 分配的空间在函数返回后仍可使用。分配成功后才能写入元素，调用者读完后用 `free()` 释放。

```c
#include <stdio.h>
#include <stdlib.h>

static int *makePair(void) {
    int *pair = malloc(2 * sizeof *pair);
    if (pair != NULL) {
        pair[0] = 3;
        pair[1] = 5;
    }
    return pair;
}

int main(void) {
    int *pair = makePair();
    if (pair == NULL) {
        return 1;
    }
    printf("%d %d\n", pair[0], pair[1]);
    free(pair);
    return 0;
}
```

运行结果

```text
3 5
```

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
