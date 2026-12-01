#!/usr/bin/env python3
"""아트 비평용 계측 도구 — 눈대중 대신 숫자로 본다. 게임 파일은 읽기만 한다.
  bright  <png> [--boxes '[[x0,y0,x1,y1],..]'] [--skip-hud]   가장 밝은 점(상위 0.05%)이 어디에 있나
  redness <png> --center X,Y --r0 R --r1 R                    고리 모양 구간의 평균 R-G (붉은기)
  cvd     <png> --out PREFIX                                  색각 이상(적/녹/청) 모의 + 흑백 이미지 저장
  contrast <png> --fg X,Y --bg X,Y                            두 점의 WCAG 대비
  sprite  <png>                                               픽셀 품질: 색 수·외톨이 점·외곽선 닫힘률·반투명 번짐
"""
import argparse, json, sys
import numpy as np
from PIL import Image

def load(p): return np.asarray(Image.open(p).convert('RGB')).astype(float)
def lum(a): return 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
def rel(a):
    c = a / 255.0
    c = np.where(c <= .03928, c / 12.92, ((c + .055) / 1.055) ** 2.4)
    return 0.2126 * c[..., 0] + 0.7152 * c[..., 1] + 0.0722 * c[..., 2]

def cmd_bright(a):
    L = lum(load(a.png)); ex = np.ones(L.shape, bool)
    if a.skip_hud: ex[:60, :] = False; ex[:, 640:] = False
    thr = np.percentile(L[ex], 99.95); top = (L >= thr) & ex
    ys, xs = np.nonzero(top)
    print(f'밝기 임계 {thr:.0f} · 최대 {L[ex].max():.0f} · 상위 점 {top.sum()}개 · 중심 ({xs.mean():.0f},{ys.mean():.0f})')
    if a.boxes:
        m = np.zeros(L.shape, bool)
        for x0, y0, x1, y1 in json.loads(a.boxes): m[max(y0, 0):y1, max(x0, 0):x1] = True
        print(f'상위 점 중 상자 안 비율 {100 * (top & m).sum() / max(top.sum(), 1):.0f}% · 상자 안 최대 {L[m & ex].max():.0f} · 상자 밖 최대 {L[~m & ex].max():.0f}')

def cmd_redness(a):
    im = load(a.png); cx, cy = map(float, a.center.split(',')); yy, xx = np.mgrid[:im.shape[0], :im.shape[1]]
    r = np.hypot(xx - cx, yy - cy); m = (r > a.r0) & (r < a.r1); h = im[m]
    print(f'구간 평균 RGB {h.mean(0).round(0).tolist()} · 평균 R-G {(h[:, 0] - h[:, 1]).mean():.1f}  (5 이하면 붉은 기운 없음, 20 이상이면 분홍·빨강으로 읽힘)')

CVD = {'적색약(protan)': [[.152, 1.053, -.205], [.115, .786, .099], [-.004, -.048, 1.052]],
       '녹색약(deutan)': [[.367, .861, -.228], [.280, .673, .047], [-.012, .043, .969]],
       '청색약(tritan)': [[1.256, -.077, -.179], [-.078, .931, .148], [.005, .691, .304]]}
def cmd_cvd(a):
    im = load(a.png) / 255.0
    for n, M in CVD.items():
        o = np.clip(im @ np.array(M).T, 0, 1); Image.fromarray((o * 255).astype('uint8')).save(f'{a.out}_{n.split("(")[1][:-1]}.png')
    g = lum(im * 255); Image.fromarray(g.astype('uint8')).save(f'{a.out}_gray.png'); print('저장:', a.out + '_{protan,deutan,tritan,gray}.png')

def cmd_contrast(a):
    im = load(a.png); f = rel(im[int(a.fg.split(',')[1]), int(a.fg.split(',')[0])]); b = rel(im[int(a.bg.split(',')[1]), int(a.bg.split(',')[0])])
    hi, lo = max(f, b), min(f, b); print(f'WCAG 대비 {(hi + .05) / (lo + .05):.2f}:1  (그림·표시는 3:1, 글자는 4.5:1 이상)')

def cmd_sprite(a):
    im = Image.open(a.png).convert('RGBA'); px = np.asarray(im); al = px[..., 3]; solid = al > 200; semi = (al > 0) & (al <= 200)
    cols = {tuple(p[:3]) for p in px[solid]}
    H, W = solid.shape; orphan = 0
    for y in range(H):
        for x in range(W):
            if solid[y, x]:
                n = sum(solid[yy, xx] for yy in range(max(0, y - 1), min(H, y + 2)) for xx in range(max(0, x - 1), min(W, x + 2)) if (yy, xx) != (y, x))
                orphan += n == 0
    edge = 0; dark = 0
    for y in range(H):
        for x in range(W):
            if solid[y, x] and any((not (0 <= yy < H and 0 <= xx < W)) or not solid[yy, xx] for yy, xx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1))):
                edge += 1; dark += lum(px[y, x, :3].astype(float)) < 70
    print(f'크기 {W}x{H} · 색 {len(cols)}가지 · 외톨이 점 {orphan}개 · 반투명 픽셀 {int(semi.sum())}개(그림자 외엔 0이 좋음) · 외곽선 어두움 비율 {100 * dark / max(edge, 1):.0f}% (외곽선 쓰는 그림은 60% 이상)')

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest='c', required=True)
    for n in ('bright', 'redness', 'cvd', 'contrast', 'sprite'): sp.add_parser(n).add_argument('png')
    for n, p in sp.choices.items():
        if n == 'bright': p.add_argument('--boxes'); p.add_argument('--skip-hud', action='store_true')
        if n == 'redness': p.add_argument('--center', required=True); p.add_argument('--r0', type=float, required=True); p.add_argument('--r1', type=float, required=True)
        if n == 'cvd': p.add_argument('--out', required=True)
        if n == 'contrast': p.add_argument('--fg', required=True); p.add_argument('--bg', required=True)
    a = ap.parse_args(); {'bright': cmd_bright, 'redness': cmd_redness, 'cvd': cmd_cvd, 'contrast': cmd_contrast, 'sprite': cmd_sprite}[a.c](a)
