---
title: "字符串去重 · 哈希表"
topic: "算法模板"
layout: "post"
tags: ["字符串", "C++"]
summary: "哈希表保存完整字符串，哈希冲突时仍比较原串。平均时间与输入总长度同阶。"
date: "2026-12-12"
problem: "P3370"
source: "https://www.luogu.com.cn/problem/P3370"
---

哈希表保存完整字符串，哈希冲突时仍比较原串。平均时间与输入总长度同阶。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
int n;
unordered_set<string> s;

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n;
    while(n--){
        string t;
        cin>>t;
        s.insert(t);
    }
    cout<<s.size()<<'\n';
    return 0;
}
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

本页代码为新编模板，已在本地编译，未经洛谷评测。
