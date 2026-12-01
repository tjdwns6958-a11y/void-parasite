# 아트 그림 생성 도우미 (공허 기생충 · 아트팀). tools/art/gen_art_assets.py 가 가져다 쓴다.
import math, random, json, base64, io, os
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
OUT = None


def H(c, a=255):
    c = c.lstrip('#')
    return (int(c[0:2], 16), int(c[2:4], 16), int(c[4:6], 16), a)


def put(im, x, y, c):
    if 0 <= x < im.width and 0 <= y < im.height:
        im.putpixel((x, y), c)


def up(im, k=2):
    return im.resize((im.width * k, im.height * k), Image.NEAREST)


def line(im, x0, y0, x1, y1, c, w=1):
    d = ImageDraw.Draw(im)
    d.line([(x0, y0), (x1, y1)], fill=c, width=w)


def b64(im):
    b = io.BytesIO(); im.save(b, 'PNG')
    return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()


def save(name, im):
    im.save(f'{OUT}/{name}.png')
    return b64(im)


# ===================== R10 출구 =====================
GOLD, GOLD2, GOLDD, CORE, CORE2 = H('#ffd27a'), H('#e0a84a'), H('#c98a2e'), H('#ffe7b0'), H('#fff6dc')
DARKV, DEEPV, FRINGE = H('#2a1840'), H('#1c1030'), H('#5a3a9a')
DIM, DIM2 = H('#7a5a3a'), H('#a8884a')


def exit_A(prog=None):
    im = Image.new('RGBA', (20, 20), (0, 0, 0, 0))
    for i in range(20):
        for j in range(20):
            d = math.hypot(i - 9.5, j - 9.5)
            if d > 9: continue
            if d > 8.0: c = DARKV
            elif d > 5.4:
                if prog is None: c = GOLD if d <= 7.0 else GOLD2
                else:
                    a = (math.atan2(j - 9.5, i - 9.5) + math.pi / 2) % (2 * math.pi) / (2 * math.pi)
                    c = (GOLD if d <= 7.0 else GOLD2) if a < prog else DIM
            elif d > 2.8: c = DEEPV
            else: c = CORE2 if d < 1.4 else CORE
            put(im, i, j, c)
    return im


def exit_B(prog=None):
    rng = random.Random(11)
    im = Image.new('RGBA', (20, 30), (0, 0, 0, 0))
    cx = 10; path = []
    off = 0
    for y in range(2, 28):
        if (y - 2) % 3 == 0: off = max(-2, min(2, off + rng.choice([-1, 0, 1, 1, -1])))
        hw = int(round(3.4 * (math.sin(math.pi * (y - 2) / 25) ** 0.75)))
        path.append((y, cx + off, hw))
    # 바깥 테두리(어두운 보라 + 보라 번짐) 먼저
    for y, x, hw in path:
        for dx in range(-hw - 2, hw + 3):
            ad = abs(dx)
            if ad == hw + 1: put(im, x + dx, y, DARKV)
            elif ad == hw + 2 and rng.random() < .35: put(im, x + dx, y, FRINGE)
    lit_from = None if prog is None else 29 * (1 - prog)
    for y, x, hw in path:
        lit = prog is None or y >= lit_from
        for dx in range(-hw, hw + 1):
            ad = abs(dx)
            if ad == hw and hw > 0: c = GOLDD if lit else DIM
            elif ad >= hw - 1 and hw > 1: c = GOLD if lit else DIM2
            else: c = H('#ffffff') if (prog is not None and lit and ad == 0) else (CORE2 if lit else DIM2)
            put(im, x + dx, y, c)
    # 가는 곁금: 오른쪽 위, 왼쪽 아래
    def hair(x, y, dxs, dy):
        for k, dx in enumerate(dxs):
            put(im, x + dx, y, DARKV); put(im, x + dx, y + dy, DARKV)
        for k, dx in enumerate(dxs):
            put(im, x + dx, y, GOLD)
    hair(cx + 2, 11, [0, 1, 2, 2, 3], -1) if False else None
    for (sx, sy, sgn) in [(cx + 3, 10, 1), (cx - 3, 20, -1)]:
        x, y = sx, sy
        for k in range(5):
            put(im, x - 0, y - 1, DARKV); put(im, x, y + 1, DARKV)
            put(im, x, y, GOLD if prog is None else CORE)
            x += sgn; y += -1 if k % 2 == 0 else 0
    return im


