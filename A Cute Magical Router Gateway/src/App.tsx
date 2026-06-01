import React, { useState } from 'react';
import './App.css';

const App: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('Device');
  const [flag, setFlag] = useState('Loading...');

  const tabs = [
    'Device',
    'Broadband',
    'Home Network',
    'Firewall',
    'Diagnostics',
    'Settings',
    'Logs',
  ];

  const getCurrentDateTime = () => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    };
    return now.toLocaleString('en-US', options).replace(',', '');
  };

  const calculateUptime = (lastRestart: string) => {
    const lastRestartDate = new Date(lastRestart);
    const now = new Date();
    const diff = now.getTime() - lastRestartDate.getTime();

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    return `${days} days, ${hours} hours`;
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Device':
        const lastRestart = '12/31/1969 05:00 PM';
        return (
          <div>
            <h2>Device Information</h2>
            <p>Model: ACM Router 614</p>
            <p>Firmware Version: 1.2.7</p>
            <p>Uptime: {calculateUptime(lastRestart)}</p>
            <p>MAC Address: 00:1A:2B:3C:4D:5E</p>
            <p>Serial Number: EC451-3Y25R</p> {/* EC DSA - CYBER */}
            <p>Temperature: 69°F</p>
            <p>Power Consumption: 15W</p>
            <p>Connected Antennas: 4</p>
            <p>Signal Strength: Excellent</p>
            <p>Last Restart: {lastRestart}</p>
          </div>
        );
      case 'Broadband':
        return (
          <div>
            <h2>Broadband Status</h2>
            <p>Connection: Active</p>
            <p>Download Speed: 5.677 Gbps</p>
            <p>Upload Speed: 21 Mbps</p>
            <p>ISP: redStar</p>
            <p>IP Address: 203.0.113.1</p>
            <p>Gateway: 203.0.113.254</p>
            <p>DNS Servers: 8.8.8.8, 8.8.4.4</p>
            <p>Data Usage (Today): 5.2 TB</p>
            <p>Data Usage (This Month): 120.5 TB</p>
            <p>Comment from ISP: Been downloading a lot of linux ISOs, eh?</p>
            <p>Plan: Unlimited</p>
          </div>
        );
      case 'Home Network':
        return (
          <div>
            <h2>Home Network</h2>
            <ul>
              <li>Device A - 192.168.0.2 - Online</li>
              <li>Device B - 192.168.0.3 - Online</li>
              <li>Device C - 192.168.0.4 - Offline</li>
              <li>Device D - 192.168.0.5 - Online</li>
              <li>Device E - 192.168.0.6 - Online</li>
            </ul>
            <p>Total Devices: 5</p>
            <p>Active Connections: 4</p>
            <p>WiFi Band: Dual (2.4 GHz & 5 GHz)</p>
            <p>Guest Network: Disabled</p>
            <p>Parental Controls: Active</p>
          </div>
        );
      case 'Firewall':
        return (
          <div>
            <h2>Firewall Settings</h2>
            <p>Status: Enabled</p>
            <p>Blocked Attempts: 34</p>
            <p>Last Blocked IP: 142.250.217.142</p>
            <p>Rules Configured: 12</p>
            <p>Intrusion Detection: Active</p>
            <p>Last Update: 05/28/2026 06:30 PM</p>
            <p>Custom Rules: 5</p>
          </div>
        );
      case 'Diagnostics':
        return (
          <div>
            <h2>Diagnostics</h2>
            <p>Ping Test: Success</p>
            <p>Traceroute: Completed</p>
            <p>Signal Strength: Excellent</p>
            <p>Packet Loss: NaN</p>
            <p>Latency: 15ms</p>
            <p>Last Diagnostic Run: 05/09/2026 09:48 AM</p>
            <p>Issues Detected: None</p>
          </div>
        );
      case 'Settings':
        return (
          <div>
            <h2>Settings</h2>
            <p>WiFi: Enabled</p>
            <p>SSID: PiCKm3p15_53cur3</p>
            <p>Password: ********</p>
            <p>Guest Network: Disabled</p>
            <p>Parental Controls: Active</p>
            <p>QoS: Enabled</p>
            <p>Time Zone: UTC-8</p>
            <p>Auto-Update: Enabled</p>
          </div>
        );
      case 'Logs':
        return (
          <div>
            <h2>System Logs</h2>
            <p>{getCurrentDateTime()} - Web portal accessed<br /><code>{flag}</code></p>
            <p>05/29/2026 08:15 AM - System rebooted</p>
            <p>05/28/2026 09:45 PM - New device connected</p>
            <p>05/28/2026 06:30 PM - Firmware updated</p>
            <p>05/27/2026 02:10 PM - Firewall rule added</p>
            <p>05/26/2026 10:50 AM - Diagnostics completed</p>
            <p>05/25/2026 04:20 PM - Broadband connection restored</p>
            <p>05/24/2026 08:45 AM - Router temperature warning</p>
          </div>
        );
      default:
        return null;
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const response = await fetch('/validate-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success) {
        setIsLoggedIn(true);
        try {
          const flagResponse = await fetch('/flag');
          const flagData = await flagResponse.json();
          setFlag(flagData.flag);
        } catch (e) {
          setFlag('Failed to fetch flag');
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while validating the login.');
    }
  };

  if (isLoggedIn) {
    return (
      <div className="tabs-container">
        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`tab-button ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="tab-content">
          {renderTabContent()}
        </div>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <img src="/THEMCTF.svg" alt="THEMCTF Icon" className="login-icon" />
        <h1 className="login-title">
          <span className="login-title-large">A Cute Magical</span>
          <span className="login-title-small">Router Login</span>
        </h1>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="login-button">Login</button>
        </form>
      </div>
    </div>
  );
};

export default App;
