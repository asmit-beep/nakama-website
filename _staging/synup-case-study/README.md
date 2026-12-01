# TEMPORARY: build source for the /work/synup preview

This folder is temporary build input for the noindex preview of /work/synup.
**Delete this whole folder (`_staging/`) before any merge to main.** It must never ship.

Contents:
- COPY.md: final copy, title and meta. Lines marked [CONFIRM] are still pending; keep them verbatim and flag them in the preview.
- prototype.html + proto/: approved-direction design prototype (fonts, logos, answers.min.json, redacted proof shots as webp).
- assets/*.png: the 19 redacted proof crops (the only proof images allowed). crop-log.json records crop boxes and what was blurred.
- REDACTIONS.md, WINS-INVENTORY.md, wins-answers.csv: data behind the numbers. These internal notes name excluded/satellite domains on purpose; never render those names or their citations on the page.
- screenshots-qa/: desktop and mobile reference renders of the prototype.
