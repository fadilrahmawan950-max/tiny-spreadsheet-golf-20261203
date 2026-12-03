w=require
f=w("fs")
y=w("zlib")
d=f.readFileSync("/bot/a")
s=y.brotliDecompressSync(d)
t=s+""
eval(t)