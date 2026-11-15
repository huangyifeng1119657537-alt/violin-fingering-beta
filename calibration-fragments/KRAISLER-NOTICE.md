# KRAISLER violin-only source excerpts

Source: [KRAISLER v1.0, Zenodo record 21082251](https://zenodo.org/records/21082251), retrieved 2026-09-07.

Creators: Hyemi Kim, Jiyun Park, Sein Lee, Taegyun Kwon, Sunjae Won, Juhan Nam (2026). *KRAISLER: A Multi-Track Dataset of Piano and Violin Duet Recordings for Music Information Retrieval Research*, Transactions of the International Society for Music Information Retrieval 9(1), 456–473, [doi:10.5334/tismir.338](https://doi.org/10.5334/tismir.338).

The record lists [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and its description additionally prohibits commercial use. These source scores and derivatives are included for this private, noncommercial test environment. They are not covered by the application's proprietary code license. Commercial redistribution requires resolving the publisher's additional restriction.

Only the following MusicXML members were fetched from the public KRAISLER.zip archive using HTTP byte ranges; no recordings were downloaded. ZIP CRC32 and uncompressed lengths were verified. The source ZIP is identified by md5 22f6f51e9c356c1ea8f591d85603fd73 in the record. Individual source and derived XML SHA-256 digests are recorded in `public/calibration-fragments/additional-excerpts.json`.

| Member | Work | Derived selection |
|---|---|---|
| score_musicxml/16_VN.musicxml | Tchaikovsky, Mélodie Op.42 No.3 | source-excerpt measures 1–9 |
| score_musicxml/05_VN.musicxml | Saint-Saëns, Violin Concerto No.3 Op.61 I | source-excerpt measures 21–30 |
| score_musicxml/09_VN.musicxml | Franck, Violin Sonata in A major IV | source-excerpt measures 1–9 |

Numbering is internal to the research excerpts, **not original full-work bar numbering**. The dataset's scores reflect the selected performances and are not critical editions. Its paper describes manual correction after conversion/OMR, with some performance-specific alterations.

`python3 scripts/prepare-calibration-excerpts.py` builds the three MXL assets from these local source copies. It retains the single violin part, musical events and inherited attributes; clips ties/slurs/wedges whose other endpoint lies outside the selection; removes editorial fingerings/string numbers and old layout hints; updates the excerpt title and credits. Internal connections remain. No inferred fingerings are stored as human answers.
