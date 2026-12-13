---
title: "模意义下的乘法逆元 2"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数学与博弈", "C++"]
summary: "前缀积与逆向递推配合，只对总乘积求一次逆元，再计算带权逆元和。"
date: "2026-12-13"
problem: "P5431"
source: "https://www.luogu.com.cn/problem/P5431"
record_id: "271109104"
ac_code: "#include <iostream>\nusing namespace std;\n#define int long long\nconst int N = 5e6+10;\nint n,p;\nint d[N],f[N],a[N];\n/*\nf[i] = 前i个数乘积, d[i] 代表a[i]逆元\nd[i] = f[i-1] * (inv(f[i]))\nd[i-1] = f[i-2] * (inv(f[i-1))\nd(f[i-1]) = inv(f[i]) * a[i]\n*/\nint read() {\n\tint k = 0, f = 1;\n\tchar c = getchar_unlocked();\n\twhile(c < '0' || c > '9') {\n\t\tif(c == '-') f *= -1;\n\t\tc = getchar_unlocked();\n\t}\n\twhile('0' <= c && c <= '9') k = k * 10 + (c - '0'), c = getchar_unlocked();\n\treturn f * k;\n}\nvoid write(int x) {\n\tif(x < 0) putchar('-'), x = -x;\n\tif(x < 10) putchar(x + '0');\n\telse write(x / 10), putchar(x % 10 + '0');\n}\n\nint ksm(int a, int b, int p)\n{\n\tint res = 1;\n\twhile(b)\n\t{\n\t\tif(b&1) res = res * a % p;\n\t\tb/=2;\n\t\ta=a*a%p;\n\t}\n\treturn res;\n}\nsigned main()\n{\t\t\t   \n\tint n,p,k;\n\tn=read();\n\tp=read();\n\tk=read();\n\tf[0] = 1;\n\tfor(int i=1;i<=n;i++) a[i]=read(),f[i] = f[i-1]*a[i]%p;\n\tint x = ksm(f[n], p-2, p);\n\tfor(int i=n;i>=1;i--)\n\t{\n\t\td[i] = f[i-1] * x % p;\n\t\tx = x*a[i]%p;\n\t}\n\tint ans = 0, pd = k;\n\tfor(int i=1;i<=n;i++)\n\t{\n\t\tans = ans+d[i]*pd;\n\t\tans %= p;\n\t\tpd = pd * k % p;\n\t}\n\tprintf(\"%lld\",ans);\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
3 7 2
1 2 4
```

输出

```text
6
```
