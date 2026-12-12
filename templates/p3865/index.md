---
title: "ST 表 · 静态区间最大值"
topic: "算法模板"
layout: "post"
tags: ["数据结构", "C++"]
summary: "取两个长度为 2 的幂的区间覆盖询问范围。最大值允许重复计算。预处理 O(n log n)，查询 O(1)。"
date: "2026-12-12"
problem: "P3865"
source: "https://www.luogu.com.cn/problem/P3865"
---

取两个长度为 2 的幂的区间覆盖询问范围。最大值允许重复计算。预处理 O(n log n)，查询 O(1)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=1e5+10;
int n,m,lg[N],f[N][18];

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m;
    for(int i=1;i<=n;i++) cin>>f[i][0];
    for(int i=2;i<=n;i++) lg[i]=lg[i>>1]+1;
    for(int j=1;j<=lg[n];j++){
        for(int i=1;i+(1<<j)-1<=n;i++){
            f[i][j]=max(f[i][j-1],f[i+(1<<(j-1))][j-1]);
        }
    }
    while(m--){
        int l,r;
        cin>>l>>r;
        int k=lg[r-l+1];
        cout<<max(f[l][k],f[r-(1<<k)+1][k])<<'\n';
    }
    return 0;
}
```

## 本地测试

输入

```text
4 3
1 2 9 4
1 1
1 4
2 4
```

输出

```text
1
9
9
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
