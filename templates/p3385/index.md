---
title: "SPFA 判负环"
topic: "算法模板"
layout: "post"
tags: ["图论", "C++"]
summary: "只检查从 1 可达的负环。非负边双向加入，负边单向加入。记录当前路径边数，达到 n 就存在负环。最坏 O(nm)。"
date: "2026-12-12"
problem: "P3385"
source: "https://www.luogu.com.cn/problem/P3385"
---

只检查从 1 可达的负环。非负边双向加入，负边单向加入。记录当前路径边数，达到 n 就存在负环。最坏 O(nm)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=2010,inf=1LL<<60;
int T,n,m,dis[N],cnt[N];
bool vis[N];
struct edge{
    int v,w;
};
vector<edge> g[N];

bool spfa(){
    queue<int> q;
    for(int i=1;i<=n;i++) dis[i]=inf,cnt[i]=vis[i]=0;
    q.push(1);
    dis[1]=0,vis[1]=1;
    while(q.size()){
        int u=q.front();
        q.pop();
        vis[u]=0;
        for(auto [v,w]:g[u]){
            if(dis[v]<=dis[u]+w) continue;
            dis[v]=dis[u]+w;
            cnt[v]=cnt[u]+1;
            if(cnt[v]>=n) return 1;
            if(!vis[v]) q.push(v),vis[v]=1;
        }
    }
    return 0;
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>T;
    while(T--){
        cin>>n>>m;
        for(int i=1;i<=n;i++) g[i].clear();
        for(int i=1;i<=m;i++){
            int u,v,w;
            cin>>u>>v>>w;
            g[u].push_back({v,w});
            if(w>=0) g[v].push_back({u,w});
        }
        if(spfa()) cout<<"YES\n";
        else cout<<"NO\n";
    }
    return 0;
}
```

## 本地测试

输入

```text
2
2 2
1 2 1
2 1 -2
3 2
2 3 -1
3 2 -1
```

输出

```text
YES
NO
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
