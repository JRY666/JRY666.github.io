---
title: "线段树 1.5"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数据结构", "C++"]
summary: "动态开点线段树只维护增量。查询时再用等差数列求和公式补回原数组的区间和。"
date: "2026-12-13"
problem: "P13825"
source: "https://www.luogu.com.cn/problem/P13825"
record_id: "306507832"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int unsigned long long\n#define ls(x) tr[x].ls\n#define rs(x) tr[x].rs\n#define mid ((l+r)>>1)\nconst int N=1e5+10,M=8e6+10;\nint n,m,cur=0,rt=0;\nstruct Node{\n    int l,r,x,ls,rs;\n    int la=0;\n} tr[M];\n\nvoid pu(int u){\n    tr[u].x=tr[ls(u)].x+tr[rs(u)].x;\n}\n\nvoid pd(int u,int l,int r){\n    int add=tr[u].la;\n    if(add){\n        if(!ls(u)) ls(u)=++cur;\n        if(!rs(u)) rs(u)=++cur;\n        tr[ls(u)].x+=(mid-l+1)*add;\n        tr[rs(u)].x+=(r-mid)*add;\n        tr[ls(u)].la+=add,tr[rs(u)].la+=add;\n    }\n    tr[u].la=0;\n}\n\nvoid add(int &u,int l,int r,int al,int ar,int x){\n    if(!u) u=++cur;\n    if(al<=l&&r<=ar){\n        tr[u].x+=x*(r-l+1);\n        tr[u].la+=x;\n        return;\n    }\n    pd(u,l,r);\n    if(al<=mid) add(ls(u),l,mid,al,ar,x);\n    if(ar>mid) add(rs(u),mid+1,r,al,ar,x);\n    pu(u);\n}\n\nint query(int u,int l,int r,int al,int ar){\n    if(!u) return 0;\n    if(al<=l&&r<=ar) return tr[u].x;\n    pd(u,l,r);\n    int res=0;\n    if(al<=mid) res+=query(ls(u),l,mid,al,ar);\n    if(ar>mid) res+=query(rs(u),mid+1,r,al,ar);\n    return res;\n}\n\nsigned main(){\n    ios::sync_with_stdio(0);\n    cin.tie(0),cout.tie(0);\n    cin>>n>>m;\n    for(int i=1,op,l,r,k;i<=m;i++){\n        cin>>op>>l>>r;\n        if(op==1){\n            cin>>k;\n            add(rt,1,n,l,r,k);\n        }\n        else{\n            cout<<query(rt,1,n,l,r)+(l+r)*(r-l+1)/2<<'\\n';\n        }\n    }\n    return 0;\n}"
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
2 1 4
1 1 3 5
2 2 4
```

输出

```text
10
19
```
