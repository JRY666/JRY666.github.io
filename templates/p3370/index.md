---
title: "字符串哈希"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "字符串", "C++"]
summary: "对每个字符串计算两个模数下的哈希值，使用 set 对哈希值对去重。双哈希仍有碰撞可能。"
date: "2026-12-13"
problem: "P3370"
source: "https://www.luogu.com.cn/problem/P3370"
record_id: "307123527"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\n#define int long long\nconst int N=1e4+10;\nconst int B=131,P1=1e9+7,P2=1e9+9;\nint n;\nset<pair<int,int>> st;\n\npair<int,int> get(string s){\n    int h1=0,h2=0;\n    for(auto c:s){\n        h1=(h1*B+c)%P1;\n        h2=(h2*B+c)%P2;\n    }\n    return {h1,h2};\n}\n\nsigned main(){\n    ios::sync_with_stdio(0);\n    cin.tie(0),cout.tie(0);\n    cin>>n;\n    for(int i=1;i<=n;i++){\n        string s;\n        cin>>s;\n        st.insert(get(s));\n    }\n    cout<<st.size();\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
4
a
aa
a
A
```

输出

```text
3
```
