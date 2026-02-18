#!/usr/bin/env python3
import json
import re
import csv
import os
from pathlib import Path
from collections import defaultdict

# locate BULK_SCORES.md relative to repo root (one level up from project root)
BASE = Path(__file__).resolve().parents[1]
INPUT = str(BASE / 'BULK_SCORES.md')
REMOVED_CSV = str(BASE / 'round1_removed_teams.csv')
REMAINING_CSV = str(BASE / 'round1_remaining_teams.csv')
EXCEL_FILE = str(BASE / 'round1_teams.xlsx')

CRITERIA = [
    'problemIdentification',
    'innovationCreativity',
    'feasibilityPracticality',
    'marketImpactPotential',
    'technologyDomainRelevance',
    'pitchDeliveryQA',
    'bonus'
]


def extract_json_from_md(path):
    with open(path, 'r', encoding='utf-8') as f:
        text = f.read()
    # find the first ```json ... ``` block or first ``` ... ``` block containing [
    m = re.search(r"```json\s*(\[.*?\])\s*```", text, flags=re.S)
    if not m:
        m = re.search(r"```\s*(\[.*?\])\s*```", text, flags=re.S)
    if not m:
        raise SystemExit('Could not find JSON block in %s' % path)
    return json.loads(m.group(1))


def main():
    data = extract_json_from_md(INPUT)
    # keep only Round 1 entries
    round1 = [r for r in data if str(r.get('round', '')).lower().strip() == 'round 1']

    # accumulate totals per team
    team_totals = defaultdict(list)  # teamId -> list of totals
    team_domain = {}
    for r in round1:
        team = r.get('teamId')
        domain = r.get('domainKey')
        team_domain[team] = domain
        total = 0.0
        for c in CRITERIA:
            v = r.get(c, 0)
            try:
                total += float(v)
            except Exception:
                pass
        team_totals[team].append(total)

    # compute average per team
    team_avg = []
    for team, totals in team_totals.items():
        avg = sum(totals) / len(totals) if totals else 0.0
        domain = team_domain.get(team, '')
        team_avg.append({'teamId': team, 'domain': domain, 'avg': avg})

    # group by domain and pick top 3 per domain
    domain_groups = defaultdict(list)
    for t in team_avg:
        domain_groups[t['domain']].append(t)

    removed_teams = []
    for domain, teams in domain_groups.items():
        teams_sorted = sorted(teams, key=lambda x: x['avg'], reverse=True)
        for rank, t in enumerate(teams_sorted, start=1):
            t_with_rank = dict(t)
            t_with_rank['rank'] = rank
            domain_groups[domain][rank-1] = t_with_rank
        top3 = teams_sorted[:3]
        removed_teams.extend([{'teamId': t['teamId'], 'domain': domain, 'avg': t['avg'], 'rank': i+1} for i, t in enumerate(top3)])

    removed_set = set(r['teamId'] for r in removed_teams)

    remaining = [t for t in team_avg if t['teamId'] not in removed_set]

    # write CSVs
    with open(REMOVED_CSV, 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, fieldnames=['teamId', 'domain', 'avg', 'rank'])
        w.writeheader()
        # sort removed list by domain then rank
        removed_teams_sorted = sorted(removed_teams, key=lambda x: (x['domain'], x['rank']))
        for r in removed_teams_sorted:
            w.writerow({'teamId': r['teamId'], 'domain': r['domain'], 'avg': f"{r['avg']:.3f}", 'rank': r['rank']})

    with open(REMAINING_CSV, 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, fieldnames=['teamId', 'domain', 'avg'])
        w.writeheader()
        remaining_sorted = sorted(remaining, key=lambda x: (x['domain'], -x['avg']))
        for r in remaining_sorted:
            w.writerow({'teamId': r['teamId'], 'domain': r['domain'], 'avg': f"{r['avg']:.3f}"})

    print('Wrote', REMOVED_CSV, 'and', REMAINING_CSV)

    # create an Excel workbook with a Top3 sheet and Remaining sheet
    try:
        from openpyxl import Workbook
    except Exception:
        print('openpyxl not installed. Install with: pip install openpyxl')
        return

    wb = Workbook()
    ws = wb.active
    ws.title = 'Top3'
    ws.append(['domain', 'rank', 'teamId', 'avg'])
    # write top3 rows (domain, rank, teamId, avg)
    for r in removed_teams_sorted:
        # r['avg'] is a formatted string in CSV; convert to float for Excel
        try:
            avg_val = float(r['avg'])
        except Exception:
            avg_val = r['avg']
        ws.append([r['domain'], r['rank'], r['teamId'], avg_val])

    ws2 = wb.create_sheet('Remaining')
    ws2.append(['domain', 'teamId', 'avg'])
    for r in remaining_sorted:
        try:
            avg_val = float(r['avg'])
        except Exception:
            avg_val = r['avg']
        ws2.append([r['domain'], r['teamId'], avg_val])

    wb.save(EXCEL_FILE)
    print('Wrote Excel workbook', EXCEL_FILE)


if __name__ == '__main__':
    main()
