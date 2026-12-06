---
layout: ../../layouts/SeriesPage.astro
title: 04 · 有效的括号
description: 字符栈、短路求值与内存释放
---

# 04 · 有效的括号

[C 版目录](../) · [同题 Python 版](../../leetcode-python/04-valid-parentheses/)

## 本篇会用到的 C 写法

下面每个小例子都可以单独保存为 `demo.c`，用 `cc -std=c17 -Wall -Wextra -Werror demo.c -o demo && ./demo` 运行。

### 用字符数组和下标模拟栈

`top` 记录已有元素个数，也指向下一个可写位置。`top++` 用旧值作为下标，然后加一。`--top` 先减一，再读取最近写入的字符。

```c
#include <stdio.h>

int main(void) {
    char stack[2];
    size_t top = 0;
    stack[top++] = 'A';
    stack[top++] = 'B';
    char last = stack[--top];
    printf("%c %zu\n", last, top);
    return 0;
}
```

运行结果

```text
B 1
```

### 用短路求值保护空栈

`||` 先判断左侧。栈为空时左侧已经为真，右侧的 `--top` 就会跳过。留意最后打印的栈大小。

```c
#include <stdio.h>

int main(void) {
    char stack[2] = {0};
    size_t top = 0;
    if (top == 0 || stack[--top] != ']') {
        puts("无法配对");
    }
    printf("%zu\n", top);
    return 0;
}
```

运行结果

```text
无法配对
0
```

### 按输入长度分配栈空间

`strlen()` 计算结束符之前的字符数。每个输入字符最多占一个栈位置，所以分配同样多的字节就够了。这里通过下标读写单个字符，最后调用 `free()`。

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    size_t capacity = strlen("([])");
    char *stack = malloc(capacity);
    if (stack == NULL) {
        return 1;
    }
    stack[0] = ')';
    printf("%zu %c\n", capacity, stack[0]);
    free(stack);
    return 0;
}
```

运行结果

```text
4 )
```

## 题意

判断字符串 s 中的括号是否全部正确配对。每个右括号都要与最近一个尚未闭合的左括号同类，最后不能剩下未配对的括号。全部满足时返回真，否则返回假。

### 示例 1

**输入**　`s = "()"`

**输出**　`true`

**解释**　一对圆括号完整闭合。

### 示例 2

**输入**　`s = "()[]{}"`

**输出**　`true`

**解释**　圆括号、方括号和花括号依次配对，结束时没有未闭合的括号。

### 示例 3

**输入**　`s = "(]"`

**输出**　`false`

**解释**　左圆括号不能与右方括号配对。

### 示例 4

**输入**　`s = "([])"`

**输出**　`true`

**解释**　先闭合内层方括号，再闭合外层圆括号。

### 示例 5

**输入**　`s = "([)]"`

**输出**　`false`

**解释**　读到第三个字符时，最内层的方括号还没闭合，此时不能先闭合圆括号。

### 提示

- `1 ≤ s.length ≤ 10⁴`
- 每个字符只能是 (、)、[、]、{、} 中的一种。

### 补充示例 1

**输入**　`s = "{[()]}"`

**输出**　`true`

**解释**　内层先闭合，随后依次闭合外层。

### 补充示例 2

**输入**　`s = "{[}]"`

**输出**　`false`

**解释**　读到右花括号时，方括号还没闭合。

[LeetCode 第 20 题](https://leetcode.com/problems/valid-parentheses/)

## 解题思路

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

[继续阅读 · 移动零](../05-move-zeroes/)
