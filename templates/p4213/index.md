---
title: "杜教筛"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数学与博弈", "C++"]
summary: "杜教筛先线性筛出小范围的欧拉函数与莫比乌斯函数前缀和，再用整除分块和记忆化递归计算大范围答案。"
date: "2026-12-13"
problem: "P4213"
source: "https://www.luogu.com.cn/problem/P4213"
record_id: "290679207"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N=5e6+10;\nint n,l;\nint phi[N],mu[N];\nint pri[N],cnt;\nbool vis[N];\nint sp[N], sm[N];\nunordered_map<int,int> mp_p,mp_m;\n\nvoid get(int n){\n    phi[1]=1;\n    mu[1]=1;\n    for(int i=2;i<=n;i++){\n        if(!vis[i]){\n            pri[cnt++]=i;\n            phi[i]=i-1;\n            mu[i]=-1;\n        }\n        for(int j=0;j<cnt&&i*pri[j]<=n;j++){\n            int x=i*pri[j];\n            vis[x]=1;\n            if(i%pri[j]==0){\n                phi[x]=phi[i]*pri[j];\n                mu[x]=0;\n                break;\n            }\n            else{\n                phi[x]=phi[i]*(pri[j]-1);\n                mu[x]=-mu[i];\n            }\n        }\n    }\n    for(int i=1;i<=n;i++)\n    {\n        sp[i]=sp[i-1]+phi[i];\n        sm[i]=sm[i-1]+mu[i];\n    }\n}\n\nint ans1(int n)\n{\n    if(n<=N) return sp[n];\n    if(mp_p.count(n))  return mp_p[n];\n    int ans=n*(n+1)/2;\n    for(int l=2,r;l<=n;l=r+1){\n        int x=n/l;\n        r=n/x;\n        ans-=(r-l+1)*ans1(x);\n    }\n    return mp_p[n]=ans;\n}\nint ans2(int n)\n{\n    if(n<=N) return sm[n];\n    if(mp_m.count(n))  return mp_m[n];\n    int ans=1;\n    for(int l=2,r;l<=n;l=r+1){\n        int x=n/l;\n        r=n/x;\n        ans-=(r-l+1)*ans2(x);\n    }\n    return mp_m[n]=ans;\n}\n\nsigned main(){\n    int T;\n    cin>>T;\n    get(5000000);\n    while(T--){\n        cin>>n;\n        cout<<ans1(n)<<\" \"<<ans2(n)<<endl;;\n    }\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
1
5
```

输出

```text
10 -2
```
