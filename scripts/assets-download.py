"""Reproduce the licensed stock image set. Downloads only into this workspace.

Requires Pillow. Product imagery is representative temporary stock, not photography
of Casa Velora's fictional products. See docs/asset-sources.md.
"""
import concurrent.futures
import io
import json
from pathlib import Path
import urllib.request
from PIL import Image, ImageOps, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/images'
OUT.mkdir(parents=True, exist_ok=True)
(OUT/'products').mkdir(exist_ok=True)
# name, Pexels photo ID, photographer, subject, target size
ROWS = [
 ('hero',28853362,'S3T Koncepts','Contemporary living room with cream sofas',(1920,1080)),
 ('hero-mobile',28853362,'S3T Koncepts','Contemporary living room with cream sofas, mobile crop',(860,1200)),
 ('materia',10888428,'X IIY','Light-filled interior with arched windows and neutral textures',(1400,1200)),
 ('look',7535045,'Max Vakhtbovych','Sofa, coffee table and floor lamp in a contemporary room',(1600,1067)),
 ('studio',5490165,'Rachel Claire','Unoccupied pottery workspace with handmade clayware',(1200,1400)),
 ('journal-1',8251758,'PNW Production','Clay vase and woven textile on natural wood',(1200,800)),
 ('journal-2',13806238,'Nicholas Derio Palacios','A room corner illuminated by layered warm lamps',(1200,800)),
 ('journal-3',19966784,'Alex Tyson','Spacious interior with natural timber and light',(1200,800)),
 ('category-1',8092165,'Max Vakhtbovych','Sofa and armchair in soft sunlight',(800,1000)),
 ('category-2',7005449,'Max Vakhtbovych','Wooden dining table and chairs',(800,1000)),
 ('category-3',15258325,'Andrea De Santis','Sculptural glass pendant light',(800,1000)),
 ('category-4',18278184,'Mathilde Langevin','Sculptural ceramic vessels',(800,1000)),
 ('p01',8092165,'Max Vakhtbovych','Beige sofa in sunlit living room',(800,1000)),
 ('p02',6368796,'Skylar Kang','Brown leather lounge chair in a bright interior',(800,1000)),
 ('p03',11273655,'Sasha Pshenkov','Soft white upholstered sofa detail',(800,1000)),
 ('p04',6707630,'Mikhail Nilov','Beige upholstered armchair and knitted throw',(800,1000)),
 ('p05',11433088,'Katrine Skrebele','Lounge chair in warm contemporary interior',(800,1000)),
 ('p06',6265938,'Max Vakhtbovych','Upholstered pouf beside dressing table',(800,1000)),
 ('p07',7005449,'Max Vakhtbovych','Contemporary dining table and chairs',(800,1000)),
 ('p08',27103680,'?????? ???','Wooden coffee table with beige sofa',(800,1000)),
 ('p09',11112732,'Ksenia Chernaya','Wooden dining chair with upholstered seat',(800,1000)),
 ('p10',8135270,'Max Vakhtbovych','Wooden console table',(800,1000)),
 ('p11',5598305,'Anna Tarazevich','Wooden side table with lamp',(800,1000)),
 ('p12',346733,'Porapak Apichodilok','Wooden bar stool in warm natural light',(800,1000)),
 ('p13',13806238,'Nicholas Derio Palacios','Tall floor lamp in softly lit corner',(800,1000)),
 ('p14',2416877,'Tavarruk','Hanging pendant light',(800,1000)),
 ('p15',6594396,'Anna Tarazevich','White sculptural table lamp',(800,1000)),
 ('p16',37311125,'Jan van der Wolf','Minimal wall light and its shadow',(800,1000)),
 ('p17',15258325,'Andrea De Santis','Glowing glass pendant light',(800,1000)),
 ('p18',8092317,'Kaboompics','White adjustable desk lamp and plants',(800,1000)),
 ('p19',8251758,'PNW Production','Matte ceramic vase on timber shelf',(800,1000)),
 ('p20',5598306,'Anna Tarazevich','Round mirror and natural home accessories',(800,1000)),
 ('p21',11341209,'Lena Silantyeva','Beige crocheted cushion on a sofa',(800,1000)),
 ('p22',3575850,'Magda Ehlers','Close-up detail of grey woven rug',(800,1000)),
 ('p23',6474375,'Eva Bronzini','Dark ceramic bowl on textured surface',(800,1000)),
 ('p24',8356902,'Marina M','Ceramic and natural sculptural still life',(800,1000)),
]

def download(row):
 name, photo_id, author, subject, size = row
 destination = OUT/'products' if name.startswith('p') and name[1:].isdigit() else OUT
 local_prefix = 'public/images/products/' if destination.name == 'products' else 'public/images/'
 url = f'https://images.pexels.com/photos/{photo_id}/pexels-photo-{photo_id}.jpeg?w={max(size)+200}'
 req = urllib.request.Request(url, headers={'User-Agent':'Mozilla/5.0'})
 raw = urllib.request.urlopen(req, timeout=40).read()
 image = Image.open(io.BytesIO(raw)).convert('RGB')
 # Native stock compositions remain intact for editorial images. Product cards
 # are deliberate 4:5 crop studies, documented rather than claimed exact photos.
 if name == 'hero-mobile': center=(.45,.5)
 elif name == 'p22': center=(.5,.9)
 elif name == 'p18': center=(1,.5)
 else: center=(.5,.5)
 fitted = ImageOps.fit(image,size,centering=center)
 fitted.save(destination / (name+'.webp'), 'WEBP', quality=86, method=6)
 result = {'file':local_prefix+name+'.webp','source':f'https://www.pexels.com/photo/{photo_id}/','download':url,'author':author,'subject':subject,'license':'Pexels License','licenseUrl':'https://www.pexels.com/license/','dimensions':size,'placement':name,'temporary':name.startswith('p') and name[1:].isdigit()}
 if name.startswith('p') and name[1:].isdigit() and int(name[1:])<=8:
  # Alternate image is a wider crop of the SAME product's source, not a new
  # angle. This distinction is recorded in the asset manifest.
  alternate=ImageOps.contain(image,(1000,1250))
  canvas=Image.new('RGB',(1000,1250),'#eeeae2');canvas.paste(alternate,((1000-alternate.width)//2,(1250-alternate.height)//2))
  canvas.save(destination/(name+'-alt.webp'),'WEBP',quality=88,method=6)
  alt={**result,'file':local_prefix+name+'-alt.webp','dimensions':[1000,1250],'placement':name+' gallery alternate','note':'Wider framing of the primary stock image; not a separate camera angle.'}
  return [result,alt]
 return [result]

if __name__=='__main__':
 records=[]
 with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
  for result in pool.map(download,ROWS):
   records.extend(result);print(result[0]['file'],flush=True)
 (ROOT/'docs/asset-manifest.json').write_text(json.dumps(records,indent=2,ensure_ascii=False),encoding='utf-8')
 sheet=Image.new('RGB',(1200,6*250),'#f8f6f1')
 for i,row in enumerate(ROWS[12:]):
  name=row[0];im=Image.open(OUT/'products'/(name+'.webp'));im=ImageOps.fit(im,(200,250));ImageDraw.Draw(im).text((8,8),name,fill='white',stroke_fill='black',stroke_width=2);sheet.paste(im,((i%6)*200,(i//6)*250))
 sheet.crop((0,0,1200,1000)).save(OUT/'product-contact-sheet.webp','WEBP',quality=86)
