---
title: "负环"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "图论与树", "C++"]
summary: "SPFA 从 1 号点出发，用当前路径边数判定可达负环。非负边双向建图，负边单向建图。"
date: "2026-12-13"
problem: "P3385"
source: "https://www.luogu.com.cn/problem/P3385"
record_id: "197162242"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N = 2e3 + 10;\nint T, n, m, s, ans = 0; \nint dis[N], cnt[N];\nbool vis[N];\nstruct Node{\n\tint v, w;\n};\n\nvoid hanshu(){\n\tvector<Node> g[N];\n\tcin >> n >> m;\n\ts = 1;\n\tfor(int i = 1; i <= m; i++){\n\t\tint x, y, z; \n\t\tcin >> x >> y >> z;\n\t\tif(z < 0) g[x].push_back({y, z});\n\t\telse{\n\t\t\tg[x].push_back({y, z});\n\t\t\tg[y].push_back({x, z});\n\t\t}\n\t}\n\tmemset(dis, 63, sizeof(dis));\n\tmemset(vis, 0, sizeof(vis));\n\tmemset(cnt, 0, sizeof(cnt));\n\tdis[s] = 0;\n\tqueue<int> q;\n\tq.push(s);\n\tvis[s] = 1;\n\twhile(q.size()){\n\t\tint x = q.front();\n\t\tq.pop();\n\t\tvis[x] = 0;\n\t\tfor(auto i: g[x]){\n\t\t\tint v = i.v, w = i.w;\n\t\t\tif(dis[v] > dis[x] + w){\n\t\t\t\tdis[v] = dis[x] + w;\n\t\t\t\tcnt[v] = cnt[x] + 1;//记录距离起点有几条边，超过n-1则有环 \n\t\t\t\tif(cnt[v] >= n) {\n\t\t\t\t\tcout << \"YES\" << endl;\n\t\t\t\t\treturn;\n\t\t\t\t}\n\t\t\t\tif(!vis[v]){\n\t\t\t\t\tvis[v] = 1;\n\t\t\t\t\tq.push(v);\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\tcout << \"NO\" << endl;\n}\n\t\nsigned main()\n{\n\tcin >> T;\n\twhile(T--) {\n\t\thanshu();\n\t}\n\treturn 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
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
