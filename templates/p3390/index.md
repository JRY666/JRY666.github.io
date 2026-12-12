---
title: "矩阵快速幂"
topic: "算法模板"
layout: "post"
tags: ["数学", "C++"]
summary: "将快速幂中的乘法换成矩阵乘法，初值设为单位矩阵。时间 O(n³ log k)。"
date: "2026-12-12"
problem: "P3390"
source: "https://www.luogu.com.cn/problem/P3390"
---

将快速幂中的乘法换成矩阵乘法，初值设为单位矩阵。时间 O(n³ log k)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=110,mod=1e9+7;
int n,k;
struct node{
    int a[N][N];
    node operator*(const node &b)const{
        node c={};
        for(int i=1;i<=n;i++){
            for(int k=1;k<=n;k++){
                for(int j=1;j<=n;j++){
                    c.a[i][j]=(c.a[i][j]+a[i][k]*b.a[k][j])%mod;
                }
            }
        }
        return c;
    }
}a,ans;

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>k;
    for(int i=1;i<=n;i++){
        ans.a[i][i]=1;
        for(int j=1;j<=n;j++) cin>>a.a[i][j];
    }
    while(k){
        if(k&1) ans=ans*a;
        a=a*a;
        k>>=1;
    }
    for(int i=1;i<=n;i++){
        for(int j=1;j<=n;j++) cout<<ans.a[i][j]<<" ";
        cout<<'\n';
    }
    return 0;
}
```

## 本地测试

输入

```text
2 5
1 1
1 0
```

输出

```text
8 5
5 3
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
