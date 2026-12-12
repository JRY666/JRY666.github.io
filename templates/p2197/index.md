---
title: "Nim 游戏"
topic: "算法模板"
layout: "post"
tags: ["博弈论", "C++"]
summary: "每堆石子数异或起来，结果为 0 时先手必败。每组 O(n)。"
date: "2026-12-12"
problem: "P2197"
source: "https://www.luogu.com.cn/problem/P2197"
---

每堆石子数异或起来，结果为 0 时先手必败。每组 O(n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
int T;

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>T;
    while(T--){
        int n,ans=0;
        cin>>n;
        for(int i=1;i<=n;i++){
            int x;
            cin>>x;
            ans^=x;
        }
        if(ans) cout<<"Yes\n";
        else cout<<"No\n";
    }
    return 0;
}
```

## 本地测试

输入

```text
2
3 1 2 3
2 2 3
```

输出

```text
No
Yes
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
