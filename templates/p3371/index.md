---
title: "单源最短路径（弱化版）"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "图论与树", "C++"]
summary: "SPFA 用队列维护待松弛的点，vis 标记是否已在队内。不可达点按题意输出 INT_MAX。"
date: "2026-12-13"
problem: "P3371"
source: "https://www.luogu.com.cn/problem/P3371"
record_id: "197159202"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N = 1e4 + 10;\nint k, n, m, s, l = 0, ans = 0, cnt = 0; \nint dis[N];\nbool vis[N];\nstruct Node{\n\tint v, w;\n};\nvector<Node> g[N];\n\t\nsigned main()\n{\n\tcin >> n >> m >> s;\n\tfor(int i = 1; i <= m; i++){\n\t\tint x, y, z; \n\t\tcin >> x >> y >> z;\n\t\tg[x].push_back({y, z});\n\t}\n\tmemset(dis, 63, sizeof(dis));\n\tdis[s] = 0;\n\tqueue<int> q;\n\tq.push(s);\n\tvis[s] = 1;\n\twhile(q.size()){\n\t\tint x = q.front();\n\t\tq.pop();\n\t\tvis[x] = 0;\n\t\tfor(auto i: g[x]){\n\t\t\tint v = i.v, w = i.w;\n\t\t\tif(dis[v] > dis[x] + w){\n\t\t\t\tdis[v] = dis[x] + w;\n\t\t\t\tif(!vis[v]){\n\t\t\t\t\tvis[v] = 1;\n\t\t\t\t\tq.push(v);\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\tfor(int i = 1; i <= n; i++){\n\t\tif(dis[i] >= 1e18) cout << INT_MAX << \" \";\n\t\telse cout << dis[i] << \" \";\n\t}\n\t\n\treturn 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
3 1 1
1 2 6
```

输出

```text
0 6 2147483647
```
