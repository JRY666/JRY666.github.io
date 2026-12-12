---
title: "单调队列 · 滑动窗口"
topic: "算法模板"
layout: "post"
tags: ["基础算法", "C++"]
summary: "队列里存下标。先丢掉过期位置，再从队尾删除不可能成为最优值的位置。两趟扫描共 O(n)。"
date: "2026-12-12"
problem: "P1886"
source: "https://www.luogu.com.cn/problem/P1886"
---

队列里存下标。先丢掉过期位置，再从队尾删除不可能成为最优值的位置。两趟扫描共 O(n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=1e6+10;
int n,k,a[N],q[N];

void solve(bool flag){
    int l=1,r=0;
    for(int i=1;i<=n;i++){
        while(l<=r&&q[l]<=i-k) l++;
        while(l<=r&&(flag?a[q[r]]<=a[i]:a[q[r]]>=a[i])) r--;
        q[++r]=i;
        if(i>=k) cout<<a[q[l]]<<" ";
    }
    cout<<'\n';
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>k;
    for(int i=1;i<=n;i++) cin>>a[i];
    solve(0),solve(1);
    return 0;
}
```

## 本地测试

输入

```text
5 3
1 2 2 -4 3
```

输出

```text
1 -4 -4
2 2 3
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
