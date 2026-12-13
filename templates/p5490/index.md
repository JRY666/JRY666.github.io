---
title: "扫描线 & 矩形面积并"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "离线算法与扫描线", "C++"]
summary: "扫描线按横坐标处理矩形进出事件，用线段树维护纵轴覆盖长度并累加面积。"
date: "2026-12-13"
problem: "P5490"
source: "https://www.luogu.com.cn/problem/P5490"
record_id: "313916655"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\n#define ls (u<<1)\n#define rs ((u<<1)|1)\n#define mid ((l+r)>>1)\nconst int N=2e5+10;\nint n,m,k,ans=0;\nint a[N];\nstruct Node{\n\tint x,op,y,yy;\n}b[N];\nunordered_map<int,int> mp;\nbool cmp(Node x,Node y){\n\treturn x.x<y.x;\n}\nint tr[N<<3],sum[N<<3];\n\nvoid pu(int u,int l,int r){\n\tif(tr[u]>0) sum[u]=a[r+1]-a[l];\n\telse sum[u]=sum[ls]+sum[rs];\n}\n\nvoid add(int u,int l,int r,int al,int ar,int x){\n\tif(al<=l&&r<=ar){\n\t\ttr[u]+=x;\n\t\tpu(u,l,r);\n\t\treturn ;\n\t}\n\tif(al<=mid) add(ls,l,mid,al,ar,x);\n\tif(ar>mid) add(rs,mid+1,r,al,ar,x);\n\tpu(u,l,r);\n}\n\nsigned main(){\n\tcin>>n;\n\tfor(int i=1,x,xx,y,yy;i<=n;i++){\n\t\tcin>>x>>y>>xx>>yy;\n\t\ta[i*2-1]=y,a[i*2]=yy;\n\t\tb[i*2-1]={x,1,y,yy};\n\t\tb[i*2]={xx,-1,y,yy};\n\t}\n\tsort(a+1,a+1+2*n);\n\tm=unique(a+1,a+1+n*2)-a-1;\n\tfor(int i=1;i<=m;i++) mp[a[i]]=i;\n\tsort(b+1,b+1+2*n,cmp);\n\tfor(int i=1;i<=n*2;i++){\n\t\tauto [x,op,y,yy]=b[i];\n\t\ty=mp[y],yy=mp[yy]-1;\n\t\tif(i-1) ans+=(x-b[i-1].x)*sum[1];\n\t\tadd(1,1,m,y,yy,op);\n\t}\n\tcout<<ans<<endl;\n\treturn 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
2
0 0 2 2
1 1 3 3
```

输出

```text
7
```
