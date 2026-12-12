---
title: "Dijkstra 单源最短路"
topic: "算法模板"
layout: "post"
tags: ["图论", "C++"]
summary: "有向图，边权非负。用小根堆取出距离最小的点，跳过过期记录。时间 O((n+m) log(m+1))。"
date: "2026-12-12"
problem: "P4779"
source: "https://www.luogu.com.cn/problem/P4779"
---

有向图，边权非负。用小根堆取出距离最小的点，跳过过期记录。时间 O((n+m) log(m+1))。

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
    for(int i=1;i<=n;i++) cout<<dis[i]<<" ";
    return 0;
}
```

## 本地测试

输入

```text
4 4 1
1 2 9
1 3 1
3 2 2
2 4 0
```

输出

```text
0 3 1 3
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
