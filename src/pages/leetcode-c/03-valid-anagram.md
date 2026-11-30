---
layout: ../../layouts/SeriesPage.astro
title: 03 · 有效的字母异位词
description: 字符数组、字符串结束符与计数
---

# 03 · 有效的字母异位词

[C 版目录](../) · [同题 Python 版](../../leetcode-python/03-valid-anagram/)

## 本篇会用到的 C 写法

C 字符串以 `\0` 结尾。`s[i] != '\0'` 表示还没读到末尾。`int counts[26] = {0};` 把全部计数初始化为 0。在 LeetCode 使用的 ASCII 环境中，`s[i] - 'a'` 把小写字母映射为 0 到 25 的下标。

## 题意与思路

判断两个只含小写英文字母的字符串能否通过重排变成彼此。[LeetCode 第 242 题](https://leetcode.com/problems/valid-anagram/)

先为第一个字符串的每个字母加一，再为第二个字符串的每个字母减一。若输入为 `aab` 和 `abb`，最后 a 的计数为 1，b 为 −1，说明次数不同。总时间 O(m+n)，26 个整数占用常数空间。

## 可提交的 C 解法

```c
#include <stdbool.h>
#include <stddef.h>

bool isAnagram(char *s, char *t) {
    int counts[26] = {0};
    for (size_t i = 0; s[i] != '\0'; ++i) {
        ++counts[s[i] - 'a'];
    }
    for (size_t i = 0; t[i] != '\0'; ++i) {
        --counts[t[i] - 'a'];
    }
    for (int i = 0; i < 26; ++i) {
        if (counts[i] != 0) {
            return false;
        }
    }
    return true;
}
```

## 在本地运行

将上面的解法和下面的测试依次保存到 `solution.c`。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，断言全部通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    assert(isAnagram("aabc", "caba"));
    assert(!isAnagram("aab", "abb"));
    assert(!isAnagram("a", "aa"));
    return 0;
}
```

## 动手练习

手算 `a` 和 `aa` 的最终计数，解释为什么这份代码也能判断长度不同的输入。
