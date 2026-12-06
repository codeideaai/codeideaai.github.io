---
layout: ../../layouts/SeriesPage.astro
title: 03 · 有效的字母异位词
description: 字符数组、字符串结束符与计数
---

# 03 · 有效的字母异位词

[C 版目录](../) · [同题 Python 版](../../leetcode-python/03-valid-anagram/)

## 本篇会用到的 C 写法

下面每个小例子都可以单独保存为 `demo.c`，用 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo` 运行。

### 遇到字符串的结束符就停下

`char word[] = "tea"` 会存入三个字母和一个结束符 `\0`。`size_t` 适合记录长度和下标。循环每次先检查当前字符，到结束符时退出。

```c
#include <stdio.h>

int main(void) {
    char word[] = "tea";
    size_t i = 0;
    while (word[i] != '\0') {
        ++i;
    }
    printf("%zu %zu\n", i, sizeof word);
    return 0;
}
```

运行结果

```text
3 4
```

### 把字母映射到计数数组

在题目使用的 ASCII 环境里，小写字母连续排列，`'b' - 'a'` 等于 1。`int counts[26] = {0}` 将每项初始化为零。每读到一个字母，就给对应项加一。

```c
#include <stdio.h>

int main(void) {
    int counts[26] = {0};
    char word[] = "aba";
    for (size_t i = 0; word[i] != '\0'; ++i) {
        ++counts[word[i] - 'a'];
    }
    printf("%d %d %d\n", counts[0], counts[1], counts[2]);
    return 0;
}
```

运行结果

```text
2 1 0
```

## 题意

给定两个字符串 s 和 t，判断能否把 s 的所有字符重新排列成 t。每个字符都要恰好用一次，满足条件返回真，否则返回假。

### 示例 1

**输入**　`s = "anagram", t = "nagaram"`

**输出**　`true`

**解释**　两边各有三个 a、一个 n、一个 g、一个 r 和一个 m，调整顺序即可。

### 示例 2

**输入**　`s = "rat", t = "car"`

**输出**　`false`

**解释**　第一个字符串里的 t 在第二个中没有出现，第二个还多了一个 c。

### 提示

- `1 ≤ s.length, t.length ≤ 5 × 10⁴`
- 两个字符串都只包含小写英文字母。

### 进阶

如果字符串包含 Unicode 字符，你会怎样调整统计字符次数的方法？

### 补充示例 1

**输入**　`s = "aabc", t = "caba"`

**输出**　`true`

**解释**　两边都有两个 a、一个 b 和一个 c。

### 补充示例 2

**输入**　`s = "aabc", t = "abbc"`

**输出**　`false`

**解释**　虽然字母种类相同，但 a 和 b 的次数不同。

[LeetCode 第 242 题](https://leetcode.com/problems/valid-anagram/)

## 解题思路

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
