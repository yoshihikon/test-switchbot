import { useState, useEffect } from 'react';
import { controlDevice } from '../services/switchbot';
import './ColorBulbModal.css';

function ColorBulbModal({ device, onClose }) {
  const [brightness, setBrightness] = useState(50);
  const [colorTemp, setColorTemp] = useState(50);
  const [selectedColor, setSelectedColor] = useState('#ffffff');
  const [isOn, setIsOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // 定義済みの色
  const presetColors = [
    { name: '白', value: '#ffffff', rgb: '255:255:255' },
    { name: '赤', value: '#ff0000', rgb: '255:0:0' },
    { name: '緑', value: '#00ff00', rgb: '0:255:0' },
    { name: '青', value: '#0000ff', rgb: '0:0:255' },
    { name: '黄', value: '#ffff00', rgb: '255:255:0' },
    { name: 'シアン', value: '#00ffff', rgb: '0:255:255' },
    { name: 'マゼンタ', value: '#ff00ff', rgb: '255:0:255' },
    { name: 'オレンジ', value: '#ff8800', rgb: '255:136:0' },
  ];

  const showMessage = (msg, duration = 3000) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), duration);
  };

  const handleCommand = async (command, parameter = 'default') => {
    setLoading(true);
    try {
      await controlDevice(device.deviceId, command, parameter);
      showMessage(`✓ ${command} 実行しました`);

      // 状態を更新
      if (command === 'turnOn') setIsOn(true);
      if (command === 'turnOff') setIsOn(false);
    } catch (error) {
      showMessage(`✗ エラー: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePower = async () => {
    await handleCommand(isOn ? 'turnOff' : 'turnOn');
  };

  const handleBrightnessChange = async (value) => {
    setBrightness(value);
  };

  const handleBrightnessSet = async () => {
    await handleCommand('setBrightness', brightness.toString());
  };

  const handleColorTempChange = async (value) => {
    setColorTemp(value);
  };

  const handleColorTempSet = async () => {
    await handleCommand('setColorTemperature', colorTemp.toString());
  };

  const handleColorChange = (colorValue, rgbValue) => {
    setSelectedColor(colorValue);
  };

  const handleColorSet = async (rgbValue) => {
    await handleCommand('setColor', rgbValue);
  };

  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? `${parseInt(result[1], 16)}:${parseInt(result[2], 16)}:${parseInt(result[3], 16)}`
      : '255:255:255';
  };

  const handleCustomColorSet = async () => {
    const rgbValue = hexToRgb(selectedColor);
    await handleCommand('setColor', rgbValue);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>💡 {device.deviceName}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        {message && (
          <div className="message-bar">{message}</div>
        )}

        <div className="modal-body">
          {/* 電源制御 */}
          <section className="control-section">
            <h3>電源</h3>
            <div className="power-control">
              <button
                className={`power-btn ${isOn ? 'on' : 'off'}`}
                onClick={handleTogglePower}
                disabled={loading}
              >
                {isOn ? '🌟 ON' : '⚫ OFF'}
              </button>
            </div>
          </section>

          {/* 明るさ調整 */}
          <section className="control-section">
            <h3>明るさ: {brightness}%</h3>
            <div className="slider-control">
              <input
                type="range"
                min="1"
                max="100"
                value={brightness}
                onChange={(e) => handleBrightnessChange(Number(e.target.value))}
                className="slider"
                disabled={loading}
              />
              <button
                className="apply-btn"
                onClick={handleBrightnessSet}
                disabled={loading}
              >
                適用
              </button>
            </div>
          </section>

          {/* 色温度調整 */}
          <section className="control-section">
            <h3>色温度: {colorTemp}</h3>
            <div className="slider-control">
              <input
                type="range"
                min="2700"
                max="6500"
                value={colorTemp}
                onChange={(e) => handleColorTempChange(Number(e.target.value))}
                className="slider"
                disabled={loading}
              />
              <button
                className="apply-btn"
                onClick={handleColorTempSet}
                disabled={loading}
              >
                適用
              </button>
            </div>
          </section>

          {/* プリセット色 */}
          <section className="control-section">
            <h3>プリセット色</h3>
            <div className="color-presets">
              {presetColors.map((color) => (
                <button
                  key={color.name}
                  className="color-preset-btn"
                  style={{ backgroundColor: color.value }}
                  onClick={() => handleColorSet(color.rgb)}
                  disabled={loading}
                  title={color.name}
                />
              ))}
            </div>
          </section>

          {/* カスタム色 */}
          <section className="control-section">
            <h3>カスタム色</h3>
            <div className="custom-color-control">
              <input
                type="color"
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="color-picker"
                disabled={loading}
              />
              <span className="color-value">{selectedColor}</span>
              <button
                className="apply-btn"
                onClick={handleCustomColorSet}
                disabled={loading}
              >
                適用
              </button>
            </div>
          </section>
        </div>

        <div className="modal-footer">
          <button className="close-btn" onClick={onClose}>
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}

export default ColorBulbModal;
