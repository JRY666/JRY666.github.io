---
title: "可持久化数组"
topic: "算法模板"
layout: "post"
tags: ["数据结构", "C++"]
summary: "每次修改仅复制根到叶子的一条路径，查询操作直接复用原版本的根。节点编号和值用 32 位整数。单次操作 O(log n)。"
date: "2026-12-12"
problem: "P3919"
source: "https://www.luogu.com.cn/problem/P3919"
---

每次修改仅复制根到叶子的一条路径，查询操作直接复用原版本的根。节点编号和值用 32 位整数。单次操作 O(log n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=1e6+10;
int n,m,tot,rt[N];
struct node{
    int32_t l,r,v;
}t[N*23];

int build(int l,int r){
    int p=++tot;
    if(l==r){
        cin>>t[p].v;
        return p;
    }
    int mid=(l+r)>>1;
    t[p].l=build(l,mid);
    t[p].r=build(mid+1,r);
    return p;
}

int update(int x,int l,int r,int k,int v){
    int p=++tot;
    t[p]=t[x];
    if(l==r){
        t[p].v=v;
        return p;
    }
    int mid=(l+r)>>1;
    if(k<=mid) t[p].l=update(t[x].l,l,mid,k,v);
    else t[p].r=update(t[x].r,mid+1,r,k,v);
    return p;
}

int query(int p,int l,int r,int k){
    if(l==r) return t[p].v;
    int mid=(l+r)>>1;
    if(k<=mid) return query(t[p].l,l,mid,k);
    return query(t[p].r,mid+1,r,k);
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m;
    rt[0]=build(1,n);
    for(int i=1;i<=m;i++){
        int x,op,k,v;
        cin>>x>>op>>k;
        if(op==1){
            cin>>v;
            rt[i]=update(rt[x],1,n,k,v);
        }
        else{
            rt[i]=rt[x];
            cout<<query(rt[i],1,n,k)<<'\n';
        }
    }
    return 0;
}
```

## 本地测试

输入

```text
2 4
1 2
0 1 1 9
0 2 1
1 2 1
2 2 1
```

输出

```text
1
9
1
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
