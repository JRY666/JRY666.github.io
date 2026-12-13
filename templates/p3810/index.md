---
title: "三维偏序 / 陌上花开"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "离线算法与扫描线", "C++"]
summary: "CDQ 分治处理三维偏序，先合并重复点，再用树状数组统计贡献。"
date: "2026-12-13"
problem: "P3810"
source: "https://www.luogu.com.cn/problem/P3810"
record_id: "295873918"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\n#define mid ((l+r)>>1)\n#define lowbit(x) (x&(-x))\nconst int N=2e5+10;\n\nstruct Node{int a,b,c,w,ans;}p[N],e[N],xx[N];\nint n,k,m,tr[N],res[N];\n\nbool cmp(const Node &x,const Node &y){\n    if(x.a!=y.a) return x.a<y.a;\n    if(x.b!=y.b) return x.b<y.b;\n    return x.c<y.c;\n}\n\nvoid add(int x,int v){\n    for(;x<=k;x+=lowbit(x)) tr[x]+=v;\n}\nint query(int x){\n    int sum=0;\n    for(;x;x-=lowbit(x)) sum+=tr[x];\n    return sum;\n}\n\nvoid cdq(int l,int r){\n    if(l==r) return;\n    cdq(l,mid),cdq(mid+1,r);\n    int i=l,j=mid+1,idx=l;\n    while(i<=mid&&j<=r){\n        if(e[i].b<=e[j].b){\n            add(e[i].c,e[i].w);\n            xx[idx++]=e[i++];\n        }else{\n            e[j].ans+=query(e[j].c);\n            xx[idx++]=e[j++];\n        }\n    }\n    while(i<=mid){\n        add(e[i].c,e[i].w);\n        xx[idx++]=e[i++];\n    }\n    while(j<=r){\n        e[j].ans+=query(e[j].c);\n        xx[idx++]=e[j++];\n    }\n    for(int i=l;i<=mid;i++) add(e[i].c,-e[i].w);\n    for(int i=l;i<=r;i++) e[i]=xx[i];\n}\n\nsigned main(){\n    ios::sync_with_stdio(0),cin.tie(0),cout.tie(0);\n    cin>>n>>k;\n    for(int i=1;i<=n;i++) cin>>p[i].a>>p[i].b>>p[i].c;\n    sort(p+1,p+n+1,cmp);\n    for(int i=1;i<=n;i++){\n        if(i==1||p[i].a!=p[i-1].a||p[i].b!=p[i-1].b||p[i].c!=p[i-1].c){\n            e[++m]=p[i];\n            e[m].w=1;\n        }else e[m].w++;\n    }\n    cdq(1,m);\n    for(int i=1;i<=m;i++) res[e[i].ans+e[i].w-1]+=e[i].w;\n    for(int i=0;i<n;i++) cout<<res[i]<<endl;\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
3 3
1 1 1
1 1 1
2 2 2
```

输出

```text
0
2
1
```
