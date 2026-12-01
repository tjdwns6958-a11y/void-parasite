# 아트 적용 그림 생성: 출구(R10)·산호(R13)·결정 기둥(R14) 2차 수정안 → assets/art/*.png
# 실행: python3 tools/art/gen_art_assets.py   (assets/gdk/P.png 와 tools/art/base_cor.png 를 읽는다)
import math, random, json, colorsys, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from art_lib import *   # H, put, up, b64, bres, stem, shadow, OUTL, P1..P5, BASE_*
import art_lib as G

OUT2 = os.path.join(G.REPO, 'assets', 'art')
os.makedirs(OUT2, exist_ok=True)
G.OUT = OUT2


def save2(name, im):
    im.save(f'{OUT2}/{name}.png')
    return None


# ================= R10 출구: A 금색 고리 2차 =================
GOLD, GOLD2, CORE, CORE2 = H('#ffd27a'), H('#e0a84a'), H('#ffe7b0'), H('#fff0c8')
DARKV, DEEPV, FRINGE, DIM = H('#2a1840'), H('#1c1030'), H('#5a3a9a'), H('#6b5230')


def exit_A2(prog=None):
    n = 22; c = (n - 1) / 2
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0))
    rng = random.Random(4)
    gaps = [math.radians(a) for a in (60, 180, 300)]   # 12시 기준 시계 방향
    for i in range(n):
        for j in range(n):
            d = math.hypot(i - c, j - c)
            a = (math.atan2(j - c, i - c) + math.pi / 2) % (2 * math.pi)
            ingap = any(min(abs(a - g), 2 * math.pi - abs(a - g)) < 0.17 for g in gaps)
            if d > 10.0:
                if d <= 10.9 and rng.random() < .4: put(im, i, j, FRINGE)       # 보라 번짐 1px(동굴과 이어짐)
                continue
            if d > 8.4: put(im, i, j, DARKV)                                    # 어두운 보라 테
            elif d > 5.3:                                                       # 금 고리 3px
                if ingap: put(im, i, j, DARKV); continue
                lit = prog is None or a / (2 * math.pi) < prog
                put(im, i, j, (GOLD if d <= 7.2 else GOLD2) if lit else DIM)
            elif d > 2.6: put(im, i, j, DEEPV)
            else: put(im, i, j, CORE2 if d < 1.3 else CORE)
    return im


def make_exit2():
    save2('pxF', up(exit_A2()))                      # 평소(고리 전부 켜짐)
    for k in range(1, 8): save2(f'pxP{k}', up(exit_A2(k / 8)))   # 머무는 동안 시계 방향으로 차오름


# ================= R13 산호 2차 =================
def clear_pixels(im, pred):
    for x in range(im.width):
        for y in range(im.height):
            if pred(x, y): im.putpixel((x, y), (0, 0, 0, 0))


def fan_cut(kind, flip=False):
    """큰 부채에서 한쪽 가지를 30~50% 자른 변형. kind 0: 왼쪽 3가지 · kind 1: 오른쪽 위 가지 + 가운데 한 줄"""
    from PIL import ImageDraw
    im = Image.open(os.path.join(G.HERE, 'base_cor.png')).convert('RGBA'); d = ImageDraw.Draw(im)
    if kind == 0:
        clear_pixels(im, lambda x, y: x < 21 and y < 42)
        for (x0, y0, x1, y1) in [(21, 42, 14, 34)]:
            d.line([(x0, y0), (x1, y1)], fill=OUTL, width=6); d.line([(x0, y0), (x1, y1)], fill=P2, width=4)
        d.rectangle([12, 32, 17, 34], fill=H('#e8b8ff'))
        for x, y in [(12, 31), (17, 31), (13, 31), (16, 31)]: put(im, x, y, OUTL)
    else:
        clear_pixels(im, lambda x, y: x > 24 and y < 38)
        clear_pixels(im, lambda x, y: 14 <= x <= 19 and y < 22)       # 가운데쪽 가지 하나도 부러짐
        for (x0, y0, x1, y1) in [(24, 42, 29, 32)]:
            d.line([(x0, y0), (x1, y1)], fill=OUTL, width=6); d.line([(x0, y0), (x1, y1)], fill=P2, width=4)
        d.rectangle([26, 30, 31, 32], fill=H('#e8b8ff'))
        for x, y in [(25, 29), (31, 29)]: put(im, x, y, OUTL)
        d.rectangle([15, 21, 18, 22], fill=H('#e8b8ff'))
    for x, y in [(8, 45), (10, 47), (35, 46)]: d.rectangle([x, y, x + 1, y + 1], fill=P2)
    return im.transpose(Image.FLIP_LEFT_RIGHT) if flip else im