def exit_C(prog=None):
    im = Image.new('RGBA', (20, 20), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # 가운데 어두운 구멍
    for i in range(20):
        for j in range(20):
            r = math.hypot(i - 9.5, j - 9.5)
            if r <= 4.6: put(im, i, j, DEEPV)
            elif r <= 5.5: put(im, i, j, H('#3a2858'))
    n = 12
    for k in range(n):
        a = -math.pi / 2 + (k + .5) * 2 * math.pi / n
        r = 7.6 + (0.6 if k % 3 == 0 else 0)
        sx, sy = int(round(9.5 + math.cos(a) * r)), int(round(9.5 + math.sin(a) * r))
        lit = prog is None or (k + .5) / n <= prog
        big = k % 3 == 0
        col = GOLD if lit else DIM
        mid = CORE2 if lit else DIM2
        # 어두운 받침(대각선 네 귀)
        for ox, oy in [(-1, -1), (1, -1), (-1, 1), (1, 1)] + ([(-2, 0), (2, 0), (0, -2), (0, 2)] if big else []):
            put(im, sx + ox, sy + oy, DARKV)
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]: put(im, sx + ox, sy + oy, col)
        put(im, sx, sy, mid)
        if big and lit:
            for ox, oy in [(-2, 0), (2, 0), (0, -2), (0, 2)]: put(im, sx + ox, sy + oy, GOLD2)
    # 가운데 점
    cc = (CORE2 if prog is not None else GOLD)
    for ox, oy in [(9, 9), (10, 9), (9, 10), (10, 10)]: put(im, ox, oy, cc)
    if prog is not None:
        for ox, oy in [(8, 9), (11, 9), (8, 10), (11, 10), (9, 8), (10, 8), (9, 11), (10, 11)]: put(im, ox, oy, GOLD)
    return im


def make_exit():
    tex = {}
    for n, f in [('A', exit_A), ('B', exit_B), ('C', exit_C)]:
        tex[n] = save(f'exit{n}', up(f()))
        tex[n + '_p'] = save(f'exit{n}_p', up(f(0.6)))
        json.dump({'px' + n: tex[n], 'px' + n + '_p': tex[n + '_p']}, open(f'{OUT}/tex_exit{n}.json', 'w'))
    return tex


# ===================== R13 산호 =====================
OUTL = H('#24093c'); P1, P2, P3, P4, P5 = H('#5a2088'), H('#9a48d0'), H('#d488f4'), H('#f0a8ff'), H('#fff0ff')
BASE_D, BASE_M, BASE_L = H('#24093c'), H('#4a1a70'), H('#7a38b0')


def bres(x0, y0, x1, y1):
    pts = []; dx, dy = abs(x1 - x0), abs(y1 - y0); sx = 1 if x0 < x1 else -1; sy = 1 if y0 < y1 else -1; err = dx - dy
    while True:
        pts.append((x0, y0))
        if x0 == x1 and y0 == y1: break
        e2 = 2 * err
        if e2 > -dy: err -= dy; x0 += sx
        if e2 < dx: err += dx; y0 += sy
    return pts


def col_by_dist(d):
    return P1 if d < 4 else P2 if d < 9 else P3


def stem(im, pts_list, ox=11, oy=21, tips=True, thick=False):
    """pts_list: [(x0,y0,x1,y1)...] 꺾은선 조각. 어두운 외곽 → 색 → 끝 반짝."""
    allp = []
    for seg in pts_list: allp += bres(*seg)
    for x, y in allp:
        for ax, ay in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if im.getpixel((x + ax, y + ay))[3] == 0 if 0 <= x + ax < im.width and 0 <= y + ay < im.height else False: put(im, x + ax, y + ay, OUTL)
    for x, y in allp:
        d = math.hypot(x - ox, (y - oy) / 1.2)
        put(im, x, y, col_by_dist(d))
        if thick and (d < 7 or thick == 'all'): put(im, x + 1, y, col_by_dist(d + 1.5))
    return allp


