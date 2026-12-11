import json,sys,collections
src,out,N=sys.argv[1],sys.argv[2],int(sys.argv[3])
S=json.load(open(src+'/stores.json',encoding='utf-8'));P=json.load(open(src+'/products.json',encoding='utf-8'))
PR=json.load(open(src+'/prices.json',encoding='utf-8'))
json.dump(S,open(out+'/stores.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
json.dump(P[:N],open(out+'/products.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
by=collections.defaultdict(dict)
for pi,d in PR.items():
    if int(pi)>=N: continue
    for si,(l,p,ley) in d.items():
        prov=S[int(si)][7]
        by[prov].setdefault(pi,[]).append([int(si),round(l),round(p) if p else 0,ley[:40]])
for prov,d in by.items():
    json.dump(d,open(f'{out}/prices_{prov}.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    print(prov,sum(len(v) for v in d.values()))
