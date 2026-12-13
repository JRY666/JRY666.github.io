---
title: "快速幂"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数学与博弈", "C++"]
summary: "快速幂按指数二进制位累乘，底数每轮平方取模。"
date: "2026-12-13"
problem: "P1226"
source: "https://www.luogu.com.cn/problem/P1226"
record_id: "291597887"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nint a,b,p;\nint ksm(int a,int b,int p){\n    int ans=1;\n    while(b){\n        if(b&1) ans=a*ans%p;\n        a=a*a%p;\n        b/=2;\n    }\n    return ans;\n}\n\n\nsigned main(){\n    cin>>a>>b>>p;\n    cout<<a<<\"^\"<<b<<\" mod \"<<p<<\"=\";\n    cout<<ksm(a,b,p)<<endl;\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
2 10 9
```

输出

```text
2^10 mod 9=7
```
