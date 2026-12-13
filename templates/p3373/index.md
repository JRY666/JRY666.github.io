---
title: "线段树 2"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数据结构", "C++"]
summary: "线段树同时维护乘法和加法标记。新乘数也要乘到已有加法标记上。"
date: "2026-12-13"
problem: "P3373"
source: "https://www.luogu.com.cn/problem/P3373"
record_id: "306483783"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\n#define ls (u<<1)\n#define rs (u<<1|1)\n#define mid ((l+r)>>1)\nconst int N=1e5+10;\nint n,m,Q;\nint a[N];\nstruct Node{\n    int l,r,x;\n    int la,lm;\n} tr[N*8];\n\nvoid pd(int u,int l,int r){\n    int add=tr[u].la,mul=tr[u].lm;\n    tr[ls].x=tr[ls].x*mul+add*(mid-l+1);\n    tr[ls].x%=m;\n    tr[ls].la=(tr[ls].la*mul+add)%m;\n    tr[ls].lm=tr[ls].lm*mul%m;\n    tr[rs].x=tr[rs].x*mul+add*(r-mid);\n    tr[rs].x%=m;\n    tr[rs].la=(tr[rs].la*mul+add)%m;\n    tr[rs].lm=tr[rs].lm*mul%m;\n    tr[u].la=0,tr[u].lm=1;\n}\n\nvoid build(int u,int l,int r){\n    tr[u].lm=1;\n    if(l==r){\n        tr[u].x=a[l];\n        return ;\n    }\n    build(ls,l,mid);\n    build(rs,mid+1,r);\n    tr[u].x=(tr[ls].x+tr[rs].x)%m;\n}\n\nvoid add(int u,int l,int r,int al,int ar,int x){\n    if(al<=l&&r<=ar){\n        tr[u].x+=x*(r-l+1);\n        tr[u].la+=x;\n        return ;\n    }\n    pd(u,l,r);\n    if(al<=mid) add(ls,l,mid,al,ar,x);\n    if(ar>mid) add(rs,mid+1,r,al,ar,x);\n    tr[u].x=(tr[ls].x+tr[rs].x)%m;\n}\nvoid mul(int u,int l,int r,int al,int ar,int x){\n    if(al<=l&&r<=ar){\n        tr[u].x*=x;\n        tr[u].x%=m;\n        tr[u].la=tr[u].la*x%m;\n        tr[u].lm=tr[u].lm*x%m;\n        return ;\n    }\n    pd(u,l,r);\n    if(al<=mid) mul(ls,l,mid,al,ar,x);\n    if(ar>mid) mul(rs,mid+1,r,al,ar,x);\n    tr[u].x=(tr[ls].x+tr[rs].x)%m;\n}\n\nint query(int u,int l,int r,int al,int ar){\n    if(al<=l&&r<=ar){\n        return tr[u].x;\n    }\n    pd(u,l,r);\n    int res=0;\n    if(al<=mid) res+=query(ls,l,mid,al,ar);\n    if(ar>mid) res+=query(rs,mid+1,r,al,ar);\n    return res%m;\n}\n\nsigned main(){\n    cin>>n>>Q>>m;\n    for(int i=1;i<=n;i++){\n        cin>>a[i];\n    }\n    build(1,1,n);\n    for(int i=1,op,l,r,k;i<=Q;i++){\n        cin>>op>>l>>r;\n        if(op==1){\n            cin>>k;\n            mul(1,1,n,l,r,k);\n        }\n        else if(op==2){\n            cin>>k;\n            add(1,1,n,l,r,k);\n        }\n        else{\n            cout<<query(1,1,n,l,r)<<endl;\n        }\n    }\n    \n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
3 4 100
1 2 3
2 1 3 2
1 1 3 3
3 1 2
3 2 3
```

输出

```text
21
27
```
