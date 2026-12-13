---
title: "普通平衡树（数据加强版）"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数据结构", "C++"]
summary: "FHQ Treap 维护动态有序集合。操作参数用上次查询结果异或解码，最后输出所有查询结果的异或和。"
date: "2026-12-13"
problem: "P6136"
source: "https://www.luogu.com.cn/problem/P6136"
record_id: "305834397"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N=1.5e6+10;\nint n,m;\nint cnt,root,op,k,x,y,z;\nint ans=0,last=0;\nstruct Node{\n    int ls,rs,v,rk,sz;\n} t[N];\n\nint add(int x){\n    int p=++cnt;\n    t[p].v=x,t[p].sz=1,t[p].rk=rand();\n    return p;\n}\n\nvoid pushup(int p){\n    t[p].sz=t[t[p].ls].sz+t[t[p].rs].sz+1;\n}\n\nvoid split(int p,int k,int &x,int &y){\n    if(!p){x=y=0;return;}\n    if(t[p].v<=k){\n        x=p;\n        split(t[p].rs,k,t[p].rs,y);\n    }\n    else{\n        y=p;\n        split(t[p].ls,k,x,t[p].ls);\n    }\n    pushup(p);\n}\n\nint merge(int x,int y){\n    if(!x||!y) return x+y;\n    if(t[x].rk<t[y].rk){\n        t[x].rs=merge(t[x].rs,y);\n        pushup(x);\n        return x;\n    }\n    t[y].ls=merge(x,t[y].ls);\n    pushup(y);\n    return y;\n}\n\nint get(int p,int k){\n    int s=t[t[p].ls].sz;\n    if(k<=s) return get(t[p].ls,k);\n    if(k==s+1) return t[p].v;\n    return get(t[p].rs,k-s-1);\n}\n\nsigned main(){\n    ios::sync_with_stdio(0);\n    cin.tie(0),cout.tie(0);\n    srand(114514);\n    cin>>n>>m;\n    for(int i=1,k;i<=n;i++){\n        cin>>k;\n        split(root,k,x,y);\n        root=merge(merge(x,add(k)),y);\n    }\n    while(m--){\n        cin>>op>>k;\n        k^=last;\n        if(op==1){\n            split(root,k,x,y);\n            root=merge(merge(x,add(k)),y);\n            continue;\n        }\n        if(op==2){\n            split(root,k,x,z);\n            split(x,k-1,x,y);\n            if(y) y=merge(t[y].ls,t[y].rs);\n            root=merge(merge(x,y),z);\n            continue;\n        }\n        if(op==3){\n            split(root,k-1,x,y);\n            last=t[x].sz+1;\n            root=merge(x,y);\n        }\n        if(op==4) last=get(root,k);\n        if(op==5){\n            split(root,k-1,x,y);\n            last=get(x,t[x].sz);\n            root=merge(x,y);\n        }\n        if(op==6){\n            split(root,k,x,y);\n            last=get(y,1);\n            root=merge(x,y);\n        }\n        ans^=last;\n    }\n    cout<<ans<<endl;\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
3 2
1 3 5
4 2
3 6
```

输出

```text
0
```
