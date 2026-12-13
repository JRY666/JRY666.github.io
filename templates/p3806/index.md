---
title: "点分治"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "图论与树", "C++"]
summary: "点分治逐棵处理重心的子树，查找其他子树中是否有距离可以凑成询问值。"
date: "2026-12-13"
problem: "P3806"
source: "https://www.luogu.com.cn/problem/P3806"
record_id: "296195396"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\n#define fi first\n#define se second\nconst int N=1e4+10,M=1e8+10;\nint n,m;\nint q[N];\nstruct Node{\n    int v,w;\n};\nvector<Node> g[N];\nint rt=1;\n\nint sz[N];\nbool vis[N],ans[N],had[M];\nint cnt,cnt2;\nint dis[N],mx[N];\nint tmp[N];\n\nvoid dfs(int u,int fa,int d){\n    dis[++cnt]=d;\n    for(auto [v,w]:g[u]){\n        if(vis[v]||v==fa) continue;\n        dfs(v,u,d+w);\n    }\n}\n\nvoid get(int u){\n    int len=0;\n    had[0]=1;\n    for(auto [v,w]:g[u]){\n        if(vis[v]) continue;\n        cnt=0;\n        dfs(v,u,w);\n        for(int i=1;i<=cnt;i++){\n            for(int j=1;j<=m;j++){\n                if(dis[i]<=q[j]){\n                    ans[j]|=had[q[j]-dis[i]];\n                }\n            }\n        }\n        for(int i=1;i<=cnt;i++){\n            had[dis[i]]=1;\n            tmp[++len]=dis[i];\n        }\n    }\n    for(int i=1;i<=len;i++){\n        had[tmp[i]]=0;\n    }\n\n}\n\nvoid get_rt(int u,int fa){\n    sz[u]=1,mx[u]=0;\n    for(auto [v,w]:g[u]){\n        if(v==fa||vis[v]) continue;\n        get_rt(v,u);\n        sz[u]+=sz[v];\n        mx[u]=max(mx[u],sz[v]);\n    }\n    mx[u]=max(mx[u],cnt2-sz[u]);\n    if(mx[u]<mx[rt]) rt=u;\n}\n\nvoid div(int u){\n    vis[u]=1;\n    get(u);\n    for(auto [v,w]:g[u]){\n        if(vis[v]) continue;\n        cnt2=sz[v],rt=0;\n        get_rt(v,u);\n        get_rt(rt,0);\n        div(rt);\n    }\n\n}\n\nsigned main(){\n    cin>>n>>m;\n    for(int i=1;i<n;i++){\n        int u,v,w;\n        cin>>u>>v>>w;\n        g[u].push_back({v,w});\n        g[v].push_back({u,w});\n    }\n    for(int i=1;i<=m;i++){\n        cin>>q[i];\n    }\n    mx[0]=1e18,cnt2=n;\n    get_rt(1,0);\n    get_rt(rt,0);\n    div(rt);\n    for(int i=1;i<=m;i++){\n        cout<<(ans[i]? \"AYE\":\"NAY\")<<endl;\n    }\n    return 0;\n}\n"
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
1 2 3
2 3 4
7
5
```

输出

```text
AYE
NAY
```
