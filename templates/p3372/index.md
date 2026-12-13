---
title: "线段树 1"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数据结构", "C++"]
summary: "线段树维护区间和。区间加在节点上累积懒标记，下传时按左右区间长度分别更新。"
date: "2026-12-13"
problem: "P3372"
source: "https://www.luogu.com.cn/problem/P3372"
record_id: "297303290"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\n#define l(u) (u<<1)\n#define r(u) (u<<1|1)\nconst int N = 1e5+10;\nint n, m, a[N], cnt = 0;\nstruct node{\n    int x, l=0;\n}tree[N*4];\n\nvoid lazy(int u, int l, int r){\n    if(tree[u].l){\n        tree[l(u)].l+=tree[u].l, tree[r(u)].l+=tree[u].l;\n        int mid=(l+r)/2;\n        tree[l(u)].x+=tree[u].l*(mid-l+1);\n        tree[r(u)].x+=tree[u].l*(r-mid);\n        tree[u].l=0;\n    }\n}\n\nvoid build(int u, int l, int r){\n    if(l==r){\n        tree[u].x=a[l];\n        return ;\n    }\n    int mid=(l+r)/2;\n    build(l(u),l,mid);\n    build(r(u),mid+1,r);\n    tree[u].x=tree[l(u)].x+tree[r(u)].x;\n}\nint query(int u, int l, int r, int L, int R){\n    if(L<=l&&r<=R){\n        return tree[u].x;\n    }\n    lazy(u, l, r);\n    int mid=(l+r)/2, cnt=0;\n    if(L<=mid) cnt+=query(l(u),l,mid,L,R);\n    if(mid<R) cnt+=query(r(u),mid+1,r,L,R);\n    return cnt;\n}\nvoid jia(int u, int l, int r, int L, int R, int k){\n    if(L<=l&&r<=R){\n        tree[u].l+=k;\n        tree[u].x+=k*(r-l+1);\n        return ;\n    }\n    lazy(u, l, r);\n    int mid=(l+r)/2, cnt=0;\n    if(L<=mid) jia(l(u),l,mid,L,R,k);\n    if(mid<R)  jia(r(u),mid+1,r,L,R,k);\n    tree[u].x=tree[l(u)].x+tree[r(u)].x;\n}\n\nsigned main(){\n    ios::sync_with_stdio(0);\n    cin.tie(0); cout.tie(0);\n    cin >> n >> m;\n    for(int i = 1; i <= n; i++){\n        cin >>a[i];\n    }\n    build(1,1,n);\n    while(m--){\n        int mode,x,y;\n        cin >> mode >> x >> y;\n        if(mode == 1){\n            int k;\n            cin >> k;\n            jia(1,1,n,x,y,k);\n        }\n        else{\n            cout << query(1,1,n,x,y) << endl;\n        }\n    }\n    return 0;\n}\n"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
4 4
1 2 3 4
1 1 4 2
2 2 3
1 3 4 -5
2 1 4
```

输出

```text
9
8
```
