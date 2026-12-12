---
title: "二分查找"
topic: "算法模板"
layout: "post"
tags: ["基础算法", "C++"]
summary: "在非降序数组上找第一个不小于 x 的位置，再判断是否相等。每次查询 O(log n)。"
date: "2026-12-12"
problem: "P2249"
source: "https://www.luogu.com.cn/problem/P2249"
---

在非降序数组上找第一个不小于 x 的位置，再判断是否相等。每次查询 O(log n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
int n,m,a[1000010];

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m;
    for(int i=1;i<=n;i++) cin>>a[i];
    while(m--){
        int x,l=1,r=n+1;
        cin>>x;
        while(l<r){
            int mid=(l+r)>>1;
            if(a[mid]>=x) r=mid;
            else l=mid+1;
        }
        if(l<=n&&a[l]==x) cout<<l<<" ";
        else cout<<"-1 ";
    }
    return 0;
}
```

## 本地测试

输入

```text
4 4
1 1 2 4
1 2 3 5
```

输出

```text
1 3 -1 -1
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
