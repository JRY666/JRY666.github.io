---
title: "归并排序求逆序对"
topic: "算法模板"
layout: "post"
tags: ["基础算法", "C++"]
summary: "右边元素严格小于左边当前元素时，左半段剩余元素都会贡献逆序对。时间 O(n log n)。"
date: "2026-12-12"
problem: "P1908"
source: "https://www.luogu.com.cn/problem/P1908"
---

右边元素严格小于左边当前元素时，左半段剩余元素都会贡献逆序对。时间 O(n log n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=5e5+10;
int n,a[N],b[N],ans;

void msort(int l,int r){
    if(l>=r) return;
    int mid=(l+r)>>1;
    msort(l,mid),msort(mid+1,r);
    int i=l,j=mid+1,k=l;
    while(i<=mid&&j<=r){
        if(a[i]<=a[j]) b[k++]=a[i++];
        else{
            ans+=mid-i+1;
            b[k++]=a[j++];
        }
    }
    while(i<=mid) b[k++]=a[i++];
    while(j<=r) b[k++]=a[j++];
    for(int i=l;i<=r;i++) a[i]=b[i];
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n;
    for(int i=1;i<=n;i++) cin>>a[i];
    msort(1,n);
    cout<<ans<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
4
3 1 1 2
```

输出

```text
3
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
