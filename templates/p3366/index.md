---
title: "最小生成树"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "图论与树", "C++"]
summary: "Kruskal 按边权从小到大选边，用并查集跳过连接同一集合的边。"
date: "2026-12-13"
problem: "P3366"
source: "https://www.luogu.com.cn/problem/P3366"
record_id: "237589705"
ac_code: "//kruskal算法\n#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N = 5e3+10,M = 2e5+10;\nint n,m,cntb=0,ans=0;\nint fa[N];\nstruct Edge{\n    int u,v,w;\n}g[M];\nbool cmp(Edge x,Edge y){\n    return x.w<y.w;\n}\nint fd(int x){\n    if(x==fa[x]) return x; return fa[x]=fd(fa[x]); \n}\nsigned main(){\n    cin>>n>>m;\n    for(int i=1;i<=m;i++)cin>>g[i].u>>g[i].v>>g[i].w;\n    for(int i=1;i<=n;i++)fa[i]=i;\n    sort(g+1,g+m+1,cmp);\n    for(int i=1;i<=m;i++){\n        auto [u,v,w]=g[i];\n        if(fd(u)!=fd(v)){\n            fa[fd(u)]=fd(v);\n            cntb++,ans+=w;\n            if(cntb==n-1){\n                cout<<ans<<endl;\n                return 0;\n            }\n        } \n    }\n    cout<<\"orz\"<<endl;\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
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
