---
title: "Dinic 最大流"
topic: "算法模板"
layout: "post"
tags: ["图论", "C++"]
summary: "每条有向边配一条初始容量为 0 的反向边。BFS 分层，DFS 用当前弧寻找阻塞流。一般图最坏 O(n²m)。"
date: "2026-12-12"
problem: "P3376"
source: "https://www.luogu.com.cn/problem/P3376"
---

每条有向边配一条初始容量为 0 的反向边。BFS 分层，DFS 用当前弧寻找阻塞流。一般图最坏 O(n²m)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=210,inf=1LL<<60;
int n,m,s,t,dep[N],cur[N],ans;
struct edge{
    int v,w;
};
vector<edge> e;
vector<int> g[N];

void add(int u,int v,int w){
    g[u].push_back(e.size());
    e.push_back({v,w});
    g[v].push_back(e.size());
    e.push_back({u,0});
}

bool bfs(){
    queue<int> q;
    for(int i=1;i<=n;i++) dep[i]=cur[i]=0;
    q.push(s);
    dep[s]=1;
    while(q.size()){
        int u=q.front();
        q.pop();
        for(int i:g[u]){
            int v=e[i].v;
            if(!dep[v]&&e[i].w){
                dep[v]=dep[u]+1;
                q.push(v);
            }
        }
    }
    return dep[t];
}

int dfs(int u,int flow){
    if(u==t) return flow;
    int ans=0;
    for(int &j=cur[u];j<(int)g[u].size();j++){
        int i=g[u][j],v=e[i].v;
        if(dep[v]!=dep[u]+1||!e[i].w) continue;
        int k=dfs(v,min(flow,e[i].w));
        e[i].w-=k,e[i^1].w+=k;
        ans+=k,flow-=k;
        if(!flow) break;
    }
    return ans;
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m>>s>>t;
    for(int i=1;i<=m;i++){
        int u,v,w;
        cin>>u>>v>>w;
        add(u,v,w);
    }
    while(bfs()) ans+=dfs(s,inf);
    cout<<ans<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
4 5 1 4
1 2 3
1 3 2
2 3 1
2 4 2
3 4 3
```

输出

```text
5
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
