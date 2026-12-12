---
title: "并查集"
topic: "算法模板"
layout: "post"
tags: ["数据结构", "C++"]
summary: "操作 1 合并两个集合，操作 2 判断连通性。按大小合并并压缩路径，单次均摊 O(α(n))。"
date: "2026-12-12"
problem: "P3367"
source: "https://www.luogu.com.cn/problem/P3367"
---

操作 1 合并两个集合，操作 2 判断连通性。按大小合并并压缩路径，单次均摊 O(α(n))。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=1e4+10;
int n,m,fa[N],sz[N];

int find(int x){
    if(fa[x]==x) return x;
    return fa[x]=find(fa[x]);
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m;
    for(int i=1;i<=n;i++) fa[i]=i,sz[i]=1;
    while(m--){
        int op,x,y;
        cin>>op>>x>>y;
        x=find(x),y=find(y);
        if(op==1){
            if(x==y) continue;
            if(sz[x]<sz[y]) swap(x,y);
            fa[y]=x;
            sz[x]+=sz[y];
        }
        else cout<<(x==y?"Y":"N")<<'\n';
    }
    return 0;
}
```

## 本地测试

输入

```text
3 4
2 1 2
1 1 2
1 2 3
2 3 1
```

输出

```text
N
Y
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
