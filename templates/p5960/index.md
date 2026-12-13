---
title: "差分约束"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "图论与树", "C++"]
summary: "差分约束转成有向边，添加零号超级源点，用队列松弛求一组可行解。"
date: "2026-12-13"
problem: "P5960"
source: "https://www.luogu.com.cn/problem/P5960"
record_id: "253153914"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n// #define int long long\nconst int N=5e3+10;\nint dis[N],f[N];\nint k, n, m;\nstruct node{\n\tint v,w;\n};\nvector<node>g[N];\nsigned main(){\n\tcin>>n>>m;\n\tfor(int i=1;i<=m;i++){\n\t\tint u,v,w;\n\t\tcin>>u>>v>>w;\n\t\tg[v].push_back({u,w});\n\t}\n\tfor(int i=1;i<=n;i++)g[0].push_back({i,0});\n\tmemset(dis,63,sizeof(dis));\n\tdis[0]=0;\n\tqueue<int>q;\n\tq.push(0);\n\twhile(!q.empty()){\n\t\tint x=q.front();q.pop();\n\t\tif(f[x]>n+1){\n\t\t\tcout<<\"NO\"<<endl;\n\t\t\treturn 0;\n\t\t}\n\t\tfor(auto[v,w]:g[x]){\n\t\t\tif(dis[v]>dis[x]+w){\n\t\t\t\tf[v]=f[x]+1;\n\t\t\t\tdis[v]=dis[x]+w;\n\t\t\t\tq.push(v);\n\t\t\t}\n\t\t}\n\t}\n\tfor(int i=1;i<=n;i++)cout<<dis[i]<<\" \";\n\treturn 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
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
