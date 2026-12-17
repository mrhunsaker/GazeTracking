# GazeTracking Experiment

A browser-based gaze-tracking experiment platform with a Node/Express HTTPS server and WebGazer.js-based eye tracking. The project includes calibration, stimulus presentation, gaze processing, and local JSON export.

[Source repository](https://github.com/mrhunsaker/GazeTracking) · [Issues](https://github.com/mrhunsaker/GazeTracking/issues)

## Capabilities

- Browser-based experiment delivery with webcam-based gaze estimation.
- Manifest-driven trial/stimulus configuration and participant-seeded randomization.
- Gaze filtering, calibration feedback, and head-pose-related processing.
- Local JSON export and Python analysis/report generation.

These are implementation features, not a substitute for validating measurement accuracy in the actual browser, webcam, and lighting conditions used in a study.

## Requirements

- A modern browser with webcam/WebRTC support.
- A webcam and permission to use it.
- Node.js and npm for the local HTTPS server/API.
- HTTPS and a valid local certificate setup; modern browsers require a secure context for webcam access (localhost is treated specially).
- Python and the analysis dependencies declared in the repository's Python project configuration for report generation.

## Run the experiment

From the repository root:

```bash
npm install
npm run serve-with-api-https
```

Open `https://localhost:8000`. The server uses a configured certificate/key pair when available and otherwise generates a temporary self-signed localhost certificate. Follow the README for the separate experiment launcher scripts and browser/certificate troubleshooting.

## Participant workflow

1. Configure the study and confirm the current trial manifest.
2. Use a protocol-approved study code rather than initials.
3. Confirm informed consent and webcam permission before starting.
4. Complete calibration and inspect the quality feedback.
5. Complete practice and experimental trials.
6. Save the session export to an access-controlled location.
7. Verify the export and record the manifest/software version for reproducibility.

## Documentation

- [Experiment design and trial processing](experiment-design.md)
- [Data export and analysis workflow](data-export-analysis.md)
- [Local documentation preview](local-preview.md)
- [Trial manager source](https://github.com/mrhunsaker/GazeTracking/blob/main/StudentFolders/Experiment/TrialManager.js)
- [Trial manifest](https://github.com/mrhunsaker/GazeTracking/blob/main/StudentFolders/Experiment/trial_manifest.json)
- [Analysis scripts](https://github.com/mrhunsaker/GazeTracking/tree/main/scripts/AnalysisScripts)

## Research data governance

Gaze coordinates, webcam-derived measurements, participant identifiers, timestamps, and behavioral responses may be personal or sensitive data. Initials are identifying information. Use approved consent and ethics procedures, restrict access to exports and derived reports, maintain a separate protected re-identification key if needed, and apply institutional retention/deletion rules. An IRB-conscious design description is not evidence of IRB approval or regulatory compliance.

The current tracked experiment-data folder contains a schema/example document, not a participant export directory. The repository nevertheless contains a large tracked dependency tree and runtime log/PID artifacts; see the [data export and analysis workflow](data-export-analysis.md) for repository-maintenance cautions.
