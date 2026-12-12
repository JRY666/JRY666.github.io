---
title: "Kruskal 最小生成树"
topic: "算法模板"
layout: "post"
tags: ["图论", "C++"]
summary: "无向边按权值升序排列。只选连接不同集合的边，选不足 n−1 条说明图不连通。时间 O(m log m)。"
date: "2026-12-12"
problem: "P3366"
source: "https://www.luogu.com.cn/problem/P3366"
---

无向边按权值升序排列。只选连接不同集合的边，选不足 n−1 条说明图不连通。时间 O(m log m)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=5005;
int n,m,fa[N],ans,cnt;
struct edge{
    int u,v,w;
}e[200010];

int find(int x){
    if(x==fa[x]) return x;
    return fa[x]=find(fa[x]);
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m;
    for(int i=1;i<=n;i++) fa[i]=i;
    for(int i=1;i<=m;i++) cin>>e[i].u>>e[i].v>>e[i].w;
    sort(e+1,e+m+1,[](edge a,edge b){
        return a.w<b.w;
    });
    for(int i=1;i<=m;i++){
        int x=find(e[i].u),y=find(e[i].v);
        if(x==y) continue;
        fa[x]=y;
        ans+=e[i].w;
        if(++cnt==n-1) break;
    }
    if(cnt==n-1) cout<<ans<<'\n';
    else cout<<"orz\n";
    return 0;
}
```

## 本地测试

输入

```text
3 3
1 2 10
2 3 -2
1 3 4
```

输出

```text
2
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
