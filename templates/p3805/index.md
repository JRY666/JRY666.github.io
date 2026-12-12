---
title: "Manacher 最长回文子串"
topic: "算法模板"
layout: "post"
tags: ["字符串", "C++"]
summary: "在字符间插入分隔符，统一处理奇偶长度。利用最右回文区间的对称点初始化半径。时间和空间均为 O(n)。"
date: "2026-12-12"
problem: "P3805"
source: "https://www.luogu.com.cn/problem/P3805"
---

在字符间插入分隔符，统一处理奇偶长度。利用最右回文区间的对称点初始化半径。时间和空间均为 O(n)。

## C++17 参考实现

```cpp
#include<bits/stdc++.h>
using namespace std;
#define int long long
string s,t;
int ans;

signed main(){
    ios::sync_with_stdio(0);
    cin.tie(0),cout.tie(0);
    cin>>s;
    t.reserve(s.size()*2+3);
    t="$#";
    for(char c:s) t+=c,t+='#';
    t+='!';
    vector<int32_t> p(t.size());
    for(int i=1,l=0,r=0;i+1<(int)t.size();i++){
        if(i<r) p[i]=min(r-i,(int)p[2*l-i]);
        while(t[i-p[i]-1]==t[i+p[i]+1]) p[i]++;
        if(i+p[i]>r) l=i,r=i+p[i];
        ans=max(ans,(int)p[i]);
    }
    cout<<ans<<'\n';
    return 0;
}
```

## 本地测试

输入

```text
abacabba
```

输出

```text
5
```

本页代码为新编模板，已在本地编译，未经洛谷评测。
