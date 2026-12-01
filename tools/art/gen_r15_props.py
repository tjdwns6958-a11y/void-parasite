# [아트팀] ART-R15 최종 보스 방 소품 그림(바위 조각·공허 틈 웅덩이·작은 생물) 3안 — 독립 그림만 만든다(게임 코드와 무관).
# 1픽셀 = 게임 화면 2픽셀. 외곽선 #0a0812, 하이라이트는 왼쪽 위, 보라 계열 팔레트(보스 방 별빛 배경에 맞춤).
import os, random, math
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'docs', 'art', 'r15', 'props')
os.makedirs(OUT, exist_ok=True)
def C(h, a=255): h = h.lstrip('#'); return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)
OL, B0, B1, B2, HI = C('#0a0812'), C('#1c1630'), C('#2c2440'), C('#463c6c'), C('#6e60a0')
V1, V2, V3, V4 = C('#3a2468'), C('#6a4aa8'), C('#a88af0'), C('#e4d4ff')
def px(im, x, y, c):
    if 0 <= x < im.width and 0 <= y < im.height: im.putpixel((int(x), int(y)), c)
def poly_fill(im, pts, fn):
    d = Image.new('L', im.size, 0); ImageDraw.Draw(d).polygon(pts, fill=255)
    for y in range(im.height):
        for x in range(im.width):
            if d.getpixel((x, y)): px(im, x, y, fn(x, y))
def outline(im):
    src = im.copy()
    for y in range(im.height):
        for x in range(im.width):
            if src.getpixel((x, y))[3] == 0:
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < im.width and 0 <= ny < im.height and src.getpixel((nx, ny))[3] and src.getpixel((nx, ny)) != OL: px(im, x, y, OL); break
# ---------- 바위 조각 ----------
def rock(style, seed, w, h):
    r = random.Random(seed); im = Image.new('RGBA', (w + 4, h + 5), (0, 0, 0, 0)); cx, cy = (w + 4) / 2, h / 2 + 1.5
    n = r.randint(6, 8); pts = []
    for i in range(n):
        a = i / n * 6.283 + r.uniform(-.25, .25); k = r.uniform(.72, 1.0) if style != 'A' else r.uniform(.85, 1.0)
        pts.append((cx + math.cos(a) * w / 2 * k, cy + math.sin(a) * h / 2 * k * (0.8 if style == 'A' else 1)))
    def col(x, y):
        u, v = (x - cx) / (w / 2), (y - cy) / (h / 2)
        if v > .45: return B0
        if u + v < -.55: return HI if style not in 'A' else B2
        if u + v < -.1: return B2
        return B1
    poly_fill(im, pts, col)
    if style == 'D':  # 추천안: 결정 점 하나, 밑 그림자
        x = int(cx + r.uniform(-w / 5, w / 5)); y = int(cy + r.uniform(-h / 5, h / 6)); px(im, x, y, V2); px(im, x, y - 1, V3)
    if style == 'B':  # 보라 결정 맥
        for k in range(r.randint(2, 3)): x = int(cx + r.uniform(-w / 4, w / 4)); y = int(cy + r.uniform(-h / 4, h / 5)); px(im, x, y, V2); px(im, x, y - 1, V3); px(im, x + 1, y, V1)
    if style == 'C':  # 금 간 틈 + 안쪽 빛
        x = int(cx - w / 5)
        for y in range(int(cy - h / 3), int(cy + h / 3)): px(im, x + (y % 2), y, B0); 
        px(im, x, int(cy), V3); px(im, x + 1, int(cy) + 1, V2)
    outline(im)
    for x in range(2, w + 2): px(im, x, h + 3, OL) if im.getpixel((x, h + 2))[3] == 0 and r.random() < .6 else None
    return im
# ---------- 공허 틈 웅덩이 ----------
def pool(style, seed, rx, ry):
    r = random.Random(seed); W, H = rx * 2 + 8, ry * 2 + 8; im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); cx, cy = W / 2, H / 2
    wob = [r.uniform(-.12, .12) for _ in range(12)]
    for y in range(H):
        for x in range(W):
            a = math.atan2((y - cy) / ry, (x - cx) / rx); k = 1 + wob[int((a + 3.1416) / 6.283 * 11.99)]
            d = (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2) / (k * k)
            if d < 1:
                c = C('#06030e') if d < .45 else C('#0e0820') if d < .75 else V1
                if style == 'D': c = V2 if d > .9 else V1 if d > .75 else c   # 이어진 2단계 테두리
                elif d > .78 and r.random() < (.3 if style != 'C' else .22): c = V3 if r.random() < .5 else V2   # 빛나는 알갱이 25~35%
                px(im, x, y, c)
            elif d < 1.35 and style == 'A' and r.random() < .35: px(im, x, y, B0)
    if style in 'BD':  # 떠오르는 빛 알갱이
        for i in range(5 if style == 'B' else 3): px(im, cx + r.uniform(-rx * .5, rx * .5), cy + r.uniform(-ry * .6, ry * .2), V4 if i % 2 else V3)
    if style == 'C':  # 퍼지는 물결 두 겹
        for k, rr in enumerate((.55, .8)):
            for t in range(40):
                a = t / 40 * 6.283
                if r.random() < .6: px(im, cx + math.cos(a) * rx * rr, cy + math.sin(a) * ry * rr, V2 if k else V1)
    return im
