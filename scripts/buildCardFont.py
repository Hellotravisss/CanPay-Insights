#!/usr/bin/env python3
"""Builds public/fonts/canpay-card-sc-{medium,heavy}.woff2: only the Chinese characters the pay cards print.

    python3 scripts/buildCardFont.py [folder with SourceHanSansCN-Medium.otf and -Heavy.otf]

Reads the characters from lib/payCalendar.ts and lib/provinceNames.ts, so rerun it after changing Chinese
wording or adding a city. The OFL reserves the name "Source", so the subset is renamed "CanPay Card SC".
"""
import re, sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home() / 'Library/Fonts'
text = (ROOT / 'lib/payCalendar.ts').read_text() + next(l for l in re.split(r'\n  (?=\w\w: \[)', (ROOT / 'lib/provinceNames.ts').read_text()) if l.startswith('zh:'))
chars = sorted(set(re.findall(r'[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]', text)))
(ROOT / 'scripts/cardFontChars.txt').write_text(''.join(chars) + '\n')
for weight in ('Medium', 'Heavy'):
    font = TTFont(SRC / f'SourceHanSansCN-{weight}.otf')
    missing = [c for c in chars if ord(c) not in font.getBestCmap()]
    if missing: sys.exit(f'{weight} lacks {missing}')
    opt = subset.Options(); opt.flavor = 'woff2'; opt.layout_features = ['kern']; opt.name_IDs = [0, 13, 14]; opt.hinting = False
    s = subset.Subsetter(opt); s.populate(unicodes=[ord(c) for c in chars]); s.subset(font)
    name = f'CanPayCardSC-{weight}'
    for i, v in ((1, f'CanPay Card SC {weight}'), (2, 'Regular'), (3, name), (4, f'CanPay Card SC {weight}'), (6, name)):
        font['name'].setName(v, i, 3, 1, 0x409)
    cff = font['CFF '].cff; cff.fontNames = [name]; top = cff.topDictIndex[0]
    top.FullName = f'CanPay Card SC {weight}'; top.FamilyName = 'CanPay Card SC'
    font.flavor = 'woff2'
    out = ROOT / f'public/fonts/canpay-card-sc-{weight.lower()}.woff2'
    font.save(out); print(out.name, len(chars), 'characters', out.stat().st_size, 'bytes')
