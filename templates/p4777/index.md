---
title: "扩展中国剩余定理（EXCRT）"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数学与博弈", "C++"]
summary: "扩展中国剩余定理逐对合并同余方程。用扩展欧几里得求系数，合并过程使用 __int128。"
date: "2026-12-13"
problem: "P4777"
source: "https://www.luogu.com.cn/problem/P4777"
record_id: "272083479"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\n#define int128 __int128\nconst int N=1e5+10;\nint n,m=1,ans=0;\nint a[N],b[N];\n\n\nvoid exgcd(int128 a,int128 b,int128 &x,int128 &y){\n\tif(b==0){\n\t\tx=1,y=0;\n\t\treturn;\n\t}\n\texgcd(b,a%b,y,x);\n\ty-=a/b*x;\n}\n\n// a1*x1+b1=a2*x2+b2=last\n// a1*x1-a2*x2=b2-b1\n\n\nsigned main(){\n\tcin>>n;\n\tfor(int i=1;i<=n;i++)cin>>a[i]>>b[i];\n\tint128 a1=a[1], b1=b[1];\n\tfor(int i=2;i<=n;i++){\n\t\tint128 a2=a[i],d=__gcd(a1,a2);\n\t\tint128 c=(b[i]-b1)/d;\n\t\tint128 x1,x2;\n\t\texgcd(a1,a2,x1,x2);\n\t\tx1*=c;\n\t\tb1=a1*x1+b1;\n\t\ta1=a1*(a2/d);\n\t\tb1=(b1%a1+a1)%a1;\n\t}\n\tcout<<(int)b1<<endl;\n\treturn 0;\n}"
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
4 1
6 3
```

输出

```text
9
```
