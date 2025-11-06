import CryptoJS from 'crypto-js';

const API_BASE_URL = 'https://api.switch-bot.com/v1.1';

/**
 * SwitchBot API認証用の署名を生成
 */
function generateSignature(token, secret, nonce, timestamp) {
  const data = token + timestamp + nonce;
  const signature = CryptoJS.HmacSHA256(data, secret);
  return CryptoJS.enc.Base64.stringify(signature);
}

/**
 * SwitchBot APIリクエスト用のヘッダーを生成
 */
function generateHeaders(token, secret) {
  const nonce = crypto.randomUUID();
  const timestamp = Date.now().toString();
  const sign = generateSignature(token, secret, nonce, timestamp);

  return {
    'Authorization': token,
    'Content-Type': 'application/json',
    't': timestamp,
    'sign': sign,
    'nonce': nonce
  };
}

/**
 * デバイスリストを取得
 */
export async function getDevices() {
  const token = import.meta.env.VITE_SWITCHBOT_TOKEN;
  const secret = import.meta.env.VITE_SWITCHBOT_SECRET;

  if (!token || !secret) {
    throw new Error('APIトークンとシークレットが設定されていません。.envファイルを確認してください。');
  }

  const headers = generateHeaders(token, secret);

  try {
    const response = await fetch(`${API_BASE_URL}/devices`, {
      method: 'GET',
      headers: headers
    });

    if (!response.ok) {
      throw new Error(`API呼び出しエラー: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    if (data.statusCode !== 100) {
      throw new Error(`API エラー: ${data.message || 'Unknown error'}`);
    }

    return data.body;
  } catch (error) {
    console.error('デバイスリスト取得エラー:', error);
    throw error;
  }
}
