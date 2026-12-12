---
title: "莫队 · 颜色计数平方和"
topic: "算法模板"
layout: "post"
tags: ["数据结构", "C++"]
summary: "按左端点分块，块内交替按右端点升降序排列。维护每种颜色出现次数的平方和。时间 O((n+m)√n+m log m)。"
date: "2026-12-12"
problem: "P2709"
source: "https://www.luogu.com.cn/problem/P2709"
---

按左端点分块，块内交替按右端点升降序排列。维护每种颜色出现次数的平方和。时间 O((n+m)√n+m log m)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=5e4+10;
int n,m,k,a[N],cnt[N],ans[N],sum,len;
struct node{
    int l,r,id;
}q[N];

bool cmp(node x,node y){
    int a=x.l/len,b=y.l/len;
    if(a!=b) return a<b;
    if(a&1) return x.r>y.r;
    return x.r<y.r;
}

void add(int x){
    sum+=2*cnt[x]+1;
    cnt[x]++;
}

void del(int x){
    sum-=2*cnt[x]-1;
    cnt[x]--;
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m>>k;
    len=sqrt(n);
    for(int i=1;i<=n;i++) cin>>a[i];
    for(int i=1;i<=m;i++){
        cin>>q[i].l>>q[i].r;
        q[i].id=i;
    }
    sort(q+1,q+m+1,cmp);
    int l=1,r=0;
    for(int i=1;i<=m;i++){
        while(l>q[i].l) add(a[--l]);
        while(r<q[i].r) add(a[++r]);
        while(l<q[i].l) del(a[l++]);
        while(r>q[i].r) del(a[r--]);
        ans[q[i].id]=sum;
    }
    for(int i=1;i<=m;i++) cout<<ans[i]<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
5 3 3
1 2 1 3 2
1 5
2 3
3 3
```

输出

```text
9
2
1
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