def horn(v):
    im = Image.new('RGBA', (22, 26), (0, 0, 0, 0)); shadow(im, 11, 23, 9, 2)
    if v == 0:
        segs = [(11, 21, 12, 15), (12, 15, 10, 9), (10, 9, 11, 4), (11, 17, 5, 12), (5, 12, 3, 6), (7, 13, 4, 15), (12, 15, 16, 11), (16, 11, 17, 8)]
        tips = [(11, 4), (3, 6), (4, 15), (17, 8)]
    else:
        segs = [(9, 21, 10, 15), (10, 15, 13, 10), (13, 10, 15, 4), (10, 16, 6, 11), (6, 11, 5, 7), (6, 11, 8, 6), (13, 11, 18, 9), (18, 9, 20, 5)]
        tips = [(15, 4), (5, 7), (8, 6), (20, 5)]
    stem(im, segs, thick='all')
    for x in range(7, 15):          # 둥근 공 대신 납작한 흙 얼룩
        for y in (21, 22):
            if im.getpixel((x, y))[3] == 0 or y == 22: put(im, x, y, BASE_D if (x + y) % 3 else BASE_M)
    for (x, y) in tips: put(im, x, y, P4)
    put(im, tips[0][0], tips[0][1] - 1, P5)
    return im


def mound(hw, hl, hr, seed):
    rng = random.Random(seed)
    im = Image.new('RGBA', (22, 26), (0, 0, 0, 0)); shadow(im, 11, 23, min(hw + 2, 10), 2)
    cx, by = 11, 22
    top = {}
    for x in range(cx - hw, cx + hw + 1):
        t = (x - (cx - hw)) / (2 * hw); hh = hl + (hr - hl) * t
        top[x] = by - int(round(hh * math.sqrt(max(0, 1 - ((x - cx) / (hw + .5)) ** 2))))
    for x, ty in top.items():
        for y in range(ty, by + 1):
            h = (by - y) / max(1, by - ty)
            c = H('#5a2088') if h < .3 else H('#8a4fd0') if h < .75 else H('#a868e0')
            put(im, x, y, c)
    # 외곽선
    snap = im.copy()
    for x in range(22):
        for y in range(26):
            if snap.getpixel((x, y))[3] == 0:
                for ax, ay in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                    xx, yy = x + ax, y + ay
                    if 0 <= xx < 22 and 0 <= yy < 26 and snap.getpixel((xx, yy))[3] and yy != by + 1: put(im, x, y, OUTL); break
    # 주름(어두운 곡선) 2줄
    for k in range(2):
        yy = by - 3 - k * 3
        for x in range(cx - hw + 1, cx + hw):
            if top.get(x, 99) < yy and (x + k) % 5 != 0:
                put(im, x, yy + (1 if (x + k) % 4 == 0 else 0), H('#3a1458'))
    # 공통 밝은 끝점 2x2 (#d488f4)
    xs = rng.sample(range(cx - hw + 1, cx + hw), 2)
    for x in xs:
        ty = top[x] + 2
        for ox, oy in [(0, 0), (1, 0), (0, 1), (1, 1)]: put(im, x + ox, ty + oy, P3)
    return im


def clump(v):
    im = Image.new('RGBA', (14, 12), (0, 0, 0, 0))
    spec = {0: [(7, 10, 3, 3), (7, 10, 6, 1), (7, 10, 9, 2), (7, 10, 11, 5)],
            1: [(6, 10, 3, 4), (6, 10, 5, 1), (7, 10, 9, 3)],
            2: [(7, 10, 2, 6), (7, 10, 5, 3), (7, 10, 8, 2), (7, 10, 10, 4), (7, 10, 12, 7)]}[v]
    stem(im, [(a, b, c, d) for a, b, c, d in spec], 7, 10, thick=False)
    for (a, b, c, d) in spec: put(im, c, d, P3)
    for x in range(4, 11):
        if im.getpixel((x, 10))[3] == 0: put(im, x, 10, BASE_D)
    return im


def make_coral2():
    save2('cvC1', fan_cut(0)); save2('cvC2', fan_cut(0, True)); save2('cvD1', fan_cut(1)); save2('cvD2', fan_cut(1, True))
    save2('cvH1', up(horn(0))); save2('cvH2', up(horn(1)))
    save2('cvM1', up(mound(4, 5, 7, 1))); save2('cvM2', up(mound(6, 6, 9, 2))); save2('cvM3', up(mound(8, 8, 6, 3)))
    for v in range(3): save2(f'cvK{v}', up(clump(v)))


