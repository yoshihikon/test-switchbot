import { useState, useEffect } from 'react';
import { getDevices } from '../services/switchbot';
import ColorBulbModal from './ColorBulbModal';
import './DeviceList.css';

function DeviceList() {
  const [devices, setDevices] = useState([]);
  const [infraredDevices, setInfraredDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDevice, setSelectedDevice] = useState(null);

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getDevices();
      setDevices(data.deviceList || []);
      setInfraredDevices(data.infraredRemoteList || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeviceClick = (device) => {
    // Color Bulbの場合のみモーダルを表示
    if (device.deviceType === 'Color Bulb') {
      setSelectedDevice(device);
    }
  };

  const handleCloseModal = () => {
    setSelectedDevice(null);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>デバイスリストを読み込み中...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h2>エラーが発生しました</h2>
        <p>{error}</p>
        <button onClick={loadDevices}>再試行</button>
      </div>
    );
  }

  return (
    <div className="device-list-container">
      <div className="header">
        <h1>SwitchBot デバイス一覧</h1>
        <button onClick={loadDevices} className="refresh-btn">
          🔄 更新
        </button>
      </div>

      {/* 物理デバイス */}
      <section className="device-section">
        <h2>物理デバイス ({devices.length})</h2>
        {devices.length === 0 ? (
          <p className="no-devices">デバイスが見つかりませんでした</p>
        ) : (
          <div className="device-grid">
            {devices.map((device) => (
              <div
                key={device.deviceId}
                className={`device-card ${device.deviceType === 'Color Bulb' ? 'clickable' : ''}`}
                onClick={() => handleDeviceClick(device)}
              >
                <div className="device-icon">
                  {getDeviceIcon(device.deviceType)}
                </div>
                <div className="device-info">
                  <h3>{device.deviceName}</h3>
                  <div className="device-details">
                    <p><strong>タイプ:</strong> {device.deviceType}</p>
                    <p><strong>ID:</strong> {device.deviceId}</p>
                    {device.hubDeviceId && (
                      <p><strong>ハブID:</strong> {device.hubDeviceId}</p>
                    )}
                    {device.enableCloudService !== undefined && (
                      <p>
                        <strong>クラウド:</strong>{' '}
                        <span className={device.enableCloudService ? 'status-enabled' : 'status-disabled'}>
                          {device.enableCloudService ? '有効' : '無効'}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
                {device.deviceType === 'Color Bulb' && (
                  <div className="control-badge">🎨 制御可能</div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 赤外線リモート */}
      <section className="device-section">
        <h2>赤外線リモートデバイス ({infraredDevices.length})</h2>
        {infraredDevices.length === 0 ? (
          <p className="no-devices">赤外線リモートデバイスが見つかりませんでした</p>
        ) : (
          <div className="device-grid">
            {infraredDevices.map((device) => (
              <div key={device.deviceId} className="device-card infrared">
                <div className="device-icon">
                  {getDeviceIcon(device.remoteType)}
                </div>
                <div className="device-info">
                  <h3>{device.deviceName}</h3>
                  <div className="device-details">
                    <p><strong>タイプ:</strong> {device.remoteType}</p>
                    <p><strong>ID:</strong> {device.deviceId}</p>
                    {device.hubDeviceId && (
                      <p><strong>ハブID:</strong> {device.hubDeviceId}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* モーダル */}
      {selectedDevice && (
        <ColorBulbModal device={selectedDevice} onClose={handleCloseModal} />
      )}
    </div>
  );
}

// デバイスタイプに応じたアイコンを返す
function getDeviceIcon(type) {
  const icons = {
    'Hub': '🏠',
    'Hub Plus': '🏠',
    'Hub Mini': '🏠',
    'Bot': '🤖',
    'Curtain': '🪟',
    'Plug': '🔌',
    'Meter': '🌡️',
    'Humidifier': '💧',
    'Smart Fan': '🌀',
    'Color Bulb': '💡',
    'Air Conditioner': '❄️',
    'TV': '📺',
    'Light': '💡',
    'IPTV': '📺',
    'DVD': '📀',
    'Fan': '🌀',
    'Projector': '📽️',
    'Camera': '📷',
    'Air Purifier': '🌬️',
    'Speaker': '🔊',
    'Water Heater': '♨️',
    'Vacuum Cleaner': '🧹',
    'Others': '📱'
  };

  return icons[type] || '🔧';
}

export default DeviceList;
