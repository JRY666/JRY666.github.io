---
title: "Nim 游戏"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数学与博弈", "C++"]
summary: "Nim 游戏逐堆异或石子数，异或和为零时先手必败。"
date: "2026-12-13"
problem: "P2197"
source: "https://www.luogu.com.cn/problem/P2197"
record_id: "279514042"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\nconst int N=1e4+10;\nint T,n,m,ans;\nint a[N];\nint x;\n\nvoid calc(){\n    ans=0;\n    cin>>n;\n    for(int i=1;i<=n;i++)cin>>x,ans^=x;\n    if(ans) cout<<\"Yes\"<<endl;\n    else    cout<<\"No\"<<endl;\n}\n\nsigned main(){\n    cin>>T;\n    while(T--){\n        calc();\n    }\n    return 0;\n}"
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
3 1 2 3
2 2 3
```

输出

```text
No
Yes
```
