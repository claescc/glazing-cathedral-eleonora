"""One source-library location for all read-only import tools."""
import os
import json
from pathlib import Path

# Prefer an explicit override, then the source location recorded by the latest
# study inventory. The source folder may move independently of the checkout.
ledger = Path(__file__).resolve().parents[1] / 'assets/library/expanded/study-progress.json'
recorded = json.loads(ledger.read_text()).get('inventoryCheck', {}).get('resolvedSourceRoot') if ledger.exists() else None
LIB = Path(os.environ.get('CERAMICS_SOURCE_ROOT') or recorded or
    '/Users/chloeclaes/Downloads/⚛︎ Complexity Nexus ⚛︎/𐃡 Ceramics Cathedral 𐃡')
if not LIB.is_dir():
    raise FileNotFoundError('Set CERAMICS_SOURCE_ROOT to the supplied ceramic library')
