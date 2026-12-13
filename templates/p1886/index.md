---
title: "单调队列 / 滑动窗口"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数据结构", "C++"]
summary: "用两个单调队列维护窗口内的最小值和最大值，队列里存下标以便移除过期元素。"
date: "2026-12-13"
problem: "P1886"
source: "https://www.luogu.com.cn/problem/P1886"
record_id: "228801035"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N = 1e6+10;\nint a[N], dq[N];\nint n, m, k, il=1, ir=1;\nvoid ddl_max(){\n    il=1, ir=0;\n    for(int i=1;i<=n;i++){\n        while(il<=ir&&i-dq[il]>=k)il++;\n        while(il<=ir&&a[dq[ir]]>=a[i])ir--;\n        dq[++ir]=i;\n        if(i>=k)cout<<a[dq[il]]<<\" \";\n    }\n    cout << endl;\n}\nvoid ddl_min(){\n    il=1, ir=0;\n    for(int i=1;i<=n;i++){\n        while(il<=ir&&i-dq[il]>=k)il++;\n        while(il<=ir&&a[dq[ir]]<=a[i])ir--;\n        dq[++ir]=i;\n        if(i>=k)cout<<a[dq[il]]<<\" \";\n    }\n    cout << endl;\n}\n\n\nsigned main(){\n    cin >> n >> k;\n    for(int i=1;i<=n;i++)cin>>a[i];\n    ddl_max();\n    ddl_min();\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
5 3
1 2 2 -4 3
```

输出

```text
1 -4 -4
2 2 3
```
