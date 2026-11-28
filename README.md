# statistik-indonesia-atlas-r2

A working national statistics site for Indonesia — real BPS and World Bank figures,
hand-built SVG charts, a sortable metric table and a 38-province explorer. Entered in
<https://make.fun/c/best-national-statistics-site-20261126-0539>.

[![make.fun - best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/arrijalu/statistik-indonesia-atlas-r2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/arrijalu/statistik-indonesia-atlas-r2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

## Run it

```bash
node serve.ts --port 8080      # serves app/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # builds the dossier
```

MIT licensed. Figures are BPS-Statistics Indonesia (2026 releases) and World Bank
World Development Indicators; see the site's SOURCES page. This is an independent
presentation, not a BPS product.
