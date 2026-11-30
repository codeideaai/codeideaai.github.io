---
layout: ../../layouts/SeriesPage.astro
title: 04 · 有效的括号
description: 字符栈、短路求值与内存释放
---

# 04 · 有效的括号

[C 版目录](../) · [同题 Python 版](../../leetcode-python/04-valid-parentheses/)

## 本篇会用到的 C 写法

用字符数组存储栈，`top` 记录已有元素个数。`stack[top++] = ch` 先写入再增加个数，`stack[--top]` 先减少个数再读取栈顶。`||` 从左向右短路求值，左侧判空成功时就会跳过右侧的出栈操作。

## 题意与思路

输入只包含三种左右括号，判断它们能否按类型和嵌套顺序正确配对。[LeetCode 第 20 题](https://leetcode.com/problems/valid-parentheses/)

读到左括号，就把期待的右括号压栈。扫描 `([)]` 时，栈中依次存入 `)` 和 `]`，接着读到的 `)` 与栈顶 `]` 冲突。扫描完还要检查栈为空。每个字符最多入栈、出栈一次，时间 O(n)，额外空间 O(n)。

## 可提交的 C 解法

```c
#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool isValid(char *s) {
    size_t length = strlen(s);
    if (length == 0) {
        return true;
    }
    char *stack = malloc(length);
    if (stack == NULL) {
        return false;
    }
    size_t top = 0;
    bool valid = true;
    for (size_t i = 0; i < length; ++i) {
        char ch = s[i];
        if (ch == '(') {
            stack[top++] = ')';
        } else if (ch == '[') {
            stack[top++] = ']';
        } else if (ch == '{') {
            stack[top++] = '}';
        } else if (top == 0 || stack[--top] != ch) {
            valid = false;
            break;
        }
    }
    free(stack);
    return valid && top == 0;
}
```

## 在本地运行

将上面的解法和下面的测试依次保存到 `solution.c`。运行 `cc -std=c17 -Wall -Wextra -Werror solution.c -o solution && ./solution`，断言全部通过时程序正常退出。

```c
#include <assert.h>

int main(void) {
    assert(isValid("{[()]}"));
    assert(isValid("()[]"));
    assert(!isValid("([)]"));
    assert(!isValid("]"));
    assert(!isValid("(("));
    return 0;
}
```

## 动手练习

对于 `((`，循环结束时 valid 和 top 各是多少？试着只返回 valid，看看哪条断言会失败。
