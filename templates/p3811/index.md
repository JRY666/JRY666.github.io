---
title: "线性递推逆元"
topic: "算法模板"
layout: "post"
tags: ["数论", "C++"]
summary: "模数 p 为质数，且 n 小于 p。由 p 除以 i 的商和余数推出当前逆元。时间 O(n)。"
date: "2026-12-12"
problem: "P3811"
source: "https://www.luogu.com.cn/problem/P3811"
---

模数 p 为质数，且 n 小于 p。由 p 除以 i 的商和余数推出当前逆元。时间 O(n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=3e6+10;
int n,p,inv[N];

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>p;
    inv[1]=1;
    for(int i=2;i<=n;i++) inv[i]=(p-p/i)*inv[p%i]%p;
    for(int i=1;i<=n;i++) cout<<inv[i]<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
4 7
```

输出

```text
1
4
5
2
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
