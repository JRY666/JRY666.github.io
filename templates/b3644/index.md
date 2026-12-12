---
title: "拓扑排序"
topic: "算法模板"
layout: "post"
tags: ["图论", "C++"]
summary: "每行以 0 结束，读入当前点的所有后继。入度归零时入队，适用于有向无环图。时间 O(n+m)。"
date: "2026-12-12"
problem: "B3644"
source: "https://www.luogu.com.cn/problem/B3644"
---

每行以 0 结束，读入当前点的所有后继。入度归零时入队，适用于有向无环图。时间 O(n+m)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=110;
int n,d[N];
vector<int> g[N];
queue<int> q;

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n;
    for(int i=1;i<=n;i++){
        int x;
        while(cin>>x&&x){
            g[i].push_back(x);
            d[x]++;
        }
    }
    for(int i=1;i<=n;i++){
        if(!d[i]) q.push(i);
    }
    while(q.size()){
        int u=q.front();
        q.pop();
        cout<<u<<" ";
        for(int v:g[u]){
            if(!--d[v]) q.push(v);
        }
    }
    return 0;
}
```

## 本地测试

输入

```text
3
2 0
3 0
0
```

输出

```text
1 2 3
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
