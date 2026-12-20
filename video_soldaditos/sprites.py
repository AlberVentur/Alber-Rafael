import numpy as np
from PIL import Image, ImageFilter, ImageOps
from scipy import ndimage as nd

def extract(path):
    im = Image.open(path).convert("RGB")
    a = np.asarray(im).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = (a.min(-1) < 215) & ((g - r > 3) | (a.max(-1) < 140))
    m = nd.binary_opening(m, iterations=1)
    # fill only small holes (keep the gap between the legs)
    holes = nd.binary_fill_holes(m) & ~m
    hl, hn = nd.label(holes)
    if hn:
        sz = nd.sum(holes, hl, range(1, hn + 1))
        small = np.isin(hl, [i + 1 for i, s in enumerate(sz) if s < 250])
        m = m | small
    lab, n = nd.label(m)
    objs = nd.find_objects(lab)
    comps = []
    for i, sl in enumerate(objs):
        cnt = (lab[sl] == i + 1).sum()
        if cnt > 5000:
            comps.append((sl[1].start, i + 1, sl))
    comps.sort()
    out = []
    for _, idx, sl in comps:
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        y0 = max(0, y0 - 3); x0 = max(0, x0 - 3); y1 += 3; x1 += 3
        alpha = ((lab[y0:y1, x0:x1] == idx) * 255).astype(np.uint8)
        al = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(0.8))
        al = al.point(lambda v: 0 if v < 60 else min(255, int((v - 60) * 1.5)))
        rgb = im.crop((x0, y0, x1, y1))
        spr = rgb.copy(); spr.putalpha(al)
        out.append((spr, (x0, y0)))
    return out  # left, middle, right

if __name__ == "__main__":
    for i, (s, o) in enumerate(extract("src.jpg")):
        print(i, s.size, o)
        bg = Image.new("RGBA", s.size, (200, 60, 60, 255))
        bg.alpha_composite(s); bg.save(f"spr{i}.png")
