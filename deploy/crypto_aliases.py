"""Apply to the extracted PriceMarket 2.1 bundle before writing the files."""
def apply(bundle):
    aliases = {"SUI-USD":"SUI20947-USD", "UNI-USD":"UNI7083-USD", "TON-USD":"TON11419-USD"}
    # Translate before chart caching so old snapshots cannot supply a different asset.
    edits = [
        ("server.py", "def get_chart(symbol, interval, data_range=None):",
         f"    symbol = {aliases!r}.get(symbol, symbol)"),
        ("live.py", "    def route(self, symbol):",
         f"        symbol = {aliases!r}.get(symbol, symbol)"),
    ]
    for path, anchor, code in edits:
        source = bundle[path]
        replacement = anchor + "\n" + code
        if replacement in source:
            continue
        if source.count(anchor) != 1:
            raise ValueError("Unsupported PriceMarket provider in " + path)
        bundle[path] = source.replace(anchor, replacement)
