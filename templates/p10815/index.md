---
title: "快速读入"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "基础算法", "C++"]
summary: "用 getchar_unlocked 逐字符读入带符号整数并求和。该函数依赖运行平台。"
date: "2026-12-13"
problem: "P10815"
source: "https://www.luogu.com.cn/problem/P10815"
record_id: "306096242"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\nint n,ans=0;\n\nint read(){\n    int x=0;\n    char ff=' ';\n    while(!(ff>='0'&&ff<='9'||ff=='-')) ff=getchar_unlocked();\n    int f=1;\n    if(ff=='-') f=-1;\n    else x=ff-'0';\n    while(1){\n        ff=getchar_unlocked();\n        if(ff>='0'&&ff<='9')  x=x*10+ff-'0';\n        else break;\n    }\n    return x*f;\n}\n\nsigned main(){\n    n=read();\n    for(int i=1;i<=n;i++) ans+=read();\n    cout<<ans;\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
4
5 -2 0 6
```

输出

```text
9
```
