#!/usr/bin/env python3
"""Restore only audited, local source-icon assets in the verified normalized lesson snapshot."""
import argparse, base64, collections, gzip, hashlib, json, pathlib, re, urllib.parse
ICON=('data:image/svg+xml,'+urllib.parse.quote('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="6" fill="#535963"/><path d="M12 11h8l3 3v8H9V11zM12 11v11m8-11v4h3" fill="none" stroke="#eee" stroke-width="1.7" stroke-linejoin="round"/></svg>',safe='')).encode()
PACK=re.compile(rb'<script id="gs-lesson-document-gzip"[^>]*>(.*?)</script>',re.S)
FAV=re.compile(rb'https://www\.google\.com/s2/favicons\?',re.I)
def digest(s):return hashlib.sha256(s).hexdigest()
def decode(raw):
    m=PACK.search(raw)
    return (gzip.decompress(base64.b64decode(m[1],validate=True)),m) if m else (raw,None)
def replace_icons(doc, total, selected, assets):
    hits=list(re.finditer(re.escape(ICON),doc))
    if len(hits)!=total:raise ValueError(f"Expected {total} neutral citation icons, got {len(hits)}")
    if FAV.search(doc):raise ValueError("Remote favicon reference in baseline")
    if len({i for i,_ in selected})!=len(selected):raise ValueError("Duplicate index")
    chunks=[];cursor=0;undo=[]
    for i,brand in sorted(selected):
        at=hits[i].start()
        img_start=doc.rfind(b'<',0,at); img_end=doc.index(b'>',at)+1
        parent_start=doc.rfind(b'<',0,img_start)
        parent=doc[parent_start:img_start]; tag=doc[img_start:img_end]
        if not (parent.startswith(b'<div') and b'data-d-component="favicon"' in parent and tag.startswith(b'<img') and tag.count(b'src="'+ICON+b'"')==1 and parent.count(b'border-radius:100%')==1 and tag.count(b'border-radius:100%')==1 and tag.count(b'object-fit:fill')==1 and parent_start>=cursor):
            raise ValueError("Unexpected source-icon structure")
        # Preserve geometry and source bytes; remove only the circular crop on licensed marks.
        new_parent=parent.replace(b'border-radius:100%',b'border-radius:0',1)
        new_tag=tag.replace(b'src="'+ICON+b'"',b'src="'+assets[brand]+b'"',1).replace(b'border-radius:100%',b'border-radius:0',1).replace(b'object-fit:fill',b'object-fit:contain',1)
        old=parent+tag; new=new_parent+new_tag
        chunks.append(doc[cursor:parent_start]); chunks.append(new);undo.append((old,new));cursor=img_end
    chunks.append(doc[cursor:]);out=b''.join(chunks)
    if FAV.search(out) or out.count(ICON)!=total-len(selected):raise ValueError("Icon count invariant failed")
    # Reconstruct the exact original document from unchanged spans plus the original icon tags.
    recovered=[];cursor=0
    for old,new in undo:
        at=out.index(new,cursor);recovered.append(out[cursor:at]);recovered.append(old);cursor=at+len(new)
    recovered.append(out[cursor:])
    if b''.join(recovered)!=doc:raise ValueError("Non-icon markup changed")
    return out
def run(root, manifest, write=False):
    assets={k:v['data_uri'].encode('ascii') for k,v in manifest['assets'].items()}
    counts=collections.Counter();pending=[]
    for row in manifest['files']:
        path=root/row['path']
        raw=path.read_bytes();doc,m=decode(raw)
        if digest(doc)!=row['before']:raise ValueError(f"Baseline changed: {row['path']}")
        out=replace_icons(doc,row['total'],row['selected'],assets)
        if digest(out)!=row['after']:raise ValueError(f"Output changed: {row['path']}")
        result=raw[:m.start(1)]+base64.b64encode(gzip.compress(out,compresslevel=6,mtime=0))+raw[m.end(1):] if m else out
        if decode(result)[0]!=out:raise ValueError("Repack verification failed")
        pending.append((path,result))
        counts.update(brand for _,brand in row['selected'])
    if dict(counts)!=manifest['counts']:raise ValueError("Unexpected approved icon count")
    if write:
        for path,result in pending:path.write_bytes(result)
    print(json.dumps({'files':len(pending),'counts':counts,'restored':sum(counts.values()),'neutral_remaining':manifest['neutral_remaining'],'written':write},indent=2))
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--root',type=pathlib.Path,default=pathlib.Path(__file__).resolve().parents[1]);p.add_argument('--manifest',type=pathlib.Path,default=pathlib.Path(__file__).resolve().parents[1]/'legal/approved-source-icons.json');p.add_argument('--write',action='store_true');a=p.parse_args();run(a.root,json.loads(a.manifest.read_text()),a.write)
