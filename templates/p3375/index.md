---
title: "KMP 字符串匹配"
topic: "算法模板"
layout: "post"
tags: ["字符串", "C++"]
summary: "先求模式串的前缀函数，失配时沿前缀回退。匹配后继续回退以保留重叠出现。时间 O(n+m)。"
date: "2026-12-12"
problem: "P3375"
source: "https://www.luogu.com.cn/problem/P3375"
---

先求模式串的前缀函数，失配时沿前缀回退。匹配后继续回退以保留重叠出现。时间 O(n+m)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
string a,b;
int n,m,ne[1000010];

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>a>>b;
    n=a.size(),m=b.size();
    a=" "+a,b=" "+b;
    for(int i=2,j=0;i<=m;i++){
        while(j&&b[i]!=b[j+1]) j=ne[j];
        if(b[i]==b[j+1]) j++;
        ne[i]=j;
    }
    for(int i=1,j=0;i<=n;i++){
        while(j&&a[i]!=b[j+1]) j=ne[j];
        if(a[i]==b[j+1]) j++;
        if(j==m){
            cout<<i-m+1<<'\n';
            j=ne[j];
        }
    }
    for(int i=1;i<=m;i++) cout<<ne[i]<<" ";
    return 0;
}
```

## 本地测试

输入

```text
aaaaa
aaa
```

输出

```text
1
2
3
0 1 2
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
