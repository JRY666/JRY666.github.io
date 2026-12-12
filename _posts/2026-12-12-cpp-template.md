---
title: "C++ 笔记 · 从一份空模板开始"
topic: "编程"
tags: ["前缀和", "C++", "基础算法", "算法模板"]
problem: "CSES 1646"
source: "https://cses.fi/problemset/task/1646/"
difficulty: "入门（自评）"
summary: "从输入输出模板开始，用前缀和把静态区间求和化为一次减法。"
date: 2026-12-12 19:00:00 +0800
---

## 输入输出设置

写第一份 C++ 模板时，先留一个能编译运行的小程序，后面再按题目需要添加函数。

如果只用 `cin` 和 `cout`，可以在读入前调用 `ios::sync_with_stdio(false)`，关闭 C++ 流与 C 标准输入输出的同步。之后尽量避免混用 `scanf` 和 `cin`。

再写上 `cin.tie(nullptr)`，就能取消每次读入前自动刷新 `cout` 的行为。做交互题时，记得在输出询问后用 `cout << flush` 主动刷新。

## 用前缀和试试模板

给定 $n$ 个数和 $q$ 次询问，每次求闭区间 $[l,r]$ 的元素和。令 $s_0=0$，预处理前缀和 $s_i=s_{i-1}+a_i$，就能用一次减法得到答案。

$$
\sum_{i=l}^{r} a_i = s_r - s_{l-1}
$$

例如数组为 $[3,1,4,1,5]$，查询 $[2,4]$ 时，答案为 $s_4-s_1=9-3=6$。预处理和查询的总时间复杂度为 $O(n+q)$，空间复杂度为 $O(n)$。

## 完整代码

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
int n,q;

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>q;
    vector<int> s(n+1);
    for(int i=1;i<=n;i++){
        cin>>s[i];
        s[i]+=s[i-1];
    }
    while(q--){
        int l,r;
        cin>>l>>r;
        cout<<s[r]-s[l-1]<<'\n';
    }
    return 0;
}
```

