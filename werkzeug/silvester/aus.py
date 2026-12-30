import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import sys,numpy as np,os
from PIL import Image
pre=sys.argv[1];Z=ORT+'../../fest/';n=Image.open(pre+'_nacht.png');l=Image.open(pre+'_licht.png')
n.convert('RGB').save(Z+'nacht.webp',quality=82,method=6);Image.open(pre+'_stadt_.png').save(Z+'stadt.webp',quality=90,method=6);l.save(Z+'licht.webp',quality=84,method=6);n.getchannel('A').save(Z+'maske.webp',quality=70,method=6,lossless=False)
if not os.path.exists(Z+'leute.webp'):Image.new('RGB',(64,8),(0,0,0)).save(Z+'leute.webp');Image.new('RGB',(64,8),(0,0,0)).save(Z+'lmaske.webp')
os.system('ls -la '+Z+'*.webp')
