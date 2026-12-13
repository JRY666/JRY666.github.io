---
title: "AC 自动机"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "字符串", "C++"]
summary: "AC 自动机在文本扫描后按 BFS 逆序沿失配指针累加出现次数，重复模式串共享终点。"
date: "2026-12-13"
problem: "P5357"
source: "https://www.luogu.com.cn/problem/P5357"
record_id: "277319956"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n// #define int long long\nconst int N=2e5+10;\nint n,root=0;\nstring s[N],t;\nint tr[N][30];\nint cur=0,ans[N];\nint fail[N];\nvector<int> cnt[N];\n\nvoid trie(string s,int id){\n    int x=root;\n    for(auto v:s){\n        v=v-'a';\n        if(tr[x][v]==0){\n            tr[x][v]=++cur;\n        }\n        x=tr[x][v];\n    }\n    cnt[x].push_back(id);\n    \n}\nint order[N],oc=0;\nvoid init(){\n    queue<int> q;\n    int x=root;\n    for(int i=0;i<26;i++){\n        if(tr[x][i]) {\n            int t=tr[x][i];\n            q.push(t);\n            fail[t]=0;\n            order[++oc]=t;\n        }\n    }\n    while(!q.empty()){\n        x=q.front();\n        q.pop();\n        for(int i=0;i<26;i++){\n            if(tr[x][i]) {\n                int t=tr[x][i];\n                q.push(t);\n                fail[t]=tr[fail[x]][i];\n                order[++oc]=t;\n            }\n            else{\n                tr[x][i]=tr[fail[x]][i];\n            }\n        }\n    }\n}\nint flag[N];\nvoid ac(string s){\n    int x=root;\n    for(auto v:s){\n        v=v-'a';\n        x=tr[x][v];\n        flag[x]++;\n    }\n    for(int i=oc;i>=1;i--){\n        int o=order[i];\n        flag[fail[o]]+=flag[o];\n        for(auto v:cnt[o]) ans[v]=flag[o];\n    }\n}\n\nsigned main(){\n    cin>>n;\n    for(int i=1;i<=n;i++) cin>>s[i];\n    cin>>t;\n    for(int i=1;i<=n;i++) trie(s[i],i);\n    init();\n    ac(t);\n    for(int i=1;i<=n;i++) cout<<ans[i]<<endl;\n\treturn 0;\n}"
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
a
aa
a
ba
baaa
```

输出

```text
3
2
3
1
```
