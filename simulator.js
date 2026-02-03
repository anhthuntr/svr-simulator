class RadarSimulator {
    constructor() {
      this.firmware = "2.1";
    }
  
    // Generate random velocity with slight variation
    randomVelocity(base, variance) {
      const value = base + (Math.random() - 0.5) * variance;
      return value.toFixed(2).padStart(5, '0');
    }
  
    // Generate random amplitude
    randomAmplitude(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
  
    // Format timestamp
    formatTimestamp(date) {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];
      
      const dayName = days[date.getDay()];
      const monthName = months[date.getMonth()];
      const day = date.getDate();
      const year = date.getFullYear();
      
      let hours = date.getHours();
      const minutes = date.getMinutes().toString().padStart(2, '0');
      const seconds = date.getSeconds().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      
      hours = hours % 12;
      hours = hours ? hours : 12;
      hours = hours.toString().padStart(2, '0');
      
      return `${dayName}, ${monthName} ${day}, ${year} ${hours}:${minutes}:${seconds} ${ampm}`;
    }
  
    // Generate a single data line
    generateLine(deviceId, failRate = 10) {
      const timestamp = this.formatTimestamp(new Date());
      const status = Math.random() * 100 < failRate ? 'FAIL' : 'PASS';
      
      // Generate velocities with realistic variation
      const vel8mOut = this.randomVelocity(8.5, 2.0);
      const vel8mIn = this.randomVelocity(8.5, 2.0);
      const vel02mOut = this.randomVelocity(0.20, 0.05);
      const vel02mIn = this.randomVelocity(0.20, 0.05);
      const vel02mOpp = '..';
      
      // Generate amplitudes
      const amp8mOut = this.randomAmplitude(3, 6);
      const amp8mIn = this.randomAmplitude(3, 6);
      const amp02mOut = this.randomAmplitude(5, 7);
      const amp02mIn = this.randomAmplitude(5, 7);
      const amp02mOpp = this.randomAmplitude(1, 2);
      
      const line = `${timestamp},${deviceId},Firmware,${this.firmware},` +
        `8m/s outbound,${vel8mOut},8m/s out_Amplitude,${amp8mOut},` +
        `0.2m/s outbound,${vel02mOut},0.2m/s out_Amplitude,${amp02mOut},` +
        `0.2m/s opposite direction,${vel02mOpp},0.2m/s opp_Amplitude,${amp02mOpp},` +
        `0.2m/s inbound,${vel02mIn},0.2m/s in_Amplitude,${amp02mIn},` +
        `8m/s inbound,${vel8mIn},8m/s in_Amplitude,${amp8mIn},` +
        `${status}`;
      
      return line;
    }
  
    // Generate multiple lines for batch mode
    generateBatch(deviceIds, failRate = 10) {
      return deviceIds.map(id => this.generateLine(id, failRate));
    }
  }