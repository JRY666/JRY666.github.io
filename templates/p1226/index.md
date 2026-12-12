---
title: "快速幂"
topic: "算法模板"
layout: "post"
tags: ["数论", "C++"]
summary: "每次把指数右移一位，按二进制位累乘。时间 O(log b)，模数为 1 时答案为 0。"
date: "2026-12-12"
problem: "P1226"
source: "https://www.luogu.com.cn/problem/P1226"
---

每次把指数右移一位，按二进制位累乘。时间 O(log b)，模数为 1 时答案为 0。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
int a,b,p;

int ksm(int x,int y){
    int ans=1%p;
    while(y){
        if(y&1) ans=ans*x%p;
        x=x*x%p;
        y>>=1;
    }
    return ans;
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>a>>b>>p;
    cout<<a<<"^"<<b<<" mod "<<p<<"="<<ksm(a,b)<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
2 10 9
```

输出

```text
2^10 mod 9=7
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
