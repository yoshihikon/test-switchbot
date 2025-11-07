// バックエンドサーバーのURL（環境変数から取得、デフォルトはlocalhost:3001）
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * デバイスリストを取得
 * バックエンドサーバー経由でSwitchBot APIを呼び出す
 */
export async function getDevices() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/devices`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `API呼び出しエラー: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('デバイスリスト取得エラー:', error);
    throw error;
  }
}

/**
 * デバイスを制御
 * @param {string} deviceId - デバイスID
 * @param {string} command - コマンド（turnOn, turnOff, setBrightness, setColorなど）
 * @param {string|number} parameter - コマンドのパラメータ
 * @param {string} commandType - コマンドタイプ（デフォルト: 'command'）
 */
export async function controlDevice(deviceId, command, parameter = 'default', commandType = 'command') {
  try {
    const response = await fetch(`${API_BASE_URL}/api/devices/${deviceId}/commands`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        command,
        parameter,
        commandType
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `API呼び出しエラー: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('デバイス制御エラー:', error);
    throw error;
  }
}
