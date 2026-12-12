---
title: "差分约束"
topic: "算法模板"
layout: "post"
tags: ["图论", "C++"]
summary: "把 xᵤ−xᵥ≤w 转成从 v 到 u 的有向边。所有点初值为 0，一起入队，任意负环都意味着无解。最坏 O(nm)。"
date: "2026-12-12"
problem: "P5960"
source: "https://www.luogu.com.cn/problem/P5960"
---

把 xᵤ−xᵥ≤w 转成从 v 到 u 的有向边。所有点初值为 0，一起入队，任意负环都意味着无解。最坏 O(nm)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=5010;
int n,m,dis[N],cnt[N];
bool vis[N];
vector<pair<int,int>> g[N];
queue<int> q;

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m;
    for(int i=1;i<=m;i++){
        int u,v,w;
        cin>>u>>v>>w;
        g[v].push_back({u,w});
    }
    for(int i=1;i<=n;i++) q.push(i),vis[i]=1;
    while(q.size()){
        int u=q.front();
        q.pop();
        vis[u]=0;
        for(auto [v,w]:g[u]){
            if(dis[v]<=dis[u]+w) continue;
            dis[v]=dis[u]+w;
            cnt[v]=cnt[u]+1;
            if(cnt[v]>=n){
                cout<<"NO\n";
                return 0;
            }
            if(!vis[v]) q.push(v),vis[v]=1;
        }
    }
    for(int i=1;i<=n;i++) cout<<dis[i]<<" ";
    return 0;
}
```

## 本地测试

输入

```text
3 2
1 2 -2
2 3 -1
```

输出

```text
-3 -1 0
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
