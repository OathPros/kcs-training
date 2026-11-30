"""Regenerate source data for a consecutive range of completed scenes."""

import argparse
import json
import re
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('first', type=int)
parser.add_argument('last', type=int)
parser.add_argument('destination', type=Path)
args = parser.parse_args()

docs = Path(__file__).resolve().parents[1] / 'docs'
outline = (docs / 'KCS_Knowledge_Worker_Training_Content_Outline.md').read_text()
storyboard = (docs / 'KCS_Interactive_Training_Scene_by_Scene_Build_Specification.md').read_text()
ledger = json.loads((docs / 'scene-coverage.json').read_text())['scenes']
sections = re.split(r'^## Slide \d+ — .+$', outline, flags=re.M)
result = {}

for slide in range(args.first, args.last + 1):
    section = sections[slide].split('\n---')[0].strip()
    source = {key: ledger[slide - 1][key] for key in (
        'sourceTitle', 'headline', 'durationMinutes', 'objective'
    )}
    source['details'] = [
        line[2:].replace('**', '') for line in section.splitlines() if line.startswith('- ')
    ]
    notes = re.search(
        rf'^## Scene {slide:02} / .*?\n.*?\*\*Facilitator notes and delivery:\*\* ([^\n]+)',
        storyboard, re.M | re.S,
    )
    source['facilitator'] = [notes[1].strip().rstrip('.')]
    source['sourceSection'] = section
    rows = [
        [cell.strip() for cell in line.strip('|').split('|')]
        for line in section.splitlines() if line.startswith('|') and not line.startswith('|---')
    ]
    if rows:
        source['comparison'] = rows
    result[slide] = source

args.destination.write_text('export const source = ' + json.dumps(result, ensure_ascii=False, indent=2) + ';\n')
