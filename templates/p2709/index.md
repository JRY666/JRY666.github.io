---
title: "莫队 / 小 B 的询问"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "离线算法与扫描线", "C++"]
summary: "莫队按左端点分块，块内交替排序右端点。移动指针时维护各颜色出现次数的平方和。"
date: "2026-12-13"
problem: "P2709"
source: "https://www.luogu.com.cn/problem/P2709"
record_id: "312703387"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long \nconst int N=1e5+10;\nint n,kn,m,k,s=0;\nint a[N];\nstruct Node{\n\tint l,r,id;\n} b[N];\nint ans[N],f[N];\n\nbool cmp(Node x,Node y){\n\tint xl=(x.l-1)/kn,yl=(y.l-1)/kn;\n\tif(xl==yl) {\n        if(xl&1) return x.r<y.r;\n        return x.r>y.r;\n    }\n    return xl<yl;\n}\n\nvoid del(int x){\n\ts-=f[a[x]]*f[a[x]];\n\tf[a[x]]--;\n\ts+=f[a[x]]*f[a[x]];\n}\nvoid add(int x){\n\ts-=f[a[x]]*f[a[x]];\n\tf[a[x]]++;\n\ts+=f[a[x]]*f[a[x]];\n}\n\nsigned main(){\n\tios::sync_with_stdio(0);\n\tcin.tie(0),cout.tie(0);\n\tcin>>n>>m>>k;\n\tkn=sqrt(n);\n\tfor(int i=1;i<=n;i++){\n\t\tcin>>a[i];\n\t}\n\tfor(int i=1;i<=m;i++){\n\t\tcin>>b[i].l>>b[i].r;\n\t\tb[i].id=i;\n\t}\n\tsort(b+1,b+1+m,cmp);\n\tint al=1,ar=0;\n\tfor(int i=1;i<=m;i++){\n\t\tauto [l,r,id]=b[i];\n\t\twhile(al>l) add(--al);\n\t\twhile(al<l) del(al++);\n\t\twhile(ar<r) add(++ar);\n\t\twhile(ar>r) del(ar--);\n\t\tans[id]=s;\n\t}\n\tfor(int i=1;i<=m;i++){\n\t\tcout<<ans[i]<<'\\n';\n\t}\n\t\n\treturn 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
5 3 3
1 2 1 3 2
1 5
2 3
3 3
```

输出

```text
9
2
1
```
