# SwitchBot API サンプルアプリケーション

SwitchBot APIを使用したReactアプリケーションのサンプルコードです。

## 概要

このリポジトリには、[SwitchBot API](https://github.com/OpenWonderLabs/SwitchBotAPI)を使用してデバイスリストを取得し、一覧表示するフルスタックアプリケーションが含まれています。

## アーキテクチャ

```
ブラウザ (React) <--> バックエンドサーバー (Express) <--> SwitchBot API
```

CORS制約により、ブラウザから直接SwitchBot APIを呼び出すことができないため、バックエンドサーバーを経由してAPIにアクセスします。

## プロジェクト構成

```
test-switchbot/
├── switchbot-app/        # Reactフロントエンドアプリケーション
└── switchbot-server/     # Expressバックエンドサーバー
```

## クイックスタート

### 1. バックエンドサーバーのセットアップと起動

```bash
cd switchbot-server
npm install
cp .env.example .env
# .envファイルを編集してSwitchBot APIトークンとシークレットを設定
npm start
```

詳細: `switchbot-server/README.md`

### 2. フロントエンドアプリケーションの起動

別のターミナルで:

```bash
cd switchbot-app
npm install
npm run dev
```

詳細: `switchbot-app/README.md`

### 3. ブラウザでアクセス

http://localhost:5173 を開く

## 機能

- ✅ SwitchBotデバイスリストの取得
- ✅ 物理デバイスと赤外線リモートの分類表示
- ✅ デバイス情報の詳細表示（タイプ、ID、ハブID、クラウド状態）
- ✅ リアルタイム更新機能
- ✅ レスポンシブデザイン
- ✅ セキュアなAPI認証（HMAC-SHA256）

## 技術スタック

### フロントエンド
- React 18
- Vite

### バックエンド
- Express 5
- CryptoJS (HMAC-SHA256認証)
- CORS
- SwitchBot API v1.1

## ライセンス

MIT
