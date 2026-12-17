# GazeTracking Experiment

A browser-based gaze-tracking experiment platform with a Node/Express HTTPS server and WebGazer.js-based eye tracking. The project includes calibration, stimulus presentation, gaze processing, and local data export.

[Source repository](https://github.com/mrhunsaker/GazeTracking) · [Issues](https://github.com/mrhunsaker/GazeTracking/issues)

> **Participant privacy review required:** the documented workflow asks for participant initials, and tracked experiment-export directories may contain gaze records, timestamps, or participant-linked files. Initials are identifying information. Review the repository and Git history before public distribution; use coded identifiers and restricted storage for study exports.

## Capabilities

The README describes:

- Kalman filtering to smooth gaze estimates;
- head-pose compensation;
- outlier detection for implausible gaze positions;
- calibration validation and periodic recalibration;
- manifest-driven stimulus/trial configuration and seeded randomization;
- local JSON export of raw and processed gaze information, with optional CSV aggregation.

These are implementation features, not a substitute for validating measurement accuracy in the actual browser, webcam, and lighting conditions used for a study.

## Requirements

- A modern browser with webcam/WebRTC support.
- A webcam and permission to use it.
- Node.js and npm for the local HTTPS server/API.
- HTTPS and a valid local certificate setup; modern browsers require a secure context for webcam access (localhost is treated specially).

## Run the experiment

On macOS or Linux, the repository documents:

```bash
chmod +x runexperiment.sh
./runexperiment.sh
```

To install server dependencies and run the HTTPS Express server from the repository root:

```bash
npm install
npm run serve-with-api-https
```

The server is documented at `https://localhost:8000`.

On Windows, use the supplied `runexperiment.ps1` or `runexperiment.bat` script. Follow the repository README for certificate and browser troubleshooting.

## Participant workflow

1. Configure the study and confirm the current trial manifest.
2. Use a study-specific participant code rather than initials where the protocol permits.
3. Confirm informed consent and webcam permission before starting.
4. Complete calibration and inspect the quality feedback.
5. Complete the practice and experimental trials.
6. Save the session export to an access-controlled location.
7. Verify the export and record the manifest/software version for reproducibility.

The README describes calibration refinement when initial accuracy is below 75% and recalibration every 10 trials. Verify these behaviors against the current code/configuration before formal data collection.

## Experiment implementation

- [Experiment design and trial processing](experiment-design.md)
- [Trial manager source](https://github.com/mrhunsaker/GazeTracking/blob/main/StudentFolders/Experiment/TrialManager.js)
- [Trial manifest](https://github.com/mrhunsaker/GazeTracking/blob/main/StudentFolders/Experiment/trial_manifest.json)
- [Analysis scripts](https://github.com/mrhunsaker/GazeTracking/tree/main/scripts/AnalysisScripts)

## Research data governance

Gaze coordinates, webcam-derived measurements, participant identifiers, timestamps, and behavioral responses may be personal or sensitive data. Use approved consent and ethics procedures, restrict access to exports, maintain a separate protected re-identification key if needed, and apply institutional retention/deletion rules. An IRB-conscious design description is not evidence of IRB approval or regulatory compliance.
