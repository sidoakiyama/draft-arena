# v12.2 visual audit

- v12.1 strict CI found a 379.78px desktop arena bottom gap (run 48953735697). The desktop stage now has explicit row placement and a viewport-bounded height; regression checks measure both edges, inter-row gap and height.
- Added original ink SVG illustrations for IDs 52–59: Pearl Heron, Sandy Armadillo, Neon Viper, Phantom Bat, Boreal Bear, Radiant Swan, Black Diamond, Crimson Dragon. All 60 use the ink renderer; outer stroke reduced from 2.15 to 1.75.
- CI checks unique full-roster ink artwork and captures 60-character contact sheets at 390 and 1280 widths. These are evidence for visual review, not an automated claim of artistic quality.
- Visual acceptance and Pages deployment remain pending until checked.
