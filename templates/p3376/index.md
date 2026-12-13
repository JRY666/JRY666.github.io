---
title: "网络最大流"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "图论与树", "C++"]
summary: "Dinic 先用 BFS 建分层图，再用带当前弧优化的 DFS 推流。正反边编号用异或 1 配对。"
date: "2026-12-13"
problem: "P3376"
source: "https://www.luogu.com.cn/problem/P3376"
record_id: "297196993"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N=1e5+10,MAXN=1e18;\nint T,n,m,s,t,ans=0;\nint a[N],b[N];\nstruct Edge{\n    int to,nxt,now;\n}g[N];\nint cur=1,head[N],dep[N];\n\n\nvoid add(int u,int v,int w){\n    g[++cur].to=v;\n    g[cur].now=w;\n    g[cur].nxt=head[u];\n    head[u]=cur;\n\n    g[++cur].to=u;\n    g[cur].now=0;\n    g[cur].nxt=head[v];\n    head[v]=cur;\n}\n\nbool bfs(){\n    memset(dep,0,sizeof(dep));\n    queue<int>q;\n    q.push(s);\n    dep[s]=1;\n    while(!q.empty()){\n        int u=q.front();\n        q.pop();\n        for(int i=head[u];i;i=g[i].nxt){\n            int v=g[i].to;\n            if(dep[v]||!g[i].now)continue;\n            dep[v]=dep[u]+1;\n            q.push(v);\n            if(dep[t]) return 1;\n        }\n    }\n    return dep[t]!=0;\n}\nint now[N];\n\nint dfs(int u,int t,int flow){\n    if(u==t) return flow;\n    int res=0;\n    for(int &i=now[u];i&&flow;i=g[i].nxt){\n        now[u]=i;\n        int v=g[i].to;\n        if((dep[v]!=dep[u]+1)||!g[i].now) continue;\n        int k=dfs(v,t,min(flow,g[i].now));\n        if(!k) continue;\n        g[i].now-=k;\n        g[i^1].now+=k;\n        res+=k;\n        flow-=k;\n    }\n    return res;\n}\n\n\nsigned main(){\n    ios::sync_with_stdio(0);\n    cin.tie(0),cout.tie(0);\n    cin>>n>>m>>s>>t;\n    for(int i=1;i<=m;i++){\n        int u,v,w;\n        cin>>u>>v>>w;\n        add(u,v,w);\n    }\n    while(bfs()){\n        memcpy(now,head,sizeof(int)*(n+1));\n        ans+=dfs(s,t,MAXN);\n    }\n    cout<<ans<<endl;\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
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
