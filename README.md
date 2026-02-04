# Radar Data Simulator

Electron desktop app to simulate live radar device telemetry and stream to API for testing.

## Setup
```bash
npm install
```

## Run
```bash
npm start
```

## Usage

1. **Configure** - Set API endpoint (default: `http://localhost:8000/parse/stream`)
2. **Set Device ID** - Enter device identifier (e.g., RADAR_01)
3. **Choose Mode**:
   - Single Device: Streams one device at interval
   - Batch: Streams multiple devices simultaneously
4. **Preview** - Click "Preview Data" to see generated format
5. **Start** - Click "Start Streaming" to begin sending data
6. **Stop** - Click "Stop Streaming" to halt

## Configuration Persists

Settings automatically save to localStorage between sessions.

## Data Format

Follows specification from `SVR_SimDevGuide.pdf`:
- Timestamp, Device ID, Firmware, velocities (8m/s, 0.2m/s), amplitudes, PASS/FAIL status
- Example: `Friday, March 24, 2023 10:00:00 AM,RADAR_01,Firmware,2.1,8m/s outbound,08.19,...,PASS`