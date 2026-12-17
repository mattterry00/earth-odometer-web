#!/usr/bin/env python3
"""Audit the green enamel/ribbon color of medal PNGs (requires Pillow)."""
from pathlib import Path
from statistics import median
import argparse
from PIL import Image

def medians(path):
    with Image.open(path) as raw:
        im=raw.convert("RGBA")
        if im.size!=(464,640) or im.getchannel("A").getextrema()!=(0,255):
            raise ValueError("expected a transparent 464 x 640 PNG")
        colors=[]
        for band in (im.crop((0,0,464,192)),im.crop((0,192,464,640))):
            pixels=band.get_flattened_data() if hasattr(band,"get_flattened_data") else band.getdata()
            teal=[(r,g,b) for r,g,b,a in pixels
                  if a>245 and g>1.3*r and b>1.1*r and g>12 and b>8]
            if len(teal)<200:
                raise ValueError("insufficient opaque green sample")
            colors.append(tuple(round(median(c)) for c in zip(*teal)))
        return colors

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument("directory",type=Path,nargs="?",default=Path("Preview/assets/medals"))
args=parser.parse_args()
files=sorted(args.directory.glob("*.png"))
if not files:
    parser.error("no medal PNGs found")
reference=medians(args.directory/"500-miles.png")
locked=((2,62,61),(1,57,55))
if any(abs(c-e)>3 for actual,expected in zip(reference,locked) for c,e in zip(actual,expected)):
    raise SystemExit("Approved 500-mile reference palette differs from the locked green standard.")
errors=[]
for path in files:
    try:
        colors=medians(path)
        for region,rgb,ref in zip(("ribbon","enamel"),colors,reference):
            r,g,b=rgb; _,rg,rb=ref
            # Preserve texture/lighting differences, but reject emerald/olive or desaturated hues.
            if r/g>0.18 or abs(b/g-rb/rg)>0.09 or abs(g-rg)>18:
                errors.append(f"{path.name}: {region} {rgb} vs reference {ref}")
        print(f"{path.name:32} ribbon {colors[0]} enamel {colors[1]}")
    except ValueError as e:
        errors.append(f"{path.name}: {e}")
if errors:
    raise SystemExit("Palette audit failed:\n"+"\n".join(errors))
print(f"Palette audit passed for {len(files)} medals.")
