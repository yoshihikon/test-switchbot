# SwitchBot API サーバー（バックエンド）

SwitchBot APIを呼び出すためのExpressベースのバックエンドサーバーです。

## 概要

このサーバーは、フロントエンドアプリケーション（`../switchbot-app`）からのリクエストを受け取り、SwitchBot APIに対して認証付きリクエストを行います。

CORS制約により、ブラウザから直接SwitchBot APIを呼び出すことができないため、このプロキシサーバーが必要です。

## 機能

- SwitchBot API v1.1の認証（HMAC-SHA256署名）
- デバイスリスト取得エンドポイント
- CORS対応

## セットアップ

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. SwitchBot APIトークンの取得

1. SwitchBotアプリを開く
2. プロフィール > 設定 > アプリバージョン（10回タップして開発者モードを有効化）
3. 開発者向けオプションを開く
4. トークンとシークレットを取得

詳細: [SwitchBot API Documentation](https://github.com/OpenWonderLabs/SwitchBotAPI)

### 3. 環境変数の設定

`.env.example`をコピーして`.env`ファイルを作成し、取得したトークンとシークレットを設定します。

```bash
cp .env.example .env
```

`.env`ファイルを編集:

```env
SWITCHBOT_TOKEN=あなたのトークン
SWITCHBOT_SECRET=あなたのシークレット
PORT=3001
```

### 4. サーバーの起動

```bash
npm start
```

サーバーは http://localhost:3001 で起動します。

## APIエンドポイント

### GET /api/devices

SwitchBotデバイスのリストを取得します。

**レスポンス例:**

```json
{
  "deviceList": [
    {
      "deviceId": "xxx",
      "deviceName": "リビングのBot",
      "deviceType": "Bot",
      "hubDeviceId": "xxx",
      "enableCloudService": true
    }
  ],
  "infraredRemoteList": [
    {
      "deviceId": "xxx",
      "deviceName": "エアコン",
      "remoteType": "Air Conditioner",
      "hubDeviceId": "xxx"
    }
  ]
}
```

### GET /health

ヘルスチェックエンドポイント。

**レスポンス:**

```json
{
  "status": "ok"
}
```

## 技術スタック

- **Express 5**: Webフレームワーク
- **CryptoJS**: HMAC-SHA256署名生成
- **CORS**: クロスオリジンリクエスト対応
- **dotenv**: 環境変数管理

## セキュリティ

- APIトークンとシークレットは環境変数で管理
- `.env`ファイルは`.gitignore`に含まれており、Gitにコミットされません
- 認証情報は絶対に公開しないでください

## ライセンス

MIT