def base_clump(im, ox=11, oy=21, r=3.4):
    for i in range(-5, 6):
        for j in range(-3, 3):
            d = math.hypot(i / 1.45, j)
            if d <= r: put(im, ox + i, oy + j, BASE_D)
            if d <= 2.3: put(im, ox + i, oy + j, BASE_M)
    put(im, ox - 1, oy - 1, BASE_L); put(im, ox, oy - 1, BASE_L); put(im, ox + 2, oy, BASE_L)


def shadow(im, cx=11, cy=23, rx=8, ry=2, a=115):
    for i in range(-rx, rx + 1):
        for j in range(-ry, ry + 1):
            if (i / rx) ** 2 + (j / ry) ** 2 <= 1 and im.getpixel((cx + i, cy + j))[3] == 0: put(im, cx + i, cy + j, (0, 0, 0, a))


def tip(im, x, y):
    put(im, x, y, P4); put(im, x, y - 1, P5)


def coral_horn(flip=False, rng=None):
    rng = rng or random.Random(5)
    im = Image.new('RGBA', (22, 26), (0, 0, 0, 0)); shadow(im)
    segs = [(11, 21, 11, 15), (11, 15, 10, 8), (10, 8, 11, 3),     # 줄기
            (11, 17, 6, 12), (6, 12, 4, 7),                        # 왼쪽 큰 가지
            (10, 11, 7, 6), (7, 6, 8, 3),                          # 왼 가지에서 또 갈래
            (11, 14, 16, 10), (16, 10, 18, 6),                     # 오른쪽 가지
            (17, 9, 20, 9),                                        # 오른쪽 곁가지
            (6, 12, 3, 13)]                                        # 왼 곁가지
    stem(im, segs, thick=True)
    base_clump(im)
    for (x, y) in [(11, 3), (4, 7), (8, 3), (18, 6), (20, 9), (3, 13)]: tip(im, x, y)
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    return im


