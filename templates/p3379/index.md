---
title: "倍增 LCA"
topic: "算法模板"
layout: "post"
tags: ["树上算法", "C++"]
summary: "用 BFS 求深度和祖先表，避免链形树递归过深。先跳到同一深度，再同步向上跳。预处理 O(n log n)，查询 O(log n)。"
date: "2026-12-12"
problem: "P3379"
source: "https://www.luogu.com.cn/problem/P3379"
---

用 BFS 求深度和祖先表，避免链形树递归过深。先跳到同一深度，再同步向上跳。预处理 O(n log n)，查询 O(log n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=5e5+10;
int n,m,s,dep[N];
int32_t fa[N][20];
vector<int> g[N];

void bfs(int s){
    queue<int> q;
    q.push(s);
    dep[s]=1;
    while(!q.empty()){
        int u=q.front();
        q.pop();
        for(int v:g[u]){
            if(dep[v]) continue;
            dep[v]=dep[u]+1;
            fa[v][0]=u;
            for(int i=1;i<20;i++) fa[v][i]=fa[fa[v][i-1]][i-1];
            q.push(v);
        }
    }
}

int lca(int x,int y){
    if(dep[x]<dep[y]) swap(x,y);
    for(int i=19;i>=0;i--){
        if(dep[fa[x][i]]>=dep[y]) x=fa[x][i];
    }
    if(x==y) return x;
    for(int i=19;i>=0;i--){
        if(fa[x][i]!=fa[y][i]) x=fa[x][i],y=fa[y][i];
    }
    return fa[x][0];
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m>>s;
    for(int i=1;i<n;i++){
        int u,v;
        cin>>u>>v;
        g[u].push_back(v);
        g[v].push_back(u);
    }
    bfs(s);
    while(m--){
        int x,y;
        cin>>x>>y;
        cout<<lca(x,y)<<'\n';
    }
    return 0;
}
```

## 本地测试

输入

```text
5 3 2
1 2
2 3
3 4
3 5
1 4
5 4
3 3
```

输出

```text
2
3
3
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
