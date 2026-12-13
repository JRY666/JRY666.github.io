---
title: "拓扑排序 / 家谱树"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "图论与树", "C++"]
summary: "拓扑排序从入度为零的节点开始，弹出节点后依次减少后继的入度。"
date: "2026-12-13"
problem: "B3644"
source: "https://www.luogu.com.cn/problem/B3644"
record_id: "197165839"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N = 1e4 + 10;\nint k, n, m, s, l = 0, ans = 0, cnt = 0; \nint ru[N];\nbool vis[N];\nvector<int> g[N];\n\t\nsigned main()\n{\n\tcin >> n;\n\tfor(int i = 1; i <= n; i++){\n\t\tint x; \n\t\twhile(cin >> x){\n\t\t\tif(!x) break;\n\t\t\tg[i].push_back(x);\n\t\t\tru[x]++;\n\t\t}\n\t}\n\tqueue<int> q;\n\tfor(int i = 1; i <= n; i++){\n\t\tif(ru[i] == 0){\n\t\t\tq.push(i);\n\t\t}\n\t}\n\twhile(q.size()){\n\t\tint x = q.front();\n\t\tq.pop();\n\t\tcout << x << \" \";\n\t\tfor(auto i: g[x]){\n\t\t\tru[i]--;\n\t\t\tif(ru[i] == 0) q.push(i); \n\t\t}\n\t}\n\t\n\treturn 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
3
2 0
3 0
0
```

输出

```text
1 2 3
```
