---
title: "拉格朗日插值"
topic: "算法模板"
layout: "post"
tags: ["数学", "C++"]
summary: "横坐标模 mod 两两不同。枚举基函数，分母用费马小定理求逆元。时间 O(n²+n log mod)。"
date: "2026-12-12"
problem: "P4781"
source: "https://www.luogu.com.cn/problem/P4781"
---

横坐标模 mod 两两不同。枚举基函数，分母用费马小定理求逆元。时间 O(n²+n log mod)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=2010,mod=998244353;
int n,k,x[N],y[N],ans;

int ksm(int a,int b){
    int ans=1;
    while(b){
        if(b&1) ans=ans*a%mod;
        a=a*a%mod;
        b>>=1;
    }
    return ans;
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>k;
    for(int i=1;i<=n;i++) cin>>x[i]>>y[i];
    for(int i=1;i<=n;i++){
        int a=y[i],b=1;
        for(int j=1;j<=n;j++){
            if(i==j) continue;
            a=a*(k-x[j]+mod)%mod;
            b=b*(x[i]-x[j]+mod)%mod;
        }
        ans=(ans+a*ksm(b,mod-2))%mod;
    }
    cout<<ans<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
3 4
1 1
2 4
3 9
```

输出

```text
16
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