# ---------- 작은 생물 ----------
def critter(style, seed):
    im = Image.new('RGBA', (14, 8), (0, 0, 0, 0)); r = random.Random(seed)
    if style == 'A':   # 유충: 마디 4개
        for i, c in enumerate((V1, V2, V2, V3)):
            for dy in (-1, 0, 1): px(im, 2 + i * 2, 3 + dy, c); px(im, 3 + i * 2, 3 + dy, c)
        for i in range(3): px(im, 4 + i * 2, 2, B0); px(im, 4 + i * 2, 4, B0)
        px(im, 9, 3, V4); px(im, 10, 1, V2); px(im, 11, 0, V3); px(im, 10, 5, V2); px(im, 11, 6, V3); px(im, 1, 2, V1); px(im, 1, 4, V1)
    if style == 'B':   # 딱정벌레: 둥근 등 + 다리 6
        for y in range(2, 6):
            for x in range(3, 10):
                if ((x - 6) / 3.6) ** 2 + ((y - 3.5) / 2.2) ** 2 < 1: px(im, x, y, V2 if y < 4 else V1)
        px(im, 5, 2, V3); px(im, 6, 2, V3); px(im, 10, 3, V4)
        for x in (4, 6, 8): px(im, x, 6, B2); px(im, x - 1, 7, B2); px(im, x, 1, B2)
    if style in 'CD':   # 해파리 알갱이: 투명한 갓 + 꼬리 가닥
        for y in range(1, 4):
            for x in range(4, 10):
                if ((x - 6.5) / 3) ** 2 + ((y - 3) / 2) ** 2 < 1: px(im, x, y, V3 if y == 1 else V2)
        px(im, 6, 2, V4)
        for x, l in ((5, 3), (7, 4), (9, 2)):
            for k in range(l): px(im, x, 4 + k, V1 if k % 2 else V2)
    outline(im); return im
def save(im, name, k=2): im.save(os.path.join(OUT, name + '.png')); im.resize((im.width * k, im.height * k), Image.NEAREST).save(os.path.join(OUT, name + '_x%d.png' % k))
if __name__ == '__main__':
    for s in 'ABCD':
        for i, (w, h) in enumerate(((14, 9), (18, 11), (11, 7), (16, 8))): save(rock(s, 10 * i + ord(s), w, h), f'rock{s}{i}')
        save(pool(s, ord(s), 22, 9), f'pool{s}0'); save(pool(s, ord(s) + 5, 14, 7), f'pool{s}1')
        save(critter(s, ord(s)), f'crit{s}')
    # 비교 시트(확대 ×5, 시안마다 한 줄)
    F = ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', 18); Fs = ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', 14)
    names = {'A': 'A 단정 — 납작한 조각 · 가는 심 웅덩이 · 유충', 'B': 'B 결정 — 보라 결정 맥 바위 · 떠오르는 알갱이 웅덩이 · 딱정벌레', 'C': 'C 생기 — 금 간 틈 바위 · 물결 웅덩이 · 해파리 알갱이', 'D': 'D 추천(비평 반영) — B 바위(점 1개) · 이어진 테두리 웅덩이 · C 해파리 알갱이'}
    K = 5; S = Image.new('RGBA', (1500, 4 * 330), (14, 10, 26, 255)); d = ImageDraw.Draw(S)
    for j, s in enumerate('ABCD'):
        y0 = j * 330; d.text((16, y0 + 8), names[s], font=F, fill=(255, 255, 255, 255)); x = 16
        for i in range(4):
            im = Image.open(os.path.join(OUT, f'rock{s}{i}.png')); S.alpha_composite(im.resize((im.width * K, im.height * K), Image.NEAREST), (x, y0 + 50)); x += im.width * K + 14
        x = 16
        for i in range(2):
            im = Image.open(os.path.join(OUT, f'pool{s}{i}.png')); k = 4 if i == 0 else 5; S.alpha_composite(im.resize((im.width * k, im.height * k), Image.NEAREST), (x, y0 + 150)); x += im.width * k + 20
        im = Image.open(os.path.join(OUT, f'crit{s}.png')); S.alpha_composite(im.resize((im.width * 8, im.height * 8), Image.NEAREST), (x + 20, y0 + 170))
        d.text((x + 20, y0 + 150), '작은 생물', font=Fs, fill=(200, 190, 230, 255))
    S.convert('RGB').save(os.path.join(HERE, '..', '..', 'docs', 'art', 'r15', 'props_sheet.png')); print('ok')
