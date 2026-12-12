---
title: "威佐夫博弈"
topic: "算法模板"
layout: "post"
tags: ["博弈论", "C++"]
summary: "设两堆石子数之差为 k。若较小的一堆等于 k 乘黄金比例的下取整，则先手必败。用整数二分避免浮点取整误差。"
date: "2026-12-12"
problem: "P2252"
source: "https://www.luogu.com.cn/problem/P2252"
---

设两堆石子数之差为 k。若较小的一堆等于 k 乘黄金比例的下取整，则先手必败。用整数二分避免浮点取整误差。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
int a,b;

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>a>>b;
    if(a>b) swap(a,b);
    int k=b-a,l=0,r=3*k;
    while(l<r){
        int mid=(l+r+1)>>1;
        if((__int128)mid*mid<=(__int128)5*k*k) l=mid;
        else r=mid-1;
    }
    cout<<(a!=(l+k)/2)<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
3 5
```

输出

```text
0
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
