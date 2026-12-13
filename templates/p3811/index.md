---
title: "模意义下的乘法逆元"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数学与博弈", "C++"]
summary: "利用模数除以当前下标的商和余数递推逆元。复用时注意数组长度必须大于 n。"
date: "2026-12-13"
problem: "P3811"
source: "https://www.luogu.com.cn/problem/P3811"
record_id: "270721376"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N=3e6;\nint ans,L;\nint n,p;\nint a[N];\n\nvoid exgcd(int a,int b,int& x,int& y){\n\tif(b==0){\n\t\tx=1,y=0;\n\t\treturn ;\n\t}\n\texgcd(b,a%b,y,x);\n\ty-=a/b*x;\n}\n\n\n\nsigned main(){\n\tcin>>n>>p;\n\ta[1]=1;\n\tfor(int i=2;i<=n;i++){\n\t\tint k=p/i,j=p%i;\n\t\ta[i]=-k*a[j];\n\t\ta[i]=(a[i]%p+p)%p;\n\t}\n\tfor(int i=1;i<=n;i++)printf(\"%lld\\n\",a[i]);\n\treturn 0;\n} "
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
4 7
```

输出

```text
1
4
5
2
```
