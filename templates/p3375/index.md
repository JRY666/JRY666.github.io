---
title: "KMP"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "字符串", "C++"]
summary: "KMP 先构造模式串的前缀表，匹配成功后沿前缀表回退以保留重叠匹配。"
date: "2026-12-13"
problem: "P3375"
source: "https://www.luogu.com.cn/problem/P3375"
record_id: "277246967"
ac_code: "#include <bits/stdc++.h>\nusing namespace std;\nconst int N=1e6+10;\nint kmp[N];\nstring s1,s2;\n\n\nsigned main() \n{\n    cin>>s1>>s2;\n    int n1=s1.size(), n2=s2.size();\n    s1=\" \"+s1,s2=\" \"+s2;\n    kmp[1]=0;\n    for(int i=2,j=0;i<=n2;i++){\n        while(j>0&&s2[i]!=s2[j+1]){\n            j=kmp[j];\n        }\n        if(s2[i]==s2[j+1]){\n            j++;\n        }\n        kmp[i]=j;\n    }\n    for(int i=1,j=0;i<=n1;i++){\n        while(j>0&&s1[i]!=s2[j+1]) j=kmp[j];\n        if(s1[i]==s2[j+1])j++;\n        if(j==n2){\n            cout<<i-n2+1<<endl;\n            j=kmp[j];\n        }\n        \n    }\n    for(int i=1;i<=n2;i++) cout<<kmp[i]<<\" \";\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
aaaaa
aaa
```

输出

```text
1
2
3
0 1 2
```
