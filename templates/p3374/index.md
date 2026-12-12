---
title: "树状数组 · 单点修改"
topic: "算法模板"
layout: "post"
tags: ["数据结构", "C++"]
summary: "单点加 k，闭区间求和用两个前缀和相减。修改和查询均为 O(log n)。"
date: "2026-12-12"
problem: "P3374"
source: "https://www.luogu.com.cn/problem/P3374"
---

单点加 k，闭区间求和用两个前缀和相减。修改和查询均为 O(log n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=5e5+10;
int n,m,c[N];

void add(int x,int k){
    for(int i=x;i<=n;i+=i&-i) c[i]+=k;
}

int sum(int x){
    int ans=0;
    for(int i=x;i;i-=i&-i) ans+=c[i];
    return ans;
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m;
    for(int i=1;i<=n;i++){
        int x;
        cin>>x;
        add(i,x);
    }
    while(m--){
        int op,x,y;
        cin>>op>>x>>y;
        if(op==1) add(x,y);
        else cout<<sum(y)-sum(x-1)<<'\n';
    }
    return 0;
}
```

## 本地测试

输入

```text
3 3
1 2 3
2 1 3
1 2 -4
2 2 3
```

输出

```text
6
1
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
