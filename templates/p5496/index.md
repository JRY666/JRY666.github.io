---
title: "回文树 / 回文自动机（PAM）"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "字符串", "C++"]
summary: "回文自动机在线插入字符，沿失配链接统计当前前缀的回文后缀个数。读入字符按上次答案偏移。"
date: "2026-12-13"
problem: "P5496"
source: "https://www.luogu.com.cn/problem/P5496"
record_id: "313394036"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\nconst int N=5e5+10;\nint n,tot=1,last=0,k=0;\nint ch[N][26],len[N],fail[N],f[N];\nstring s;\n\nint getfail(int u,int i){\n    while(s[i-len[u]-1]!=s[i]) u=fail[u];\n    return u;\n}\n\nvoid insert(int i){\n    int c=s[i]-'a';\n    int p=getfail(last,i);\n    if(!ch[p][c]){\n        int u=++tot;\n        len[u]=len[p]+2;\n        fail[u]=ch[getfail(fail[p],i)][c];\n        f[u]=f[fail[u]]+1;\n        ch[p][c]=u;\n    }\n    last=ch[p][c];\n}\n\nsigned main(){\n    ios::sync_with_stdio(0);\n    cin.tie(0),cout.tie(0);\n    cin>>s;\n    n=s.size();\n    s=\"#\"+s;\n    len[0]=0,len[1]=-1;\n    fail[0]=fail[1]=1;\n    for(int i=1;i<=n;i++){\n        s[i]=(s[i]-'a'+k)%26+'a';\n        insert(i);\n        k=f[last];\n        cout<<k<<' ';\n    }\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
az
```

输出

```text
1 2
```
