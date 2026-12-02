import re
def shots():
    s=open('story8.js').read().split('const SH = [')[1]
    out=[];t=0
    for line in s.split('\n'):
        m=re.match(r"\s*(TITLE\((\d), '([^']+)'\)|\[(\d), ([\d.]+),)",line)
        if not m: continue
        if m.group(2): part,d,ttl=int(m.group(2)),3.4,m.group(3)
        else: part,d,ttl=int(m.group(4)),float(m.group(5)),None
        C=re.search(r"/\*C:([^*]*)\*/",line); S=re.search(r"/\*S:([^*]*)\*/",line)
        cs=[(float(a),b,c) for a,b,c in (x.split() for x in C.group(1).split(';'))] if C else []
        ss=[(float(a),b) for a,b in (x.split() for x in S.group(1).split(';'))] if S else []
        out.append(dict(part=part,t0=t,d=d,title=ttl,C=cs,S=ss)); t+=d
    return out,t
if __name__=='__main__':
    sh,T=shots(); print(len(sh),T)
    import collections; c=collections.Counter(x['part'] for x in sh)
    for p in sorted(c): print(p, sum(x['d'] for x in sh if x['part']==p))
