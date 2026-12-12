---
title: "线性筛质数"
topic: "算法模板"
layout: "post"
tags: ["数论", "C++"]
summary: "每个合数只由最小质因子筛掉一次。预处理 O(n)，按排名查询 O(1)。用位集标记合数以节约空间。"
date: "2026-12-12"
problem: "P3383"
source: "https://www.luogu.com.cn/problem/P3383"
---

每个合数只由最小质因子筛掉一次。预处理 O(n)，按排名查询 O(1)。用位集标记合数以节约空间。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
bitset<100000005> vis;
int32_t p[6000005];
int n,q,cnt;

void init(int n){
    for(int i=2;i<=n;i++){
        if(!vis[i]) p[++cnt]=i;
        for(int j=1;j<=cnt&&i*p[j]<=n;j++){
            vis[i*p[j]]=1;
            if(i%p[j]==0) break;
        }
    }
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>q;
    init(n);
    while(q--){
        int k;
        cin>>k;
        cout<<p[k]<<'\n';
    }
    return 0;
}
```

## 本地测试

输入

```text
30 4
1
3
5
10
```

输出

```text
2
5
11
29
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
