---
title: "排序"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "基础算法", "C++"]
summary: "手写快速排序以区间中间元素为基准值，双指针分区后递归处理左右两段。"
date: "2026-12-13"
problem: "P1177"
source: "https://www.luogu.com.cn/problem/P1177"
record_id: "297927100"
ac_code: "#include <bits/stdc++.h>\nusing namespace std;\nconst int N=1e5+10;\nint a[N],n;\nvoid abab(int l,int r){\n    int i=l,j=r,p=a[(l+r)/2];\n    while(i<=j){\n        while(a[i]<p) i++;\n        while(a[j]>p) j--;\n        if(i<=j){\n            swap(a[i],a[j]);\n            i++;\n            j--;\n        }\n    }\n    if(l<j) abab(l,j);\n    if(i<r) abab(i,r); // 这里已由 r<i 修改为 i<r\n}\nint main() {\n    cin>>n;\n    for(int i=0;i<n;i++){\n        cin>>a[i];\n    }\n    abab(0,n-1);\n    for(int i=0;i<n;i++){\n        cout<<a[i]<<\" \";\n    }\n    return 0;\n}\n"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
5
3 2 4 2 1
```

输出

```text
1 2 2 3 4
```
