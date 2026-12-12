---
title: "Tarjan 缩点"
topic: "算法模板"
layout: "post"
tags: ["图论", "C++"]
summary: "强连通分量内的非负点权合并。Tarjan 按逆拓扑序弹出分量，按编号从大到小转移最长路。时间 O(n+m)。"
date: "2026-12-12"
problem: "P3387"
source: "https://www.luogu.com.cn/problem/P3387"
---

强连通分量内的非负点权合并。Tarjan 按逆拓扑序弹出分量，按编号从大到小转移最长路。时间 O(n+m)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=1e4+10;
int n,m,a[N],dfn[N],low[N],id[N],s[N],top,tot,cnt;
int sum[N],f[N],ans;
bool vis[N];
vector<int> g[N],e[N];

void tarjan(int u){
    dfn[u]=low[u]=++tot;
    s[++top]=u,vis[u]=1;
    for(int v:g[u]){
        if(!dfn[v]){
            tarjan(v);
            low[u]=min(low[u],low[v]);
        }
        else if(vis[v]) low[u]=min(low[u],dfn[v]);
    }
    if(low[u]!=dfn[u]) return;
    cnt++;
    while(1){
        int x=s[top--];
        vis[x]=0,id[x]=cnt;
        sum[cnt]+=a[x];
        if(x==u) break;
    }
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m;
    for(int i=1;i<=n;i++) cin>>a[i];
    for(int i=1;i<=m;i++){
        int u,v;
        cin>>u>>v;
        g[u].push_back(v);
    }
    for(int i=1;i<=n;i++){
        if(!dfn[i]) tarjan(i);
    }
    for(int i=1;i<=n;i++){
        for(int v:g[i]){
            if(id[i]!=id[v]) e[id[i]].push_back(id[v]);
        }
    }
    for(int i=cnt;i>=1;i--){
        f[i]+=sum[i];
        ans=max(ans,f[i]);
        for(int v:e[i]) f[v]=max(f[v],f[i]);
    }
    cout<<ans<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
4 4
2 3 4 5
1 2
2 1
1 3
2 4
```

输出

```text
10
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