# ================= R14 결정 기둥 2차 =================
def tone2(src):
    im = src.copy()
    for y in range(im.height):
        for x in range(im.width):
            p = im.getpixel((x, y))
            if p[3] == 0 or G.is_disc(p, y): continue
            r, g, b, a = p
            if min(r, g, b) > 190:      # 거의 흰색 → #b8c8f0 이하로 (밝기 변화는 약간 남김)
                k = (min(r, g, b) - 190) / 65
                r, g, b = int(176 + k * 8), int(194 + k * 6), int(236 + k * 4)
            h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
            if .45 < h < .68 and s > .2: h += 0.05            # 하늘색 → 보라 쪽 약 18°
            r, g, b = [int(c * 255) for c in colorsys.hsv_to_rgb(h % 1, s, v)]
            if y > 36:                  # 보라 그늘: 아래 1/3에서 위 40%까지 번짐
                t = min(.55, (y - 36) / 30 * .55)
                r, g, b = int(r * (1 - t) + 90 * t), int(g * (1 - t) + 58 * t), int(b * (1 - t) + 154 * t)
            im.putpixel((x, y), (r, g, b, a))
    return im


def broken2(src, ycut, seed, left=True):
    rng = random.Random(seed); im = src.copy(); W = im.width
    slope = 0.42 if left else -0.42
    jit = {}
    for x in range(W): jit[x] = rng.choice([-1, 0, 0, 1]) if x % 3 == 0 else None
    last = 0
    for x in range(W):
        j = jit[x] if jit[x] is not None else last; last = j
        yc = int(ycut + (x - 14) * slope + j)
        for y in range(0, max(yc, 0)):
            p = im.getpixel((x, y))
            if p[3] and not G.is_disc(p, y): im.putpixel((x, y), (0, 0, 0, 0))
    # 부러진 면: 맨 윗줄만 연한 색으로(가시 없이)
    for x in range(W):
        for y in range(1, 50):
            p = im.getpixel((x, y))
            if p[3] and im.getpixel((x, y - 1))[3] == 0 and not G.is_disc(p, y):
                put(im, x, y, H('#cfdcf4')); break
    # 온전한 기둥보다 18% 어둡게
    for x in range(W):
        for y in range(im.height):
            p = im.getpixel((x, y))
            if p[3] and not G.is_disc(p, y): im.putpixel((x, y), (int(p[0] * .85), int(p[1] * .85), int(p[2] * .88), p[3]))
    return im


def rubble2(im, seed, frags=4):
    rng = random.Random(seed); from PIL import ImageDraw; d = ImageDraw.Draw(im)
    # 그림자 타원(폭 90%)
    for i in range(-27, 28):
        for j in range(-6, 7):
            if (i / 27) ** 2 + (j / 6) ** 2 <= 1 and im.getpixel((28 + i, 70 + j))[3] == 0: put(im, 28 + i, 70 + j, (14, 10, 30, 105))
    rocks = [(28 + rng.randint(-24, 24), 69 + rng.randint(-4, 6), rng.randint(3, 7)) for _ in range(7)]
    for (x, y, s) in sorted(rocks, key=lambda r: r[1]):
        pts = [(x - s, y), (x - s + 1, y - s // 2 - 1), (x, y - s // 2 - 2), (x + s - 1, y - s // 2), (x + s, y), (x + s - 2, y + 2), (x - 1, y + 2)]
        d.polygon(pts, fill=G.ROCKS[1], outline=G.ROCKS[0]); put(im, x - 1, y - s // 2 - 1, G.ROCKS[2])
    for k in range(frags):          # 떨어진 파편 3~5개
        x0 = 28 + rng.randint(-23, 23); y0 = 72 + rng.randint(-2, 3); L = rng.randint(4, 8); ang = rng.uniform(-.9, .9)
        col = rng.choice(['#9fb4e0', '#8a6ac0', '#b8c8f0'])
        for t in range(L):
            put(im, int(x0 + math.sin(ang) * t), int(y0 - math.cos(ang) * t), H(col)); put(im, int(x0 + math.sin(ang) * t) + 1, int(y0 - math.cos(ang) * t), H('#4a3a80'))
    return im


def make_gdk2():
    src = Image.open(os.path.join(G.REPO, 'assets', 'gdk', 'P.png')).convert('RGBA')
    base = G.strip_disc(tone2(src))
    save2('gvE0', rubble2(base.copy(), 3, 3))                    # 온전한 기둥(돌무더기 A)
    save2('gvE3', rubble2(base.copy(), 12, 3))                   # 온전한 기둥(돌무더기 B)
    save2('gvE1', rubble2(broken2(base, 36, 2, True), 5, 5))     # 부러진 기둥 — 벽 쪽 장식 전용
    save2('gvE2', rubble2(broken2(base, 44, 7, False), 9, 4))


if __name__ == '__main__':
    make_exit2(); make_coral2(); make_gdk2(); print('ok', len(os.listdir(OUT2)), '장:', ' '.join(sorted(os.listdir(OUT2))))
