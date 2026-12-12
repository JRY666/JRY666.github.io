---
title: "单源最短路 · 弱化版"
topic: "算法模板"
layout: "post"
tags: ["图论", "C++"]
summary: "边权非负。有向图中无法到达的点按题意输出 2147483647。堆优化 Dijkstra，时间 O((n+m) log(m+1))。"
date: "2026-12-12"
problem: "P3371"
source: "https://www.luogu.com.cn/problem/P3371"
---

边权非负。有向图中无法到达的点按题意输出 2147483647。堆优化 Dijkstra，时间 O((n+m) log(m+1))。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=1e5+10,inf=1LL<<60;
int n,m,s,dis[N];
vector<pair<int,int>> g[N];

void dijkstra(int s){
    priority_queue<pair<int,int>,vector<pair<int,int>>,greater<pair<int,int>>> q;
    fill(dis+1,dis+n+1,inf);
    dis[s]=0;
    q.push({0,s});
    while(!q.empty()){
        auto [d,u]=q.top();
        q.pop();
        if(d!=dis[u]) continue;
        for(auto [v,w]:g[u]){
            if(dis[v]>d+w){
                dis[v]=d+w;
                q.push({dis[v],v});
            }
        }
    }
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m>>s;
    for(int i=1;i<=m;i++){
        int u,v,w;
        cin>>u>>v>>w;
        g[u].push_back({v,w});
    }
    dijkstra(s);
    for(int i=1;i<=n;i++) cout<<(dis[i]==inf?2147483647:dis[i])<<" ";
    return 0;
}
```

## 本地测试

输入

```text
3 1 1
1 2 6
```

输出

```text
0 6 2147483647
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
