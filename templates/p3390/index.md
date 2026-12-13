---
title: "矩阵快速幂"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数学与博弈", "C++"]
summary: "矩阵快速幂从单位矩阵出发，用矩阵乘法完成按位累乘。"
date: "2026-12-13"
problem: "P3390"
source: "https://www.luogu.com.cn/problem/P3390"
record_id: "276471434"
ac_code: "#include <bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N = 110,mod=1e9+7;\nint n,m,k;\n\nstruct Node{\n\tint a[N][N];\n\tint n;\n    void build(int x){\n    \tn = x;\n    \tfor(int i=1;i<=n;i++) a[i][i] = 1;\n    }\n\tint& operator()(int x, int y){\n\t\treturn a[x][y];\n\t}\n};\n\nNode operator*(Node a, Node b){\n\tNode c;\n\tmemset(c.a,0,sizeof(c.a));\n\tint n=a.n;\n\tc.n=n;\n\tfor(int i=1;i<=n;i++)\n\t\tfor(int j=1;j<=n;j++)\n\t\t\tfor(int l=1;l<=n;l++)\n\t\t\t\tc(i,j)=(c(i,j)+a(i,l)*b(l,j))%mod;\n\treturn c;\n}\n\nNode ksm(Node a, int b)\n{\n\tNode c;\n\tc.build(n);\n\twhile(b){\n\t\tif(b%2) c=c*a;\n\t\tb/=2;\n\t\ta=a*a;\n\t}\n\treturn c;\n}\nsigned main() \n{\n\tcin>>n>>m;\n\tNode a;\n\ta.build(n);\n\tfor(int i=1;i<=n;i++){\n\t\tfor(int j=1;j<=n;j++){\n\t\t\tcin>>a(i,j);\n\t\t}\n\t}\n\ta=ksm(a,m);\t\t\n\tfor(int i=1;i<=n;i++){\n\t\tfor(int j=1;j<=n;j++)\n\t\t\tcout<<a(i,j)<<\" \";\n\t\tcout<<endl;\n\t}\n\t\n\t\n    return 0;\n}\n"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
2 5
1 1
1 0
```

输出

```text
8 5
5 3
```
