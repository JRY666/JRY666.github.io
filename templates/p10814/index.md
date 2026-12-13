---
title: "离线二维数点"
topic: "算法模板"
layout: "post"
tags: ["洛谷 AC", "离线算法与扫描线", "C++"]
summary: "按值离线排序，等值时先插入再查询。位集与树状数组配合统计区间内不超过阈值的元素个数。"
date: "2026-12-13"
problem: "P10814"
source: "https://www.luogu.com.cn/problem/P10814"
record_id: "313929741"
ac_code: "#include<bits/stdc++.h>\nusing namespace std;\nusing ull=unsigned long long;\n\nconst int B=1<<16;\nchar ib[B],ob[B];\nint pl,pr,ot;\n\ninline int gc(){\n\tif(pl==pr){\n\t\tpr=fread(ib,1,B,stdin);\n\t\tpl=0;\n\t\tif(!pr) return EOF;\n\t}\n\treturn ib[pl++];\n}\n\ninline long long rd(){\n\tint c=gc();\n\twhile(c!=EOF&&c<=' ') c=gc();\n\tbool neg=c=='-';\n\tif(neg||c=='+') c=gc();\n\tull x=0;\n\twhile(c>='0'&&c<='9'){\n\t\tx=x*10+(c-'0');\n\t\tc=gc();\n\t}\n\tif(!neg||!x) return (long long)x;\n\treturn -(long long)(x-1)-1;\n}\n\ninline void wt(int x){\n\tif(ot+12>B){\n\t\tfwrite(ob,1,ot,stdout);\n\t\tot=0;\n\t}\n\tint l=ot;\n\tdo{\n\t\tob[ot++]=char('0'+x%10);\n\t\tx/=10;\n\t}while(x);\n\treverse(ob+l,ob+ot);\n\tob[ot++]='\\n';\n}\n\nstruct Query{\n\tint l,r;\n};\n\nint n,m;\nvector<ull> key,mask;\nvector<int> tr;\n\ninline void add(int p){\n\tint w=p>>6;\n\tmask[w]|=1ULL<<(p&63);\n\tfor(int i=w+1;i<(int)tr.size();i+=i&-i) tr[i]++;\n}\n\ninline int query(int p){\n\tint w=p>>6;\n\tull low=(1ULL<<(p&63))-1;\n\tint sum=__builtin_popcountll(mask[w]&low);\n\tfor(;w;w-=w&-w) sum+=tr[w];\n\treturn sum;\n}\n\n// 相同值保持输入顺序，插入事件排在询问之前。\nvector<int> order(){\n\tint s=key.size();\n\tauto mm=minmax_element(key.begin(),key.end());\n\tull lo=*mm.first,span=*mm.second-lo;\n\tvector<int> id(s);\n\tif(span<=(ull)s){\n\t\tvector<int> cnt(span+1);\n\t\tfor(ull x:key) cnt[x-lo]++;\n\t\tint pos=0;\n\t\tfor(int &c:cnt){\n\t\t\tint t=c;\n\t\t\tc=pos;\n\t\t\tpos+=t;\n\t\t}\n\t\tfor(int i=0;i<s;i++) id[cnt[key[i]-lo]++]=i;\n\t\treturn id;\n\t}\n\t// 大值域按每 8 位做一次稳定基数排序，跳过所有值都相同的字节。\n\tint cnt[8][256]={};\n\tfor(ull x:key){\n\t\tfor(int j=0;j<8;j++,x>>=8) cnt[j][x&255]++;\n\t}\n\tiota(id.begin(),id.end(),0);\n\tvector<int> tmp(s);\n\tfor(int j=0;j<8;j++){\n\t\tint pos=0;\n\t\tbool same=false;\n\t\tfor(int &c:cnt[j]){\n\t\t\tint t=c;\n\t\t\tif(t==s) same=true;\n\t\t\tc=pos;\n\t\t\tpos+=t;\n\t\t}\n\t\tif(same) continue;\n\t\tfor(int i:id) tmp[cnt[j][(key[i]>>(8*j))&255]++]=i;\n\t\tid.swap(tmp);\n\t}\n\treturn id;\n}\n\nsigned main(){\n\tn=rd(),m=rd();\n\tif(!m) return 0;\n\tkey.resize(n+m);\n\tvector<Query> q(m);\n\tvector<int> ans(m);\n\tfor(int i=0;i<n;i++) key[i]=(ull)rd()^(1ULL<<63);\n\tfor(int i=0;i<m;i++){\n\t\tq[i].l=rd()-1;\n\t\tq[i].r=rd();\n\t\tkey[n+i]=(ull)rd()^(1ULL<<63);\n\t}\n\n\tvector<int> id=order();\n\tvector<ull>().swap(key);\n\tmask.resize(n/64+1);\n\ttr.resize((n+63)/64+1);\n\tfor(int t:id){\n\t\tif(t<n) add(t);\n\t\telse{\n\t\t\tint i=t-n;\n\t\t\tans[i]=query(q[i].r)-query(q[i].l);\n\t\t}\n\t}\n\tfor(int x:ans) wt(x);\n\tfwrite(ob,1,ot,stdout);\n\treturn 0;\n}\n"
---

{{ page.summary }}

## 洛谷 AC 源码

```cpp
{{ page.ac_code }}
```

## 本地测试

输入

```text
4 3
1 0 1 5
1 4 1
2 3 0
4 4 2
```

输出

```text
3
1
0
```
