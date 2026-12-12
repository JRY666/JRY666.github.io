---
title: "高斯消元"
topic: "算法模板"
layout: "post"
tags: ["数学", "C++"]
summary: "逐列选绝对值最大的主元，将其他行这一列消成 0。没有唯一解时输出 No Solution。时间 O(n³)。"
date: "2026-12-12"
problem: "P3389"
source: "https://www.luogu.com.cn/problem/P3389"
---

逐列选绝对值最大的主元，将其他行这一列消成 0。没有唯一解时输出 No Solution。时间 O(n³)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=110;
const double eps=1e-9;
int n;
double a[N][N];

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n;
    for(int i=1;i<=n;i++){
        for(int j=1;j<=n+1;j++) cin>>a[i][j];
    }
    for(int i=1;i<=n;i++){
        int t=i;
        for(int j=i+1;j<=n;j++){
            if(fabs(a[j][i])>fabs(a[t][i])) t=j;
        }
        if(fabs(a[t][i])<eps){
            cout<<"No Solution\n";
            return 0;
        }
        swap(a[t],a[i]);
        for(int j=n+1;j>=i;j--) a[i][j]/=a[i][i];
        for(int j=1;j<=n;j++){
            if(j==i) continue;
            for(int k=n+1;k>=i;k--) a[j][k]-=a[j][i]*a[i][k];
        }
    }
    cout<<fixed<<setprecision(2);
    for(int i=1;i<=n;i++) cout<<(fabs(a[i][n+1])<0.005?0:a[i][n+1])<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
2
0 1 2
1 1 5
```

输出

```text
3.00
2.00
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
