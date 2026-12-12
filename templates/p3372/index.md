---
title: "线段树 · 区间加与区间和"
topic: "算法模板"
layout: "post"
tags: ["数据结构", "C++"]
summary: "懒标记记录整段尚未下传的增量。区间和增加量等于区间长度乘 k。建树 O(n)，单次操作 O(log n)。"
date: "2026-12-12"
problem: "P3372"
source: "https://www.luogu.com.cn/problem/P3372"
---

懒标记记录整段尚未下传的增量。区间和增加量等于区间长度乘 k。建树 O(n)，单次操作 O(log n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=1e5+10;
int n,m,s[N<<2],tag[N<<2];

void pushup(int p){
    s[p]=s[p<<1]+s[p<<1|1];
}

void build(int p,int l,int r){
    if(l==r){
        cin>>s[p];
        return;
    }
    int mid=(l+r)>>1;
    build(p<<1,l,mid);
    build(p<<1|1,mid+1,r);
    pushup(p);
}

void calc(int p,int len,int k){
    s[p]+=len*k;
    tag[p]+=k;
}

void pushdown(int p,int l,int r){
    if(!tag[p]) return;
    int mid=(l+r)>>1;
    calc(p<<1,mid-l+1,tag[p]);
    calc(p<<1|1,r-mid,tag[p]);
    tag[p]=0;
}

void add(int p,int l,int r,int x,int y,int k){
    if(x<=l&&r<=y){
        calc(p,r-l+1,k);
        return;
    }
    pushdown(p,l,r);
    int mid=(l+r)>>1;
    if(x<=mid) add(p<<1,l,mid,x,y,k);
    if(y>mid) add(p<<1|1,mid+1,r,x,y,k);
    pushup(p);
}

int query(int p,int l,int r,int x,int y){
    if(x<=l&&r<=y) return s[p];
    pushdown(p,l,r);
    int mid=(l+r)>>1,ans=0;
    if(x<=mid) ans+=query(p<<1,l,mid,x,y);
    if(y>mid) ans+=query(p<<1|1,mid+1,r,x,y);
    return ans;
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m;
    build(1,1,n);
    while(m--){
        int op,x,y,k;
        cin>>op>>x>>y;
        if(op==1){
            cin>>k;
            add(1,1,n,x,y,k);
        }
        else cout<<query(1,1,n,x,y)<<'\n';
    }
    return 0;
}
```

## 本地测试

输入

```text
4 4
1 2 3 4
1 1 4 2
2 2 3
1 3 4 -5
2 1 4
```

输出

```text
9
8
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
