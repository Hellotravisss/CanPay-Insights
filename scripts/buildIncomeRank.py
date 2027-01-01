#!/usr/bin/env python3
"""Build public/data/income-rank.json: tax filers by income class for Canada, each
metropolitan area and each province, and which of them a postal prefix belongs to.

Counts: CRA "Individual Tax Statistics by Area (ITSA)", Table 1, kept as published in
scripts/data/cra-itsa-table1.csv. www.canada.ca drops requests from some machines, so
the CSV is saved from a browser. CRA publishes a new tax year every winter or spring: check
  https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/income-statistics-gst-hst-statistics/individual-tax-statistics-area-itsa.html
replace the CSV, raise TAX_YEAR and run this again.

Postal prefix to area: no official table is free, so it is worked out from Statistics
Canada's 2021 boundary service. Every dissemination area (400 to 700 people) is placed in
a postal prefix and in a metropolitan area (CMA) or census agglomeration (CA), and the
prefix goes to the area holding more than half of its dissemination areas. Otherwise it
gets its province. The CRA table uses the same 2021 areas.

Usage: python3 scripts/buildIncomeRank.py --geo DIR   (needs shapely)
DIR holds cma*.json, fsa_*.json and da_*.json from layers 6, 14 and 12 of
  https://geo.statcan.gc.ca/geo_wa/rest/services/2021/Cartographic_boundary_files/MapServer
fetched with outSR=3347, f=json. Without --geo the existing postal mapping is kept.
"""
import argparse, csv, glob, json, re
from collections import Counter, defaultdict
from pathlib import Path

TAX_YEAR = 2024
ROOT = Path(__file__).resolve().parent.parent
CSV = ROOT / 'scripts/data/cra-itsa-table1.csv'
OUT = ROOT / 'public/data/income-rank.json'
PROVINCES = {'10': 'NL', '11': 'PE', '12': 'NS', '13': 'NB', '24': 'QC', '35': 'ON', '46': 'MB', '47': 'SK', '48': 'AB', '59': 'BC', '60': 'YT', '61': 'NT', '62': 'NU'}
NAMES = {'541': 'Kitchener-Waterloo', '539': 'St. Catharines-Niagara', '522': 'Belleville-Quinte West', '932': 'Abbotsford-Mission', '505': 'Ottawa-Gatineau', '330': 'Campbellton', '502': 'Hawkesbury', '840': 'Lloydminster', '580': 'Greater Sudbury'}


def read_counts():
    rows = [r for r in csv.reader(open(CSV, encoding='utf-8')) if len(r) == 25]
    head, rows = rows[0], rows[1:]
    brackets = [int(re.findall(r'\$([\d,]+)', h.split('/')[0])[-1].replace(',', '')) for h in head[6:]]
    brackets = [b if i == 0 else b + 1 for i, b in enumerate(brackets[:-1])] + [None]
    areas, national = {}, None
    for prov, code, _, name, n, _, *c in rows:
        c = [int(x) for x in c]
        if prov == '99':
            national = {'n': int(n), 'c': c}
        elif name.startswith('PROVINCE GRAND TOTAL'):
            areas[PROVINCES[prov]] = {'n': int(n), 'c': c}
        elif code:
            a = areas.setdefault(code, {'name': NAMES.get(code, name), 'n': 0, 'c': [0] * len(c)})
            a['n'] += int(n)
            a['c'] = [x + y for x, y in zip(a['c'], c)]
    return brackets, national, areas


def postal_to_area(geo, areas):
    from shapely import STRtree
    from shapely.geometry import Polygon
    from shapely.ops import unary_union

    def load(pattern):
        # A metropolitan area or prefix that crosses a provincial border comes as two features with one code: keep both.
        return [x for f in sorted(glob.glob(f'{geo}/{pattern}')) for x in json.load(open(f))['features']]

    def shape(rings):
        """ESRI rings: clockwise is land, counter-clockwise is a hole."""
        land, holes = [], []
        for r in rings:
            if len(r) < 4:
                continue
            area = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(r, r[1:]))
            (land if area < 0 else holes).append(Polygon(r).buffer(0))
        g = unary_union(land)
        return g.difference(unary_union(holes)) if holes else g

    def indexed(pattern):
        fs = load(pattern)
        return STRtree([shape(f['geometry']['rings']) for f in fs]), [f['attributes'] for f in fs]

    das = load('da_*.json')
    points = [max((Polygon(r).buffer(0) for r in f['geometry']['rings'] if len(r) > 3), key=lambda g: g.area).representative_point() for f in das if f.get('geometry', {}).get('rings')]
    fsas, fsa_attr = indexed('fsa_*.json')
    cmas, cma_attr = indexed('cma*.json')
    in_cma = dict(cmas.query(points, predicate='within').T.tolist())
    votes = defaultdict(Counter)
    for i, j in fsas.query(points, predicate='within').T.tolist():
        votes[fsa_attr[j]['CFSAUID']][cma_attr[in_cma[i]]['CMAUID'] if i in in_cma else ''] += 1
    out, split = {}, []
    for a in {a['CFSAUID']: a for a in fsa_attr}.values():
        f, v = a['CFSAUID'], votes[a['CFSAUID']]
        code, k = v.most_common(1)[0] if v else ('', 0)
        if code in areas and k * 2 > sum(v.values()):
            out[f] = code
            if k < sum(v.values()) * 0.8:
                split.append(f)
        else:
            out.setdefault(f, PROVINCES[a['PRUID']])
    # Prefixes too new or too small for the boundary file (office towers, new suburbs): the area nearly all their neighbours share, else the province.
    for f in set(json.load(open(ROOT / 'public/data/fsa-income.json'))['fsa']) - set(out):
        near = Counter(out[k] for k in out if k[:2] == f[:2])
        top, k2 = near.most_common(1)[0] if near else ('', 0)
        province = Counter(out[k] for k in out if k[0] == f[0] and not out[k].isdigit()).most_common(1)
        out[f] = top if k2 >= 5 and k2 >= 0.8 * sum(near.values()) else {'M': 'ON', 'L': 'ON', 'H': 'QC'}.get(f[0]) or province[0][0]
    print(f'{len(points)} dissemination areas; {sum(x.isdigit() for x in out.values())} of {len(out)} prefixes in a metropolitan area, {len(split)} of them with 50 to 80% of their people there')
    return dict(sorted(out.items()))


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--geo')
    geo = ap.parse_args().geo
    brackets, national, areas = read_counts()
    fsa = postal_to_area(geo, areas) if geo else json.load(open(OUT))['fsa']
    OUT.write_text(json.dumps({
        'source': f'Canada Revenue Agency, Individual Tax Statistics by Area (ITSA), {TAX_YEAR} tax year, Table 1. Postal prefixes matched with Statistics Canada 2021 boundary files.',
        'url': f'https://www.canada.ca/content/dam/cra-arc/prog-policy/stats/itsa-stats/{TAX_YEAR}-tax-year/tbl1all{TAX_YEAR}.csv',
        'licence': 'Open Government Licence - Canada; Statistics Canada Open Licence',
        'year': TAX_YEAR, 'brackets': brackets, 'national': national, 'areas': areas, 'fsa': fsa,
    }, separators=(',', ':'), ensure_ascii=False) + '\n')
    print(OUT, OUT.stat().st_size, 'bytes', len(areas), 'areas', brackets)
