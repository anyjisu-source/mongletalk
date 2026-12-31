import sys;sys.path.insert(0,'/tmp/sc')
from scenes2 import *
import inspect,re
s=open('/tmp/sc/scenes.py').read()+open('/tmp/sc/scenes2.py').read()
print(re.search(r"^L\[137\]=.*$",s,re.M).group(0)[:300])
