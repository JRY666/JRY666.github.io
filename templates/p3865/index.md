---
title: "ST 表 & RMQ 问题"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数据结构", "C++"]
summary: "ST 表预处理长度为 2 的幂的区间最大值。查询只需取两个覆盖区间的最大值。"
date: "2026-12-13"
problem: "P3865"
source: "https://www.luogu.com.cn/problem/P3865"
record_id: "304340731"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long \nconst int N=5e5+10;\nint n,m;\nint a[N],f[25][N];\n\nvoid build(){\n    for(int i=1;(1<<i)<=n;i++){\n        for(int j=1;j+(1<<i)-1<=n;j++){\n            f[i][j]=max(f[i-1][j],f[i-1][j+(1<<(i-1))]);\n        }\n    }\n}\n\nint query(int l,int r){\n    int k=__lg(r-l+1);\n    return max(f[k][l],f[k][r-(1<<k)+1]);\n}\n\nsigned main(){\n    ios::sync_with_stdio(0);\n    cin.tie(0),cout.tie(0);\n    cin>>n>>m;\n    for(int i=1;i<=n;i++){\n        cin>>a[i];\n        f[0][i]=a[i];\n    }\n    build();\n    for(int i=1,l,r;i<=m;i++){\n        cin>>l>>r;\n        cout<<query(l,r)<<\"\\n\";\n    }\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
4 3
1 2 9 4
1 1
1 4
2 4
```

输出

```text
1
9
9
```
