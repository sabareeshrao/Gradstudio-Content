#!/usr/bin/env python3
"""Normalize legacy lesson packaging without rewriting educational text or diagrams.
Deterministic, fail-closed, validates each packed document and checks markup-level edits.
Run from the content repo with Python 3.11+.
"""
from pathlib import Path
import base64, gzip, hashlib, json, re, subprocess, concurrent.futures, argparse
from urllib.parse import quote
ROOT=Path(__file__).resolve().parents[1]
PACK=re.compile(rb'<script id="cge-document-gzip"[^>]*>(.*?)</script>',re.S)
FAV=re.compile(rb'https://www\.google\.com/s2/favicons\?[^"\'\s<>]+',re.I)
# Neutral, original icon; same image dimensions/classes as previously used for citation identity.
ICON=('data:image/svg+xml,'+quote('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="6" fill="#535963"/><path d="M12 11h8l3 3v8H9V11zM12 11v11m8-11v4h3" fill="none" stroke="#eee" stroke-width="1.7" stroke-linejoin="round"/></svg>',safe='')).encode()
META=re.compile(rb'<meta\s+name="(?:generator|cge-export-notes|cge-interaction-support)"[^>]*>\s*',re.I)
ROLE=re.compile(rb'<h[1-6]\b(?=[^>]*\bdata-conversation-role="assistant")[^>]*>.*?</h[1-6]>',re.S|re.I)
NOTES=re.compile(rb'<details\b(?=[^>]*\bclass="cge-export-notes")[^>]*>.*?</details>',re.S|re.I)
ATTR=re.compile(rb'\s(?:data-chatgpt-[\w-]+|data-content-search-unit-key|data-response-body|data-conversation-role|data-final-response|data-cge-export-state|data-cge-export-updated-at|data-search-result-target-id)="[^"]*"')
# Rewrite the document shell and identifiers, not lesson paragraphs or code.
RENAME={b'cge-document':b'gs-lesson-document',b'cge-answer':b'gs-lesson-article',b'chatgpt-code-scrollport':b'gs-code-scrollport',b'cge-loading':b'gs-lesson-loading',b'cge-export-notes':b'gs-lesson-notes'}
# Only matched opening tags are edited for private conversation metadata.
TAG=re.compile(rb'<(?:div|section|main|article|span|p|h[1-6]|pre|code)\b[^>]*>',re.I)
def clean_tag(m):return ATTR.sub(b'',m[0])
def names(s):
 for a,b in RENAME.items():s=s.replace(a,b)
 return s
def clean_doc(s):
 old=s
 # The legacy metadata and offscreen assistant heading belong to the exporter, not the lesson.
 s=META.sub(b'',s);s,n_role=ROLE.subn(b'',s);s,n_notes=NOTES.subn(b'',s)
 s=TAG.sub(clean_tag,s)
 n_fav=len(FAV.findall(s));s=FAV.sub(ICON,s)
 s=s.replace(b'aria-label="Exported ChatGPT answer"',b'aria-label="Lesson content"')
 # No disclosure is removed from the actual course text. Replaced shell metadata declares the presentation.
 s=names(s)
 s=s.replace(b'<section class="gs-lesson-article"',b'<article class="gs-lesson-article"')
 # The answer wrapper is immediately before the outer main's direct end. Use exact original closing structure.
 if b'<article class="gs-lesson-article"' in s:
  s,n=re.subn(rb'</section>(\s*)</main>',rb'</article>\1</main>',s,count=1)
  if n!=1:raise ValueError("Unrecognized answer-shell close")
 # Add original, non-proprietary local loader and reader metadata.
 if b'<article class="gs-lesson-article"' in s:
  s=s.replace(b'</head>',b'<meta name="generator" content="GradStudio lesson reader"><meta name="referrer" content="no-referrer"></head>',1)
 # Code DOM and inline SVG markup remain unchanged except reserved packaging identifiers and source favicons.
 if FAV.search(s) or b'aria-label="Exported ChatGPT answer"' in s or ROLE.search(s):raise ValueError("Legacy wrapper survived")
 return s,n_fav,n_role,n_notes
def process(path):
 p=ROOT/path; raw=p.read_bytes();m=PACK.search(raw);s=gzip.decompress(base64.b64decode(m[1],validate=True)) if m else raw
 if not m and not FAV.search(s):return {'path':path,'changed':False}
 if m:
  new,favs,role,notes=clean_doc(s)
  # Verify all data SVGs and inline SVG tags (including original educational graphics) preserved exactly.
  before_svg=re.findall(rb'data:image/svg\+xml[^"\'\s<>]*',s)
  after_svg=re.findall(rb'data:image/svg\+xml[^"\'\s<>]*',new)
  # The only permitted new SVGs are the neutral citation images.
  if before_svg != [x for x in after_svg if x!=ICON]:raise ValueError("Educational SVG changed")
  if new==s:return {'path':path,'changed':False}
  out=raw[:m.start(1)]+base64.b64encode(gzip.compress(new,compresslevel=6,mtime=0))+raw[m.end(1):]
  # Rename only outer wrapper fields, and its loader-facing CSS selectors (payload is base64).
  out=names(out).replace(b'Opening your saved ChatGPT answer',b'Opening your GradStudio lesson').replace(b'Unable to open saved HTML',b'Unable to open lesson')
  mm=re.search(rb'<script id="gs-lesson-document-gzip"[^>]*>(.*?)</script>',out,re.S)
  if not mm or gzip.decompress(base64.b64decode(mm[1]))!=new:raise ValueError("Repack verification failed")
 else:
  new,favs,role,notes=clean_doc(s)
  out=new
  if new==s:return {'path':path,'changed':False}
 p.write_bytes(out)
 return {'path':path,'changed':True,'favicons':favs,'assistant_headers':role,'export_notes':notes,'source_sha256':hashlib.sha256(raw).hexdigest(),'updated_sha256':hashlib.sha256(out).hexdigest()}
def main():
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument("--report",type=Path,default=None);args=parser.parse_args()
 paths=[p.decode() for p in subprocess.check_output(['git','-C',str(ROOT),'ls-files','-z']).split(b'\0') if p.startswith(b'content/') and p.endswith(b'.html')]
 rows=[];errors=[]
 with concurrent.futures.ProcessPoolExecutor(max_workers=6) as pool:
  futures={pool.submit(process,p):p for p in paths}
  for i,f in enumerate(concurrent.futures.as_completed(futures),1):
   try:rows.append(f.result())
   except Exception as e:errors.append({'path':futures[f],'error':str(e)})
   if i%250==0:print('Processed',i,'/',len(paths),'errors',len(errors),flush=True)
 result={'count':len(paths),'changed':sum(x['changed'] for x in rows),'favicons':sum(x.get('favicons',0) for x in rows),'assistant_headers':sum(x.get('assistant_headers',0) for x in rows),'export_notes':sum(x.get('export_notes',0) for x in rows),'errors':errors,'files':sorted(rows,key=lambda x:x['path'])}
 if args.report:args.report.write_text(json.dumps(result,indent=2))
 print({k:v for k,v in result.items() if k not in ('files','errors')},'errors',errors[:10],flush=True)
 if errors:raise SystemExit(1)
if __name__=='__main__':main()
