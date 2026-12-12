---
title: "01 背包"
topic: "算法模板"
layout: "post"
tags: ["动态规划", "C++"]
summary: "每件物品只能选一次，容量必须倒序枚举。时间 O(mt)，空间 O(t)。"
date: "2026-12-12"
problem: "P1048"
source: "https://www.luogu.com.cn/problem/P1048"
---

每件物品只能选一次，容量必须倒序枚举。时间 O(mt)，空间 O(t)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
int t,m,f[1005];

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>t>>m;
    for(int i=1;i<=m;i++){
        int w,v;
        cin>>w>>v;
        for(int j=t;j>=w;j--) f[j]=max(f[j],f[j-w]+v);
    }
    cout<<f[t]<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
5 2
2 3
3 2
```

输出

```text
5
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
