---
title: "拉格朗日插值"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数学与博弈", "C++"]
summary: "拉格朗日插值枚举每个已知点的贡献，分母用快速幂求模逆元。"
date: "2026-12-13"
problem: "P4781"
source: "https://www.luogu.com.cn/problem/P4781"
record_id: "310548801"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N=2005,mod=998244353;\nint n,k,x[N],y[N],ans;\n\nint ksm(int a,int b){\n    int res=1;\n    while(b){\n        if(b&1) res=res*a%mod;\n        a=a*a%mod;\n        b>>=1;\n    }\n    return res;\n}\n\nsigned main(){\n    ios::sync_with_stdio(0);\n    cin.tie(0),cout.tie(0);\n    cin>>n>>k;\n    for(int i=1;i<=n;i++) cin>>x[i]>>y[i];\n    for(int i=1;i<=n;i++){\n        int a=y[i],b=1;\n        for(int j=1;j<=n;j++){\n            if(i==j) continue;\n            a=a*(k-x[j]+mod)%mod;\n            b=b*(x[i]-x[j]+mod)%mod;\n        }\n        ans=(ans+a*ksm(b,mod-2)%mod)%mod;\n    }\n    cout<<ans<<endl;\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
3 4
1 1
2 4
3 9
```

输出

```text
16
```
