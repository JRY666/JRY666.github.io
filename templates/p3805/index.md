---
title: "Manacher"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "字符串", "C++"]
summary: "Manacher 插入分隔符统一奇偶回文，利用最右回文区间内的对称位置初始化半径。"
date: "2026-12-13"
problem: "P3805"
source: "https://www.luogu.com.cn/problem/P3805"
record_id: "307105406"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\nint p[22000010],ans=0;\nint main(){\n    string a;\n    cin>>a;\n    string s=\" *\";\n    for(auto i:a){\n        s+=i;\n        s+=\"*\";\n    }\n    int sz=s.size()-1;\n    for(int i=1;i<=sz;i++) p[i]=1;\n    int r=0,mid=0;\n    for(int i=2;i<=sz;i++){\n        if(i<=r) p[i]=min(p[mid*2-i],r-i+1);\n        while(s[i-p[i]]==s[i+p[i]]){\n            ++p[i];\n        }\n        if(i+p[i]-1>r) r=i+p[i]-1,mid=i;\n        ans=max(ans,p[i]);\n    }\n    cout<<ans-1;\n    return 0;\n}"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
abacabba
```

输出

```text
5
```
