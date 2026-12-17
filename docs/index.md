# GazeTracking Experiment

A browser-based gaze-tracking experiment platform with a Node/Express HTTPS server and WebGazer.js-based eye tracking. The project emphasizes deterministic stimulus selection, calibration checks, local data export, and collection of both raw and processed gaze information.

[Source repository](https://github.com/mrhunsaker/GazeTracking) · [Issues](https://github.com/mrhunsaker/GazeTracking/issues)

## Capabilities

The README describes several enhancements around the WebGazer.js runtime:

- Kalman filtering to smooth gaze estimates;
- head-pose compensation to reduce sensitivity to head movement;
- outlier detection to reject implausible gaze positions;
- adaptive sampling rates (approximately 30–60 frames per second);
- calibration validation and refinement when accuracy is low;
- periodic recalibration to reduce drift over longer sessions.

Stimulus categories include shapes, colors, abstract images, and pictures. A manifest-driven design and participant-seeded pseudo-random number generator are used to make trial ordering reproducible. On completion, data are exported locally as JSON with raw and compensated gaze coordinates and head-pose metadata; optional CSV aggregation is also described.

## Requirements

- A modern browser with WebRTC support (for example, current Chrome, Firefox, or Edge).
- A webcam and permission to use it.
- Node.js and npm for the local HTTPS server/API.
- HTTPS and a valid local certificate setup, because browser webcam access requires a secure context (localhost is treated specially by modern browsers).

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

On Windows, use the supplied `runexperiment.ps1` PowerShell script or `runexperiment.bat` from Command Prompt. If PowerShell blocks script execution, follow the execution-policy guidance in the repository README rather than permanently weakening system policy.

## Participant workflow

1. Enter the participant identifier requested by the experiment (the README describes initials).
2. Select a stimulus category and trial count.
3. Complete the calibration procedure and review its quality validation.
4. Complete the stimulus trials while maintaining the webcam's view of the participant.
5. Allow the experiment's periodic recalibration to run.
6. Save the JSON data export at the end of the session.

The README describes automatic calibration refinement when initial accuracy is below 75% and recalibration every 10 trials. Verify these settings against the current experiment configuration before collecting formal data.

## Data handling and research practice

The project describes an IRB-conscious design that avoids collecting personally identifying information and uses reproducible randomization. Researchers must still obtain appropriate approvals, explain webcam use, secure exported data, and follow their institution's retention and consent requirements. Inspect the JSON schema and local storage behavior before deploying with participants.

For SSL setup, browser troubleshooting, and stimulus generation, consult the full [repository README](https://github.com/mrhunsaker/GazeTracking/blob/main/README.md).

## Experiment implementation

- [Experiment design and trial processing](experiment-design.md)
- [Trial manager source](https://github.com/mrhunsaker/GazeTracking/blob/main/StudentFolders/Experiment/TrialManager.js)
- [Trial manifest](https://github.com/mrhunsaker/GazeTracking/blob/main/StudentFolders/Experiment/trial_manifest.json)
