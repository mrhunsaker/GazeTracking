# Experiment design and trial processing

The browser experiment is implemented under `StudentFolders/Experiment/`. The main trial controller is `TrialManager.js`, and the stimulus/trial parameters are described by `trial_manifest.json`.

## Manifest structure

The checked-in manifest defines:

- stimulus shape labels (including circle, square, triangle, and polygons);
- color categories with light/dark variants;
- easy and hard difficulty levels;
- an optional practice block;
- four experimental blocks with ten trials per block;
- a two-second rest between blocks;
- Latin-square counterbalancing of the difficulty factor;
- target/foil constraints, including same-shape foils and color non-repetition across blocks;
- center, blank, choice, inter-trial, and sampling intervals.

The manifest is the authoritative configuration for trial generation. When changing trial count or stimulus factors, update the manifest and the experiment logic together, then run the experiment's unit/sanity checks.

## TrialManager responsibilities

The JavaScript `TrialManager` owns participant-seeded randomization, block/trial progression, practice state, stimulus image lists, and gaze processing state. The implementation initializes separate Kalman filter state for horizontal and vertical gaze coordinates, tracks a baseline head pose, retains a short history of recent gaze points for outlier handling, and records sampling timing.

The participant seed is used to make randomization repeatable. Preserve the seed and manifest version with each session if exact trial-order reconstruction is required.

## Data and privacy

Gaze records and derived outputs may be sensitive even when names are not present: participant codes, timestamps, webcam-derived gaze coordinates, and behavioral responses can be identifying in combination. Store exports in an access-controlled location, remove identifying data before sharing, and follow the applicable consent, ethics, and retention requirements.

**Repository hygiene note:** the repository contains directories named for completed and raw experiment exports. Do not assume all tracked data are synthetic. Review and remove or de-identify any real participant data before public distribution; deleting a file from the latest commit does not remove it from Git history.

## Related resources

- [Experiment source](https://github.com/mrhunsaker/GazeTracking/tree/main/StudentFolders/Experiment)
- [Trial manager](https://github.com/mrhunsaker/GazeTracking/blob/main/StudentFolders/Experiment/TrialManager.js)
- [Trial manifest](https://github.com/mrhunsaker/GazeTracking/blob/main/StudentFolders/Experiment/trial_manifest.json)
- [Analysis scripts](https://github.com/mrhunsaker/GazeTracking/tree/main/scripts/AnalysisScripts)