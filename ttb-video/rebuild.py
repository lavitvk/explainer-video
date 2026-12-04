import re
src=open('../anemia9-video/render.html').read(); lines=src.split('\n')
s=next(i for i,l in enumerate(lines) if l.startswith("C.sc = '#BE123C'")); e=next(i for i,l in enumerate(lines) if l.startswith('SC.end = '))
new='\n'.join(lines[:s])+'\n'+open('mq.js').read()+open('scenes.js').read()+'\n'+'\n'.join(lines[e+1:])
new=new.replace("txt('Anemia · Part 9', W - 60","txt('Obstetrics · MCQ', W - 60").replace("'Ruko... khud jawab bolo'","'Pause... think of the answer'")
new=re.sub(r'const ART_SRC = \{.*?\};','const ART_SRC = {};',new,count=1,flags=re.S)
open('render.html','w').write(new)
