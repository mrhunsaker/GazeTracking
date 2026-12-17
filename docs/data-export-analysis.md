# Data export and analysis workflow

This guide follows the current experiment server and analysis scripts. Use only synthetic or approved study data while testing the workflow.

## 1. Start the local HTTPS server

From the repository root, install the root Node dependencies and start the server:

```bash
npm install
npm run serve-with-api-https
```

The server listens on port 8000 by default. Open `https://localhost:8000`. If no certificate/key pair is available in the configured locations, the server generates an ephemeral self-signed localhost certificate; the browser may display a trust warning. For a stable local development setup, follow the certificate instructions in the repository README.

The server exposes `GET /api/health` and `POST /api/save-experiment-data`. The save endpoint expects a JSON body with a non-empty `participantId` and the experiment payload. It sanitizes the identifier for use in a filename and writes the JSON beneath `data/to_analyze/` in the server directory. The endpoint is intended for local workflow use; do not expose it to an untrusted network.

## 2. Understand the session export

The documented export is JSON. The checked-in [sample output description](../experimentalData/SampleJsonOutput.md) illustrates the broad structure without providing a participant record.

Common top-level and trial-level fields include:

| Field | Meaning |
|---|---|
| `trialData` | Trial-level records. |
| `trialNumber` | Trial sequence number. |
| `type` | Experiment/stimulus condition code. |
| `startTime`, `endTime` | Trial timestamps in milliseconds. |
| `positions` | Stimulus positions and target designation. |
| `gazeData` | Gaze samples, including screen coordinates and timing. |
| `timestamp` | Session-level timestamp. |
| `totalTrials` | Number of trials represented in the export. |

The exact fields can vary with the active experiment implementation. Validate the actual JSON against the analysis script before processing. Keep the manifest and software version with the study record so trial order and stimulus settings can be reconstructed.

## 3. Generate the analysis report

The primary plotting/report script accepts one positional JSON path. Its output is created under `./data/<input-file-stem>/` relative to the current working directory; if that directory already exists, a numbered sibling directory is selected.

Install the analysis dependencies declared in the repository's Python project configuration, activate that environment, and run:

```bash
python scripts/AnalysisScripts/AnalysisPlotting.py /secure/path/to/session.json
```

The script copies the input JSON into its output directory and generates plots and a Markdown report. Outputs include gaze scatter/trajectory visualizations, per-trial position and timing plots, a violin plot, and a report containing descriptive and inferential summaries. Treat both the copied JSON and all generated figures/reports as research data: plots can disclose individual behavior even when direct identifiers are absent.

## 4. Validate before interpreting

Before analysis:

1. Confirm the file is the expected session and is complete JSON.
2. Check that trial counts, trial numbers, condition codes, positions, and timestamps are plausible.
3. Check gaze coordinates for missing, non-finite, or out-of-screen values.
4. Confirm the target/foil labels and condition coding match the current manifest.
5. Record any exclusions and the rule used to apply them.
6. Inspect generated plots and report output for parsing errors or unexpected empty groups.

The analysis script is a project utility, not a validated clinical or scientific measurement pipeline. Confirm its calculations against known synthetic fixtures and an independent analysis before using results in a formal study. Browser scheduling, webcam quality, calibration, lighting, participant movement, and display geometry can all affect gaze estimates.

## 5. Protect identifiers and exports

The README's older workflow mentions participant initials. Initials are identifying information, not anonymous study codes. Use a protocol-approved random study code wherever possible, and store any re-identification key separately with restricted access.

The server's filename includes the submitted participant identifier. The save endpoint writes to `data/to_analyze/`; the plotting script writes copies, figures, and reports to `data/`. Keep these paths outside public source control and synchronize them only to approved encrypted storage. Apply consent, ethics-review, access, retention, and deletion requirements established by the study.

Do not put participant exports, webcam-derived data, identifiers, logs containing payloads, or generated analysis reports in Git commits, public issue attachments, or documentation examples. Removing a file from the latest commit does not remove it from earlier Git history.

## 6. Repository maintenance notes

The current repository tree includes a checked-in schema/example document under `experimentalData/`, rather than a checked-in participant export directory. It also contains a large tracked `node_modules/` tree and server log/PID artifacts. These are repository-hygiene issues separate from the experiment-data workflow. For future maintenance, keep dependency manifests and lockfiles under version control, ignore installed dependencies and runtime logs/PID files, and remove generated artifacts from Git history if they were committed unintentionally.
