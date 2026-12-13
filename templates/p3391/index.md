---
title: "文艺平衡树"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "数据结构", "C++"]
summary: "隐式 Treap 按子树大小拆出目标区间，交换左右子树并传递翻转标记。"
date: "2026-12-13"
problem: "P3391"
source: "https://www.luogu.com.cn/problem/P3391"
record_id: "285906994"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\nconst int N=1e5+5;\nstruct Treap{\n    int ls,rs,v,rnk,siz;\n    bool rev;\n}t[N];\nint n,m,cnt,root;\nint read(){\n    int x=0,f=1;char ch=getchar();\n    while(ch<'0' || ch>'9'){if(ch=='-')f=-1;ch=getchar();}\n    while(ch>='0' && ch<='9'){x=x*10+ch-48;ch=getchar();}\n    return x*f;\n}\nint newnode(int v){\n    t[++cnt].v=v;\n    t[cnt].siz=1;\n    t[cnt].rev=0;\n    t[cnt].ls=t[cnt].rs=0;\n    t[cnt].rnk=rand();\n    return cnt;\n}\nvoid pushup(int u){\n    if(!u) return;\n    t[u].siz=t[t[u].ls].siz+t[t[u].rs].siz+1;\n}\nvoid reverse(int u){\n    if(!u) return;\n    swap(t[u].ls,t[u].rs);\n    t[u].rev^=1;\n}\nvoid pushdown(int u){\n    if(!u) return;\n    if(t[u].rev){\n        reverse(t[u].ls);\n        reverse(t[u].rs);\n        t[u].rev=0;\n    }\n}\nint stk[N],top=0;\nint build(int n,vector<int> &a){\n    int x,last=0;\n    for(int i=1;i<=n;i++){\n        x=newnode(a[i]);last=0;\n        while(top && t[stk[top]].rnk>t[x].rnk){\n            pushup(stk[top]);last=stk[top];\n            stk[top--]=0;\n        }\n        if(top) t[stk[top]].rs=x;\n        t[x].ls=last;stk[++top]=x;\n    }\n    while(top) pushup(stk[top--]);\n    return stk[1];\n    \n}\nvoid split(int u,int k,int &x,int &y){\n    if(!u){x=y=0;return;}\n    pushdown(u);\n    if(t[t[u].ls].siz<k){\n        x=u;\n        split(t[u].rs,k-t[t[u].ls].siz-1,t[u].rs,y);\n    }\n    else{\n        y=u;\n        split(t[u].ls,k,x,t[u].ls);\n    }\n    pushup(u);\n}\nint merge(int x,int y){\n    if(!x || !y) return x+y;\n    if(t[x].rnk<t[y].rnk){\n        pushdown(x);\n        t[x].rs=merge(t[x].rs,y);\n        pushup(x);\n        return x;\n    }\n    else{\n        pushdown(y);\n        t[y].ls=merge(x,t[y].ls);\n        pushup(y);\n        return y;\n    }\n}\nvoid dfs(int u){\n    if (!u) return;\n    pushdown(u);\n    dfs(t[u].ls);\n    printf(\"%d \",t[u].v);\n    dfs(t[u].rs);\n}\nint main(){\n    srand(2013093);\n    n=read();m=read();\n    vector<int>a(n+3);\n    for(int i=1;i<=n;i++) a[i]=i;\n    root=build(n,a);\n    while(m--){\n        int l=read(),r=read();\n        int x,y,z;\n        split(root,l-1,x,y);\n        split(y,r-l+1,z,y);\n        reverse(z);\n        root=merge(merge(x,z),y);\n    }\n    dfs(root);\n    return 0;\n}\n"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
5 2
1 3
2 5
```

输出

```text
3 5 4 1 2
```
