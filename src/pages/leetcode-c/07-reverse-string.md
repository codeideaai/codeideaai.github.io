---
layout: ../../layouts/SeriesPage.astro
title: 07 · 反转字符串
description: C 解题笔记，从两端向中间交换。附语法示例、完整解法与本地测试。
---

# 07 · 反转字符串

[返回专栏目录](../) · [同题 Python 版](../../leetcode-python/07-reverse-string/)

## 本篇会用到的 C 写法

### 用临时变量保存旧值

`char word[]` 创建可写数组。先把首字符存到临时变量里，再覆盖首位置。题目传入的字符数组由长度限定，解题时按下标读取即可。

```c
#include <stdio.h>

int main(void) {
    char word[] = "cat";
    char first = word[0];
    word[0] = word[2];
    word[2] = first;
    puts(word);
    return 0;
}
```

单独保存为 `demo.c`，运行 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo`，可以看到下面的输出。

```text
tac
```

## 题意

给定字符数组，直接在原数组中把字符顺序反过来。[LeetCode 第 344 题](https://leetcode.com/problems/reverse-string/)

## 从两端向中间交换

以 abcde 为例，交换 a 和 e 得到 ebcda，再交换 b 和 d 得到 edcba。每轮两端各有一个字符就位。左右下标相遇时，中间字符已经在正确位置。

时间复杂度为 O(n)，额外空间 O(1)。

## 可提交的 C 解法

```c
void reverseString(char *s, int sSize) {
    int left = 0, right = sSize - 1;
    while (left < right) {
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;
        ++left;
        --right;
    }
}
```

## 在本地运行

把上面的解法和下面的测试依次保存到 `solution.c`。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，所有断言通过时程序正常退出。

```c
#include <assert.h>
#include <string.h>

int main(void) {
    char word[] = "abcde";
    reverseString(word, 5);
    assert(strcmp(word, "edcba") == 0);
    char pair[] = {'a', 'b'};
    reverseString(pair, 2);
    assert(pair[0] == 'b' && pair[1] == 'a');
    return 0;
}
```

## 动手练习

用 abcd 手算每次交换后的结果。两端交错时如果再交换一次，哪两个字符会被换回去？

[回读 · 二分查找](../06-binary-search/) · [继续阅读 · 合并两个有序数组](../08-merge-sorted-array/)
