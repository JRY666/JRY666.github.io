---
title: "C++ 通用起手式"
topic: "算法模板"
layout: "post"
tags: ["基础算法", "C++"]
summary: "单组数据直接写在 solve 里。多组数据时读入 t，再循环调用 solve，记得清空全局状态。"
date: "2026-12-12"
---

单组数据直接写在 solve 里。多组数据时读入 t，再循环调用 solve，记得清空全局状态。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
void solve(){

}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    solve();
    return 0;
}
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
