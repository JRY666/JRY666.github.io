---
title: "可持久化线段树 1（可持久化数组）"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数据结构", "C++"]
summary: "可持久化线段树复制修改路径，查询从指定版本的根出发。"
date: "2026-12-13"
problem: "P3919"
source: "https://www.luogu.com.cn/problem/P3919"
record_id: "269809981"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n// #define int long long\nconst int N=1e6+10;\nint n,m,cnt=0;\nint a[N],b[N];\nstruct node{\n    int l,r;\n    int x;\n}tr[N*30];\nint bx(int u){\n    cnt++;\n    tr[cnt]=tr[u];\n    return cnt;\n}\nint build(int u,int l,int r){\n    u=bx(u);\n    if(l==r){\n        tr[u].x=a[l];\n        return u;\n    }\n    int mid=l+r>>1;\n\ttr[u].l=build(tr[u].l,l,mid);\n\ttr[u].r=build(tr[u].r,mid+1,r);\n\treturn u;\n}\nint add(int u,int l,int r,int ix,int x){\n    u=bx(u);\n    if(l==r){\n        tr[u].x=x;\n        return u;\n    }\n    int mid=l+r>>1;\n\tif(ix<=mid) tr[u].l=add(tr[u].l,l,mid,ix,x);\n\tif(ix>mid)  tr[u].r=add(tr[u].r,mid+1,r,ix,x);\n\treturn u;\n}\nint query(int u,int l,int r,int ix){\n    if(l==r){\n        return tr[u].x;\n    }\n    int mid=l+r>>1;\n\tif(ix<=mid) return query(tr[u].l,l,mid,ix);\n\tif(ix>mid)  return query(tr[u].r,mid+1,r,ix);\n}\n\n\nsigned main(){\n    ios::sync_with_stdio(0);\n\tcin>>n>>m;\n\tfor(int i=1;i<=n;i++) cin>>a[i];\n    b[0]=build(1,1,n);\n\tfor(int i=1;i<=m;i++){\n\t\tint mode;\n\t\tint x,y,z;\n\t\tcin>>x>>mode>>y;\n\t\tif(mode==1){\n            cin>>z;\n\t\t\tb[i]=add(b[x],1,n,y,z);\n\t\t}\n\t\telse{\n            cout<<query(b[x],1,n,y)<<endl;\n            b[i]=b[x];\n        } \n\t}\n\t\n\treturn 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
2 4
1 2
0 1 1 9
0 2 1
1 2 1
2 2 1
```

输出

```text
1
9
1
```
