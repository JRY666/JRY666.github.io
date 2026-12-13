---
title: "重链剖分 / 树链剖分"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "图论与树", "C++"]
summary: "两次 DFS 完成重链剖分。路径按链拆成若干区间，子树对应一段连续编号，统一交给线段树维护。"
date: "2026-12-13"
problem: "P3384"
source: "https://www.luogu.com.cn/problem/P3384"
record_id: "285773617"
ac_code: "#include <bits/stdc++.h>\nusing namespace std;\n#define int long long\n#define lz (u<<1)\n#define rz (u<<1|1)\n#define mid ((l+r)>>1)\n#define len (r-l+1)\n#define lowbit(x) (x&-x)\nconst int N=2e5+10;\nint n,m,R,p;\nint a[N];\nvector<int> g[N];\nint sz[N],zs[N],dep[N],f[N],id[N],top[N];\nint na[N];\nvoid dfs1(int u,int fu) {\n    int msz=-1;\n    f[u]=fu;\n    sz[u]=1;\n\tfor(auto v:g[u]){\n\t\tif(v==fu) continue;\n\t\tdep[v]=dep[u]+1;\n\t\tdfs1(v,u);\n\t\tsz[u]+=sz[v];\n\t\tif(sz[v]>msz){\n\t\t\tmsz=sz[v];\n\t\t\tzs[u]=v;\n\t\t}\n\t}\n}\nint cur=0;\nvoid dfs2(int u,int ff) {\n    id[u]=++cur;\n    na[cur]=a[u];\n    top[u]=ff;\n    if(!zs[u]) return;\n    dfs2(zs[u],ff);\n\tfor(auto v:g[u]){\n\t\tif(v==f[u]||v==zs[u]) continue;\n\t\tdfs2(v,v);\n\t}\n}\n\nint tr1[N],tr2[N];\nvoid add1(int u,int k){\n\tif(u<=0) return;\n\tfor(int i=u;i<=n;i+=lowbit(i)){\n\t\ttr1[i]=(tr1[i]+k)%p;\n\t\ttr2[i]=(tr2[i]+u*k)%p;\n\t}\n}\nvoid build(int u,int l,int r){\n\tfor(int i=1;i<=n;i++){\n\t\tint val=(na[i]-na[i-1]+p)%p;\n\t\tadd1(i,val);\n\t}\n}\nint query1(int u){\n\tif(u<=0) return 0;\n\tint cnt=0;\n\tfor(int i=u;i>=1;i-=lowbit(i)){\n\t\tcnt=(cnt+tr1[i]*(u+1)-tr2[i])%p;\n\t}\n\treturn (cnt+p)%p;\n}\nint query(int u,int l,int r,int al,int ar){\n\treturn (query1(ar)-query1(al-1)+p)%p;\n}\nvoid add(int u,int l,int r,int al,int ar,int ax){\n    add1(al,(ax%p+p)%p);\n    add1(ar+1,((-ax)%p+p)%p);\n}\n\nvoid tr_add(int l,int r,int k){\n\twhile(top[l]!=top[r]){\n\t\tif(dep[top[l]]<dep[top[r]]) swap(l,r);\n\t\tadd(1,1,n,id[top[l]],id[l],k);\n\t\tl=f[top[l]];\n\t}\n\tif(dep[l]>dep[r]) swap(l,r);\n\tadd(1,1,n,id[l],id[r],k);\n}\nint tr_query(int l,int r){\n\tint ans=0;\n\twhile(top[l]!=top[r]){\n\t\tif(dep[top[l]]<dep[top[r]]) swap(l,r);\n\t\tans=(ans+query(1,1,n,id[top[l]],id[l]))%p;\n\t\tl=f[top[l]];\n\t}\n\tif(dep[l]>dep[r]) swap(l,r);\n\tans=(ans+query(1,1,n,id[l],id[r]))%p;\n\treturn ans;\n}\n\nsigned main(){\n\tios::sync_with_stdio(false);cin.tie(0);\n\tcin>>n>>m>>R>>p;\n\tfor(int i=1;i<=n;i++)cin>>a[i];\n\tfor(int i=1;i<n;i++){\n\t\tint x,y;\n\t\tcin>>x>>y;\n\t\tg[x].push_back(y);\n\t\tg[y].push_back(x);\n\t}\n\tdep[R]=1;\n\tdfs1(R,0);\n\tdfs2(R,R);\n\tbuild(1,1,n);\n\tfor(int i=1;i<=m;i++){\n\t\tint mode,x,y,z;\n\t\tcin>>mode>>x;\t\t\n\t\tif(mode==1){\n\t\t\tcin>>y>>z;\n\t\t\ttr_add(x,y,z);\n\t\t}\n\t\tif(mode==2){\n\t\t\tcin>>y;\n\t\t\tcout<<tr_query(x,y)<<\"\\n\";\n\t\t}\n\t\tif(mode==3){\n\t\t\tcin>>z;\n\t\t\tadd(1,1,n,id[x],id[x]+sz[x]-1,z);\n\t\t}\n\t\tif(mode==4){\n\t\t\tcout<<query(1,1,n,id[x],id[x]+sz[x]-1)<<\"\\n\";\n\t\t}\n\t}\n    return 0;\n}\n"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
3 4 1 100
1 2 3
1 2
1 3
2 2 3
1 1 2 3
3 3 1
4 1
```

输出

```text
6
13
```
