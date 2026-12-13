---
title: "缩点 / 强连通分量"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "图论与树", "C++"]
summary: "Tarjan 求强连通分量，缩点后去除重复边，用记忆化 DFS 求最大路径点权和。"
date: "2026-12-13"
problem: "P3387"
source: "https://www.luogu.com.cn/problem/P3387"
record_id: "304272713"
ac_code: "\n#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N=1e4+10;\nint n,m,k;\nint a[N];\nvector<int> g[N],ng[N];\nint dfn[N],in[N],low[N],st[N],id[N],sz[N];\nint val[N],dp[N],vis[N];\nint cur=0,cur2=0,top=0;\n\nvoid tj(int x){\n\tdfn[x]=low[x]=++cur;\n\tst[++top]=x;\n\tin[x]=1;\n\tfor(auto v:g[x]){\n\t\tif(!dfn[v]){\n\t\t\ttj(v);\n\t\t\tlow[x]=min(low[x],low[v]);\n\t\t}\n\t\telse if(in[v]) low[x]=min(low[x],dfn[v]);\n\t}\n\tif(dfn[x]==low[x]){\n\t\t++cur2;\n\t\twhile(1){\n\t\t\tint y=st[top--];\n\t\t\tid[y]=cur2;\n\t\t\tval[cur2]+=a[y];\n\t\t\tsz[cur2]++;\n\t\t\tin[y]=0;\n\t\t\tif(y==x) break;\n\t\t}\n\t}\n}\n\nint dfs(int x){\n\tif(vis[x]) return dp[x];\n\tvis[x]=1;\n\tdp[x]=val[x];\n\tfor(auto v:ng[x])\n\t\tdp[x]=max(dp[x],val[x]+dfs(v));\n\treturn dp[x];\n}\n\nsigned main(){\n\tios::sync_with_stdio(0);\n\tcin.tie(0),cout.tie(0);\n\tcin>>n>>m;\n\tfor(int i=1;i<=n;i++) cin>>a[i];\n\tfor(int i=1;i<=m;i++){\n\t\tint u,v;\n\t\tcin>>u>>v;\n\t\tg[u].push_back(v);\n\t}\n\tfor(int i=1;i<=n;i++)\n\t\tif(!dfn[i]) tj(i);\n\tfor(int u=1;u<=n;u++){\n\t\tfor(auto v:g[u]){\n\t\t\tif(id[u]!=id[v])\n\t\t\t\tng[id[u]].push_back(id[v]);\n\t\t}\n\t}\n\tfor(int i=1;i<=cur2;i++){\n\t\tsort(ng[i].begin(),ng[i].end());\n\t\tng[i].erase(unique(ng[i].begin(),ng[i].end()),ng[i].end());\n\t}\n\tint ans=0;\n\tfor(int i=1;i<=cur2;i++) ans=max(ans,dfs(i));\n\tcout<<ans<<endl;\n\treturn 0;\n}\n"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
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
