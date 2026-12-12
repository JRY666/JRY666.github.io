---
title: "排序"
topic: "算法模板"
layout: "post"
tags: ["基础算法", "C++"]
summary: "按升序排序，重复值保留。时间 O(n log n)。"
date: "2026-12-12"
problem: "P1177"
source: "https://www.luogu.com.cn/problem/P1177"
---

按升序排序，重复值保留。时间 O(n log n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=1e5+10;
int n,a[N];

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n;
    for(int i=1;i<=n;i++) cin>>a[i];
    sort(a+1,a+n+1);
    for(int i=1;i<=n;i++) cout<<a[i]<<" ";
    return 0;
}
```

## 本地测试

输入

```text
5
3 2 4 2 1
```

输出

```text
1 2 2 3 4
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
