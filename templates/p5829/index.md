---
title: "失配树"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "字符串", "C++"]
summary: "在 KMP 失配树上用倍增求公共祖先。若结果等于任一查询点，还要跳到它的父节点。"
date: "2026-12-13"
problem: "P5829"
source: "https://www.luogu.com.cn/problem/P5829"
record_id: "311298519"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\nconst int N=1e6+10;\nint Q,n,m,k;\nint fail[N];\nint dep[N];\nint f[N][50];\nstring s1,s;\n\n\nint calc(int x,int y){\n    if(dep[x]<dep[y]) swap(x,y);\n    for(int j=20;j>=0;j--){\n        if(dep[f[x][j]]>=dep[y]){\n            x=f[x][j];\n        }\n    }\n    if(x==y) return x;\n    for(int j=20;j>=0;j--){\n        if(f[x][j]!=f[y][j]){\n            x=f[x][j];\n            y=f[y][j];\n        }\n    }\n    return f[x][0];\n}\n\nsigned main(){\n\tios::sync_with_stdio(0);\n\tcin.tie(0),cout.tie(0);\n\tcin>>s>>Q;\n\tn=s.size(),m=s1.size();\n\ts=\" \"+s;\n\tint r=0;\n\tfor(int i=2;i<=n;i++){\n\t\twhile(r!=0&&s[i]!=s[r+1]) r=fail[r];\n\t\tif(s[i]==s[r+1]) r++;\n\t\tfail[i]=r;\n\t}\n    for(int i=1;i<=n;i++){\n        f[i][0]=fail[i];\n        dep[i]=dep[fail[i]]+1;\n        for(int j=1;j<=20;j++){\n            f[i][j]=f[f[i][j-1]][j-1];\n        }\n    }\n    while(Q--){\n        int x,y;\n        cin>>x>>y;\n        int z=calc(x,y);\n        if(z==x||z==y) z=f[z][0];\n        cout<<z<<endl;\n    }\n    \n\treturn 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
aaaa
2
3 4
2 2
```

输出

```text
2
1
```
