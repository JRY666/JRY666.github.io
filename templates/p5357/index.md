---
title: "AC 自动机 · 模式串出现次数"
topic: "算法模板"
layout: "post"
tags: ["字符串", "C++"]
summary: "小写字母串。文本扫描时只给当前节点计数，之后按 BFS 逆序沿失配指针累加。重复模式串共享终点。时间 O(26S+L)，S 为模式总长，L 为文本长度。"
date: "2026-12-12"
problem: "P5357"
source: "https://www.luogu.com.cn/problem/P5357"
---

小写字母串。文本扫描时只给当前节点计数，之后按 BFS 逆序沿失配指针累加。重复模式串共享终点。时间 O(26S+L)，S 为模式总长，L 为文本长度。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
const int N=2e5+10;
int32_t tr[N][26];
int n,tot,fail[N],id[N],cnt[N],q[N],l=1,r;
string s;

void build(){
    for(int i=0;i<26;i++){
        if(tr[0][i]) q[++r]=tr[0][i];
    }
    while(l<=r){
        int u=q[l++];
        for(int i=0;i<26;i++){
            int v=tr[u][i];
            if(v){
                fail[v]=tr[fail[u]][i];
                q[++r]=v;
            }
            else tr[u][i]=tr[fail[u]][i];
        }
    }
}

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>n;
    for(int i=1;i<=n;i++){
        cin>>s;
        int u=0;
        for(char c:s){
            int x=c-'a';
            if(!tr[u][x]) tr[u][x]=++tot;
            u=tr[u][x];
        }
        id[i]=u;
    }
    build();
    cin>>s;
    int u=0;
    for(char c:s){
        u=tr[u][c-'a'];
        cnt[u]++;
    }
    for(int i=r;i>=1;i--) cnt[fail[q[i]]]+=cnt[q[i]];
    for(int i=1;i<=n;i++) cout<<cnt[id[i]]<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
4
a
aa
a
ba
baaa
```

输出

```text
3
2
3
1
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
