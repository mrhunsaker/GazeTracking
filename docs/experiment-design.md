# Experiment design and trial processing

The browser experiment is implemented under `StudentFolders/Experiment/`. The main trial controller is `TrialManager.js`, and the trial/stimulus configuration is stored in `trial_manifest.json`.

## Manifest configuration

The checked-in manifest is the source of truth for the current experiment configuration.

| Setting | Current value |
|---|---|
| Seeded randomization | Enabled |
| Shape set | 13 labels: ellipse, circle, square, rectangle, triangle, pentagon through dodecagon |
| Color set | White plus light/dark variants for red, orange, yellow, green, blue, and purple |
| Difficulty values | Easy: 1.75 and 2.00; hard: 1.25 and 1.50 |
| Practice | Enabled; 1 block of 8 trials |
| Main experiment | 4 blocks × 10 trials |
| Rest between blocks | 2 seconds |
| Counterbalancing | Latin square over difficulty |
| Foil constraint | Same-shape foils |
| Cross-block color constraint | No color repeat across blocks |

The manifest's timing parameters are:

| Phase/setting | Duration |
|---|---:|
| Center display | 2,500 ms |
| Blank interval | 2,000 ms |
| Choice display | 10,000 ms |
| Inter-trial interval | 2,000 ms |
| Gaze sample interval | 250 ms |

These are configuration values, not guarantees about end-to-end browser timing. Actual presentation and sampling can be affected by browser scheduling, device performance, webcam frame rate, and permissions. Record the software/configuration version with study data.

When changing trial counts, stimulus factors, or timings, update the manifest and the experiment logic together. Validate generated trial sequences before collecting participant data.

## TrialManager responsibilities

The JavaScript `TrialManager` owns participant-seeded randomization, block/trial progression, practice state, stimulus image lists, and gaze-processing state. The implementation initializes separate Kalman filter state for horizontal and vertical gaze coordinates, tracks a baseline head pose, retains a short history of recent gaze points for outlier handling, and records sampling timing.

The participant seed supports repeatable randomization. Preserve the seed and manifest version with each session if exact trial-order reconstruction is required.

## Data handling and privacy

Gaze records and derived outputs may be sensitive even when names are absent: participant codes, initials, timestamps, webcam-derived gaze coordinates, and behavioral responses can identify a person in combination. The README describes entering participant initials; initials are not anonymous identifiers. Use study-specific codes, keep any re-identification key separately under restricted access, and avoid collecting direct identifiers unless the approved protocol requires them.

The HTTPS server's `POST /api/save-experiment-data` endpoint expects a participant identifier and writes submitted JSON to `data/to_analyze/`. The analysis script copies its input and writes figures/reports under `./data/<input-file-stem>/`. Treat these directories and all derived outputs as sensitive study data; keep them outside public source control and use approved access-controlled storage. See [Data export and analysis workflow](data-export-analysis.md) for commands and output details.

Secure exported files, limit access, and follow the applicable consent, ethics-review, and retention requirements. A project description or code comment about IRB-conscious design is not evidence of institutional approval or legal compliance.

## Repository hygiene note

The current tracked `experimentalData/` directory contains a schema/example document, not a participant export directory. This does not establish that all historical commits or other locations are free of participant data; review the repository and Git history before public distribution. The current tree also includes a large tracked `node_modules/` directory and server log/PID artifacts. These should be handled as separate repository-maintenance cleanup.

## Related resources

- [Experiment source](https://github.com/mrhunsaker/GazeTracking/tree/main/StudentFolders/Experiment)
- [Trial manager](https://github.com/mrhunsaker/GazeTracking/blob/main/StudentFolders/Experiment/TrialManager.js)
- [Trial manifest](https://github.com/mrhunsaker/GazeTracking/blob/main/StudentFolders/Experiment/trial_manifest.json)
- [Analysis scripts](https://github.com/mrhunsaker/GazeTracking/tree/main/scripts/AnalysisScripts)


## Generating browser experiment stimuli

The repository intentionally does not track generated SVG stimuli: the root `.gitignore` excludes SVG files. Generate the stimulus set from the checked-in manifest before running the browser experiment:

```bash
npm run generate:stimuli
npm test
node StudentFolders/Experiment/sanity_check_shapes.js
```

The generator reads `StudentFolders/Experiment/trial_manifest.json` and writes target and foil files into `StudentFolders/Experiment/experiment-shapes/`. It creates one SVG for each configured shape, color, and unique ratio, using a consistent viewBox, a color fill, and a dark outline. The current manifest produces the complete target/foil combination set. The generated directory is local build output and remains ignored by Git; rerun the generator whenever the manifest's shape, color, or ratio values change.

The CI workflow generates these files in its ephemeral runner before validating file coverage and counterbalancing. A passing CI run therefore confirms the generator and manifest are mutually consistent; it does not mean the generated SVGs have been committed.
