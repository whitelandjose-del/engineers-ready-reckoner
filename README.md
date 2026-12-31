# Engineer's ready reckoner

Installable phone app (PWA) with civil and architecture tables, calculators and a pre-pour checklist, in Malayalam with English technical terms. Works offline after the first visit.

Static site with no build step. Host the main branch root with GitHub Pages.

## To release a change
1. Edit `index.html`. The tables are in the `T` object, the calculators in `C`, the sources in `SRC`.
2. Change `VERSION` in `index.html` and `CACHE` in `sw.js`. Phones offer the update only when `sw.js` changes.

## Malayalam and English
The app is written in Malayalam in `index.html`. The "English" switch at the top looks each Malayalam string up in `en.js` (`s`: whole strings; `p`: parts of strings the app puts together). When you add or change Malayalam text, add or change its line in `en.js` too; text without a line stays in Malayalam. Keep the numbers the same in both. News and price words carry their own English inside `latest.json` (`en` on each news item, and the `en` word list).

## News and prices
`latest.json` holds the "Latest news" and "Material prices" views. It is replaced daily and needs no new version: phones fetch it when the app opens and keep the last copy for offline use.

## Best of 2026
The `BEST` list in `index.html`. Changing it is a release (see above).
Photos are in `photos/`, listed in `PHOTO` with credit and licence. Use only free-licence photos (Wikimedia Commons, or the owner's written permission), keep the credit line, and add each file to `FILES` in `sw.js`.

## Loading wages
The `WAGE` list in `index.html`: the Ernakulam district agreement for loading and unloading workers in construction, valid 17 Jan 2026 to 16 Jan 2028. All 144 figures were compared twice with the scan. `WAGEC` is a short form of its conditions. `WAGEO` lists the organisations that took part. The names and phone numbers in the booklet are left out on purpose. Changing either list is a release (see above).

## PWD rate analysis
`pwd.html`: a separate page opened from the menu, with its own Malayalam and English text. The working comes from "PWD Data Maker ver. 12" by Pradeepen Thulika; keep that credit in its About view. The page is generated: its items C1 to C98 follow the CPWD Delhi Analysis of Rates 2023; its rate data (`DES`, `MAP`, `DSR`, `FX`) and sources are explained at the top of its script and in About. Not official PWD rates. Changing it is a release (see above).

## Before giving it to all members
- Room sizes and window areas are from NBC 2016 and labelled as the old code in the app. Not checked against SP 7:2026.
- Done 25 Dec 2026: IS 10262:2019 tables checked against the full text; the BIS site lists no amendments.
- Live loads for residential and educational buildings follow SP 7:2026, Table 1. Other occupancies still follow IS 875 (Part 2):1987. The SP 7 garage rows for stacked parking are not in.
- Check amendments to IS 456 after No. 2 (only the Table 11 change is in) and to IS 875.
- Get LENSFED's permission to use its logo.

A quick reference only. The approved drawing, current code and gazette govern.
Fonts are under the SIL Open Font License (`fonts/LICENSES.txt`).