def coral_mound():
    im = Image.new('RGBA', (22, 26), (0, 0, 0, 0)); shadow(im, 11, 23, 10, 2)
    cx, cy, rx, ry = 11, 20, 10, 8
    for i in range(22):
        for j in range(26):
            dx, dy = (i - cx) / rx, (j - cy) / ry
            if dy <= 0.35 and dx * dx + dy * dy <= 1.0:
                c = P1 if dy > -0.15 else P2 if dy > -0.55 else P3
                put(im, i, j, c)
    # 외곽선
    sm = im.copy()
    for i in range(22):
        for j in range(26):
            if sm.getpixel((i, j))[3] == 0:
                for ax, ay in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                    x, y = i + ax, j + ay
                    if 0 <= x < 22 and 0 <= y < 26 and sm.getpixel((x, y))[3] and sm.getpixel((x, y))[:3] != OUTL[:3]:
                        put(im, i, j, OUTL); break
    # 뇌산호 주름(어두운 곡선)
    for r_ in (3, 5.5, 7.5):
        for t in range(0, 181, 6):
            a = math.radians(t + (r_ * 17) % 11)
            x = int(round(cx + math.cos(a) * r_ * 1.25)); y = int(round(cy - math.sin(a) * r_ * 0.95))
            if 0 <= x < 22 and 0 <= y < 26 and im.getpixel((x, y))[3] and (t // 6) % 4 != 3: put(im, x, y, H('#3a1458'))
    rng = random.Random(8)
    for _ in range(7):
        x = rng.randint(4, 18); y = rng.randint(13, 18)
        if im.getpixel((x, y))[3] and im.getpixel((x, y))[:3] != OUTL[:3]: put(im, x, y, P4)
    for x, y in [(8, 13), (13, 12)]: put(im, x, y, P5)
    return im


def coral_sprout(kind):
    im = Image.new('RGBA', (14, 12), (0, 0, 0, 0)); ox, oy = 7, 10
    if kind == 0: segs = [(7, 10, 4, 4), (7, 10, 7, 2), (7, 10, 10, 4)]
    elif kind == 1: segs = [(6, 10, 3, 5), (8, 10, 10, 3)]
    else: segs = [(7, 10, 7, 4), (7, 8, 10, 6)]
    stem(im, segs, ox, oy)
    for (x0, y0, x1, y1) in segs: put(im, x1, y1, P4)
    for i in range(-2, 3):
        for j in range(-1, 2):
            if abs(i) + abs(j) <= 2 and im.getpixel((ox + i, oy + j))[3] == 0 or (i == 0 and j == 0): put(im, ox + i, oy + j, BASE_M)
    return im


def coral_cut_from_base(flip=False):
    im = Image.open(os.path.join(HERE, 'base_cor.png')).convert('RGBA')   # 44x52
    px_ = im.load()
    for x in range(0, 21):
        for y in range(0, 42):
            px_[x, y] = (0, 0, 0, 0)
    # 남은 두꺼운 그루터기 + 부러진 면
    d = ImageDraw.Draw(im)
    for (x0, y0, x1, y1) in [(21, 42, 14, 34)]:
        d.line([(x0, y0), (x1, y1)], fill=OUTL, width=6)
        d.line([(x0, y0), (x1, y1)], fill=P2, width=4)
        d.line([(x0 + 1, y0 - 1), (x1 + 1, y1 + 1)], fill=P1, width=1)
    d.rectangle([12, 32, 17, 33], fill=H('#f0c8ff'))
    d.rectangle([13, 31, 15, 31], fill=P5)
    for x, y in [(12, 31), (17, 31)]: put(im, x, y, OUTL)
    # 작은 부스러기 조각
    for x, y in [(8, 44), (10, 46), (6, 47)]: d.rectangle([x, y, x + 1, y + 1], fill=P2)
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    return im


def make_coral():
    tex = {}
    tex['corH'] = save('corH', up(coral_horn()))
    tex['corH2'] = save('corH2', up(coral_horn(True, random.Random(9))))
    tex['corM'] = save('corM', up(coral_mound()))
    tex['corC'] = save('corC', coral_cut_from_base())
    tex['corC2'] = save('corC2', coral_cut_from_base(True))
    for k in range(3): tex[f'corK{k}'] = save(f'corK{k}', up(coral_sprout(k)))
    json.dump(tex, open(f'{OUT}/tex_coral.json', 'w'))
    return tex


# ===================== R14 결정 기둥 =====================
def lum(p): return (0.3 * p[0] + 0.59 * p[1] + 0.11 * p[2]) / 255


def is_disc(p, y):
    r, g, b, a = p
    return a > 0 and y > 52 and abs(r - g) < 22 and abs(g - b) < 30 and lum(p) < 0.62


def tone(src):
    im = src.copy(); W, Hh = im.size
    for y in range(Hh):
        for x in range(W):
            p = im.getpixel((x, y))
            if p[3] == 0 or is_disc(p, y): continue
            r, g, b, a = p
            if min(r, g, b) > 225:   # 흰 광택 → 연한 하늘빛(밝음은 유지하되 화면에서 튀지 않게)
                t = .62
                r, g, b = int(r * (1 - t) + 190 * t), int(g * (1 - t) + 208 * t), int(b * (1 - t) + 236 * t)
            if y > 54:               # 아래 1/3 보라 그늘
                t = min(.55, (y - 54) / 20 * .55)
                r, g, b = int(r * (1 - t) + 90 * t), int(g * (1 - t) + 58 * t), int(b * (1 - t) + 154 * t)
            im.putpixel((x, y), (r, g, b, a))
    return im


def strip_disc(im):
    im = im.copy()
    for y in range(im.height):
        for x in range(im.width):
            p = im.getpixel((x, y))
            if is_disc(p, y): im.putpixel((x, y), (0, 0, 0, 0))
    return im


ROCKS = [H('#2c2840'), H('#3a3550'), H('#4a4560'), H('#625c7a')]


def rubble(im, seed=3, shards=True):
    rng = random.Random(seed)
    d = ImageDraw.Draw(im)
    # 그림자
    for i in range(-24, 25):
        for j in range(-5, 6):
            if (i / 24) ** 2 + (j / 5) ** 2 <= 1 and im.getpixel((28 + i, 69 + j))[3] == 0: put(im, 28 + i, 69 + j, (14, 10, 30, 140))
    rocks = [(28 + rng.randint(-20, 20), 69 + rng.randint(-2, 6), rng.randint(3, 6)) for _ in range(9)]
    for (x, y, s) in sorted(rocks, key=lambda r: r[1]):
        pts = [(x - s, y), (x - s + 1, y - s // 2 - 1), (x, y - s // 2 - 2), (x + s - 1, y - s // 2), (x + s, y), (x + s - 2, y + 2), (x - 1, y + 2)]
        d.polygon(pts, fill=ROCKS[1], outline=ROCKS[0])
        put(im, x - 1, y - s // 2 - 1, ROCKS[3]); put(im, x, y - s // 2 - 1, ROCKS[3]); put(im, x - 2, y - 1, ROCKS[2])
    if shards:
        for k, (dx, ang, col) in enumerate([(-17, -.5, '#7fb6e6'), (15, .45, '#8a6ac0'), (-8, -.2, '#a8d0f0'), (21, .8, '#6a4aa8')]):
            x0, y0 = 28 + dx, 71
            L = rng.randint(5, 8)
            for t in range(L):
                put(im, int(x0 + math.sin(ang) * t), int(y0 - math.cos(ang) * t), H(col))
                put(im, int(x0 + math.sin(ang) * t) + 1, int(y0 - math.cos(ang) * t), H('#4a3a80') if t < L - 2 else H('#e8f4ff'))
    return im


def broken(src, ycut=34, seed=2, left=True):
    rng = random.Random(seed)
    im = src.copy(); W, Hh = im.size
    removed = []
    for x in range(W):
        yc = int(ycut + (x - 14) * (0.42 if left else -0.42) + rng.choice([-1, 0, 0, 1]))
        if 17 <= x <= 24: yc = min(yc, int(ycut - 16 + abs(x - 20.5) * 3.6))   # 남은 뾰족한 파편
        if not left and 29 <= x <= 35: yc = min(yc, int(ycut - 12 + abs(x - 32) * 3.4))
        for y in range(0, max(yc, 0)):
            p = im.getpixel((x, y))
            if p[3] and not is_disc(p, y):
                removed.append((x, y, p)); im.putpixel((x, y), (0, 0, 0, 0))
    # 부러진 면(밝게)
    for x in range(W):
        for y in range(Hh):
            p = im.getpixel((x, y))
            if p[3] and not is_disc(p, y) and y > 0 and im.getpixel((x, y - 1))[3] == 0 and y < 50 and x % 5 != 4:
                put(im, x, y, H('#e8f4ff'))
    # 떨어진 윗조각: 바닥 오른쪽 기울인 마름모
    cx, cy = (42, 70) if left else (14, 70)
    for t in range(11):
        w = 3 if 2 < t < 8 else 2
        for k in range(w):
            put(im, cx + t // 2 + k - (0 if left else 4), cy - t // 3 + k // 2, H('#9fc4e8') if k else H('#e0f0ff'))
    return im


def make_gdk():
    src = Image.open(f'{REPO}/assets/gdk/P.png').convert('RGBA')
    A = tone(src)
    B = rubble(strip_disc(tone(src)), 3)
    C1 = rubble(broken(strip_disc(tone(src)), 34, 2, True), 5)
    C2 = rubble(broken(strip_disc(tone(src)), 42, 7, False), 9)
    tex = {'gdkA': save('gdkA', A), 'gdkB': save('gdkB', B), 'gdkC1': save('gdkC1', C1), 'gdkC2': save('gdkC2', C2)}
    json.dump(tex, open(f'{OUT}/tex_gdk.json', 'w'))
    return tex


