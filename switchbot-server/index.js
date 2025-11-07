const express = require('express');
const cors = require('cors');
const CryptoJS = require('crypto-js');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// CORS設定
app.use(cors());
app.use(express.json());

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
  const nonce = require('crypto').randomUUID();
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
 * デバイスリスト取得API
 */
app.get('/api/devices', async (req, res) => {
  try {
    const token = process.env.SWITCHBOT_TOKEN;
    const secret = process.env.SWITCHBOT_SECRET;

    if (!token || !secret) {
      return res.status(500).json({
        error: 'APIトークンとシークレットが設定されていません。.envファイルを確認してください。'
      });
    }

    const headers = generateHeaders(token, secret);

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

    res.json(data.body);
  } catch (error) {
    console.error('デバイスリスト取得エラー:', error);
    res.status(500).json({
      error: error.message || 'デバイスリストの取得に失敗しました'
    });
  }
});

/**
 * デバイス制御API
 */
app.post('/api/devices/:deviceId/commands', async (req, res) => {
  try {
    const token = process.env.SWITCHBOT_TOKEN;
    const secret = process.env.SWITCHBOT_SECRET;
    const { deviceId } = req.params;
    const { command, parameter, commandType } = req.body;

    if (!token || !secret) {
      return res.status(500).json({
        error: 'APIトークンとシークレットが設定されていません。.envファイルを確認してください。'
      });
    }

    if (!command) {
      return res.status(400).json({
        error: 'commandパラメータが必要です'
      });
    }

    const headers = generateHeaders(token, secret);

    const requestBody = {
      command: command,
      parameter: parameter || 'default',
      commandType: commandType || 'command'
    };

    const response = await fetch(`${API_BASE_URL}/devices/${deviceId}/commands`, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`API呼び出しエラー: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    if (data.statusCode !== 100) {
      throw new Error(`API エラー: ${data.message || 'Unknown error'}`);
    }

    res.json(data);
  } catch (error) {
    console.error('デバイス制御エラー:', error);
    res.status(500).json({
      error: error.message || 'デバイスの制御に失敗しました'
    });
  }
});

/**
 * ヘルスチェック
 */
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`SwitchBot APIサーバーがポート${PORT}で起動しました`);
  console.log(`http://localhost:${PORT}`);
});
