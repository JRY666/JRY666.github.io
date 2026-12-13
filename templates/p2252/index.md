---
title: "威佐夫博弈 / [SHOI2002] 取石子游戏"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数学与博弈", "C++"]
summary: "威佐夫博弈用两堆石子数之差乘黄金比例并向下取整，与较小的一堆比较。"
date: "2026-12-13"
problem: "P2252"
source: "https://www.luogu.com.cn/problem/P2252"
record_id: "268391832"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nint a,b;\n\nsigned main(){\n    cin>>a>>b;\n    if(a>b)swap(a,b);\n    double k = b - a;\n    int c = (int)(k * (sqrt(5.0L) + 1.0) / 2.0);\n    if (a == c) cout << 0 << endl;\n    else cout << 1 << endl;\n    return 0;\n}\n\n\n//哈哈，其他都是自己推倒的\n\n/*\n定理注解\nBeatty 定理（Beatty's Theorem，也称 Rayleigh 定理）是数论中一个关于正整数集分拆的有趣定理。\n1. 定理内容\n设 \n\n\n 是两个正无理数。如果它们满足以下关系：\n\n\n那么，由它们生成的两个 Beatty 数列：\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n将恰好不重不漏地包含所有的正整数。也就是说，每一个正整数都恰好属于这两个集合中的一个。 \nJohn D. Cook\nJohn D. Cook\n +1\n2. 为什么它能解释威佐夫博弈？\n在威佐夫博弈中，必败态 \n\n\n\n\n 有两个关键特征：\n\n\n\n所有必败态中的数字 \n\n\n\n\n\n\n 构成了正整数集的一个分拆（即每个正整数出现且仅出现一次）。 \nUniversity of Nebraska–Lincoln\nUniversity of Nebraska–Lincoln\n +1\n根据特征 1，我们将 \n\n\n 和 \n\n\n 代入得到：\n\n从而推导出 \n\n\n。 \nSLMath\nSLMath\n再结合 Beatty 定理的条件 \n\n\n：\n\n解这个方程：\n\n取正根，得 \n\n（即黄金分割比 \n）。*/"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
3 5
```

输出

```text
0
```
