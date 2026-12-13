---
title: "高斯消元法"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数学与博弈", "C++"]
summary: "高斯消元逐列选择绝对值最大的主元并消去其他行对应系数，无法得到唯一解时输出 No Solution。"
date: "2026-12-13"
problem: "P3389"
source: "https://www.luogu.com.cn/problem/P3389"
record_id: "267553255"
ac_code: "#include <bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N=110;\nconst double eps=1e-8;\ndouble a[N][N];\nint n;\n\nbool Gauss(){\n\tint r=1;\n\tfor(int i=1;i<=n;i++){\n\t\tint mxr=r;\n\t\tfor(int j=r+1;j<=n;j++)\n\t\t\tif(fabs(a[j][i])>fabs(a[mxr][i]))\n\t\t\t\tmxr=j;\n\t\tif(fabs(a[mxr][i])<eps) return 0;\n\t\tswap(a[r],a[mxr]);\n\t\tdouble div_val=a[r][i];\n\t\tfor(int k=i;k<=n+1;k++) a[r][k]/=div_val;\n\t\tfor(int j=1;j<=n;j++){\n\t\t\tif(j==r||fabs(a[j][i])<eps) continue;\n\t\t\tdouble factor=a[j][i];\n\t\t\tfor(int k=i;k<=n+1;k++)\n\t\t\t\ta[j][k]-=factor*a[r][k];\n\t\t}\n\t\tr++;\n\t}\n\treturn 1;\n}\n\nsigned main(){\n\tios::sync_with_stdio(false);\n\tcin.tie(0);\n\tcin>>n;\n\tfor(int i=1;i<=n;i++)\n\t\tfor(int j=1;j<=n+1;j++)\n\t\t\tcin>>a[i][j];\n\tif(!Gauss()){\n\t\tcout<<\"No Solution\"<<endl;\n\t\treturn 0;\n\t}\n\tfor(int i=1;i<=n;i++){\n\t\tprintf(\"%.2lf\\n\",a[i][n+1]);\n\t}\n\treturn 0;\n}\n"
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
0 1 2
1 1 5
```

输出

```text
3.00
2.00
```
