let simulator = new RadarSimulator();
let streamingInterval = null;
let eventCount = 0;

// UI Elements
const apiUrlInput = document.getElementById('apiUrl');
const deviceIdInput = document.getElementById('deviceId');
const intervalInput = document.getElementById('interval');
const failRateInput = document.getElementById('failRate');
const modeSelect = document.getElementById('mode');
const numDevicesInput = document.getElementById('numDevices');
const batchConfig = document.getElementById('batchConfig');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const previewBtn = document.getElementById('preview-btn');
const statusDiv = document.getElementById('status');
const previewDiv = document.getElementById('preview');

// Show/hide batch config
modeSelect.addEventListener('change', () => {
  batchConfig.style.display = modeSelect.value === 'batch' ? 'flex' : 'none';
});

// Preview data
previewBtn.addEventListener('click', () => {
  const mode = modeSelect.value;
  const failRate = parseInt(failRateInput.value);
  
  if (mode === 'single') {
    const line = simulator.generateLine(deviceIdInput.value, failRate);
    previewDiv.textContent = line;
  } else {
    const numDevices = parseInt(numDevicesInput.value);
    const deviceIds = Array.from({length: numDevices}, (_, i) => `RADAR_${String(i + 1).padStart(2, '0')}`);
    const lines = simulator.generateBatch(deviceIds, failRate);
    previewDiv.textContent = lines.join('\n\n');
  }
});

// Start streaming
startBtn.addEventListener('click', () => {
  eventCount = 0;
  startBtn.disabled = true;
  stopBtn.disabled = false;
  
  const interval = parseInt(intervalInput.value) * 1000;
  
  addStatus('Starting streaming...');
  sendData(); // Send immediately
  
  streamingInterval = setInterval(() => {
    sendData();
  }, interval);
});

// Stop streaming
stopBtn.addEventListener('click', () => {
  if (streamingInterval) {
    clearInterval(streamingInterval);
    streamingInterval = null;
  }
  startBtn.disabled = false;
  stopBtn.disabled = true;
  addStatus('Streaming stopped.');
});

// Send data to API
async function sendData() {
  const apiUrl = apiUrlInput.value;
  const mode = modeSelect.value;
  const failRate = parseInt(failRateInput.value);
  
  let lines;
  
  if (mode === 'single') {
    lines = [simulator.generateLine(deviceIdInput.value, failRate)];
  } else {
    const numDevices = parseInt(numDevicesInput.value);
    const deviceIds = Array.from({length: numDevices}, (_, i) => `RADAR_${String(i + 1).padStart(2, '0')}`);
    lines = simulator.generateBatch(deviceIds, failRate);
  }
  
  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ lines })
    });
    
    const data = await response.json();
    eventCount++;
    
    addStatus(`✓ Event ${eventCount}: ${data.message} (Inserted: ${data.inserted_measurements}, Duplicates: ${data.duplicates})`);
  } catch (error) {
    addStatus(`✗ Error: ${error.message}`);
  }
}

// Add status message
function addStatus(message) {
  const timestamp = new Date().toLocaleTimeString();
  statusDiv.innerHTML = `[${timestamp}] ${message}<br>` + statusDiv.innerHTML;
}

// Load saved config
window.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('radarConfig');
  if (saved) {
    const config = JSON.parse(saved);
    apiUrlInput.value = config.apiUrl || apiUrlInput.value;
    deviceIdInput.value = config.deviceId || deviceIdInput.value;
    intervalInput.value = config.interval || intervalInput.value;
    failRateInput.value = config.failRate || failRateInput.value;
  }
});

// Save config on change
[apiUrlInput, deviceIdInput, intervalInput, failRateInput].forEach(input => {
  input.addEventListener('change', () => {
    localStorage.setItem('radarConfig', JSON.stringify({
      apiUrl: apiUrlInput.value,
      deviceId: deviceIdInput.value,
      interval: intervalInput.value,
      failRate: failRateInput.value
    }));
  });
});