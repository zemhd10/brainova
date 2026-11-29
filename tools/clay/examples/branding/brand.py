from PIL import Image, ImageDraw, ImageFont, ImageFilter
LG = '/tmp/fonts/luckiest.ttf'; CR = '/tmp/fonts/creepster.ttf'
def outlined(d, xy, text, font, fill, stroke, sw, anchor='mm'):
    d.text(xy, text, font=font, fill=fill, stroke_width=sw, stroke_fill=stroke, anchor=anchor)
# banner 2560x1440, safe area centre 1546x423 (x 507-2053, y 508-931)
bg = Image.open('out/bg/f0000.jpg').convert('RGB')
sh = Image.new('RGBA', bg.size, (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
sd.ellipse([1150, 440, 2080, 1000], fill=(8, 10, 30, 110)); sh = sh.filter(ImageFilter.GaussianBlur(90))
bg = Image.alpha_composite(bg.convert('RGBA'), sh); d = ImageDraw.Draw(bg)
CX = 1816
f1 = ImageFont.truetype(LG, 128); f2 = ImageFont.truetype(LG, 48)
# title with a soft drop shadow
shadow = Image.new('RGBA', bg.size, (0, 0, 0, 0)); sdw = ImageDraw.Draw(shadow)
for t, a in (('KAMPUNG', 'rm'), ('ERI', 'lm')): sdw.text((CX + 9, 651), t, font=f1, fill=(0, 0, 0, 170), anchor=a, stroke_width=8, stroke_fill=(0, 0, 0, 170))
bg = Image.alpha_composite(bg, shadow.filter(ImageFilter.GaussianBlur(6))); d = ImageDraw.Draw(bg)
outlined(d, (CX, 640), 'KAMPUNG', f1, '#fff6e0', '#1a1424', 11, 'rm')
outlined(d, (CX, 640), 'ERI', f1, '#9be36b', '#1a1424', 11, 'lm')
outlined(d, (1612, 752), 'CERITA SERAM DARI KAMPUNG KITA', f2, '#ffe081', '#1a1424', 7)
outlined(d, (1612, 830), 'SERIES BARU SETIAP HARI', ImageFont.truetype(LG, 40), '#ffffff', '#1a1424', 6)
bg.convert('RGB').save('out/kampungeri-banner-2560x1440.jpg', quality=93)
# avatar 800x800 (shown as a circle)
av = Image.open('out/av/f0001.jpg').convert('RGB').resize((800, 800), Image.LANCZOS)
av.save('out/kampungeri-avatar-800.jpg', quality=94)
# previews: safe-area crop + circle avatar
bg.convert('RGB').crop((507, 508, 2053, 931)).save('out/preview-banner-hp.jpg', quality=88)
m = Image.new('L', (800, 800), 0); ImageDraw.Draw(m).ellipse([0, 0, 799, 799], fill=255)
c = Image.new('RGB', (800, 800), '#181818'); c.paste(av, (0, 0), m); c.save('out/preview-avatar-bulat.jpg', quality=88)
print('ok')
