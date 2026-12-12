---
title: "线段树 · 区间乘加"
topic: "算法模板"
layout: "post"
tags: ["数据结构", "C++"]
summary: "懒标记表示先乘再加。新乘数要同时乘到旧乘法标记和旧加法标记上。建树 O(n)，单次操作 O(log n)。"
date: "2026-12-12"
problem: "P3373"
source: "https://www.luogu.com.cn/problem/P3373"
---

懒标记表示先乘再加。新乘数要同时乘到旧乘法标记和旧加法标记上。建树 O(n)，单次操作 O(log n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=1e5+10;
int n,q,mod;
struct node{
    int sum,mul,add;
}t[N<<2];

void pushup(int p){
    t[p].sum=(t[p<<1].sum+t[p<<1|1].sum)%mod;
}

void build(int p,int l,int r){
    t[p].mul=1;
    if(l==r){
        cin>>t[p].sum;
        t[p].sum%=mod;
        return;
    }
    int mid=(l+r)>>1;
    build(p<<1,l,mid);
    build(p<<1|1,mid+1,r);
    pushup(p);
}

void calc(int p,int len,int a,int b){
    t[p].sum=(t[p].sum*a+len*b)%mod;
    t[p].mul=t[p].mul*a%mod;
    t[p].add=(t[p].add*a+b)%mod;
}

void pushdown(int p,int l,int r){
    int mid=(l+r)>>1;
    calc(p<<1,mid-l+1,t[p].mul,t[p].add);
    calc(p<<1|1,r-mid,t[p].mul,t[p].add);
    t[p].mul=1,t[p].add=0;
}

void update(int p,int l,int r,int x,int y,int a,int b){
    if(x<=l&&r<=y){
        calc(p,r-l+1,a,b);
        return;
    }
    pushdown(p,l,r);
    int mid=(l+r)>>1;
    if(x<=mid) update(p<<1,l,mid,x,y,a,b);
    if(y>mid) update(p<<1|1,mid+1,r,x,y,a,b);
    pushup(p);
}

int query(int p,int l,int r,int x,int y){
    if(x<=l&&r<=y) return t[p].sum;
    pushdown(p,l,r);
    int mid=(l+r)>>1,ans=0;
    if(x<=mid) ans+=query(p<<1,l,mid,x,y);
    if(y>mid) ans+=query(p<<1|1,mid+1,r,x,y);
    return ans%mod;
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>q>>mod;
    build(1,1,n);
    while(q--){
        int op,x,y,k;
        cin>>op>>x>>y;
        if(op==3) cout<<query(1,1,n,x,y)<<'\n';
        else{
            cin>>k;
            if(op==1) update(1,1,n,x,y,k%mod,0);
            else update(1,1,n,x,y,1,k%mod);
        }
    }
    return 0;
}
```

## 本地测试

输入

```text
3 4 100
1 2 3
2 1 3 2
1 1 3 3
3 1 2
3 2 3
```

输出

```text
21
27
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
