---
title: "树状数组 · 区间修改"
topic: "算法模板"
layout: "post"
tags: ["数据结构", "C++"]
summary: "维护差分数组。区间加只改两个端点，前缀和还原单点值。每次操作 O(log n)。"
date: "2026-12-12"
problem: "P3368"
source: "https://www.luogu.com.cn/problem/P3368"
---

维护差分数组。区间加只改两个端点，前缀和还原单点值。每次操作 O(log n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=5e5+10;
int n,m,c[N];

void add(int x,int k){
    for(int i=x;i<=n;i+=i&-i) c[i]+=k;
}

int sum(int x){
    int ans=0;
    for(int i=x;i;i-=i&-i) ans+=c[i];
    return ans;
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n>>m;
    int last=0;
    for(int i=1;i<=n;i++){
        int x;
        cin>>x;
        add(i,x-last);
        last=x;
    }
    while(m--){
        int op,x,y,k;
        cin>>op>>x;
        if(op==1){
            cin>>y>>k;
            add(x,k),add(y+1,-k);
        }
        else cout<<sum(x)<<'\n';
    }
    return 0;
}
```

## 本地测试

输入

```text
3 4
1 2 3
2 1
1 2 3 -5
2 2
2 3
```

输出

```text
1
-3
-2
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
