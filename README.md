# SwitchBot API サンプルアプリケーション

SwitchBot APIを使用したReactアプリケーションのサンプルコードです。

## 概要

このリポジトリには、[SwitchBot API](https://github.com/OpenWonderLabs/SwitchBotAPI)を使用してデバイスリストを取得し、一覧表示するReactアプリケーションが含まれています。

## プロジェクト構成

```
test-switchbot/
└── switchbot-app/     # Reactアプリケーション本体
```

## クイックスタート

1. `switchbot-app`ディレクトリに移動:
   ```bash
   cd switchbot-app
   ```

2. 依存パッケージのインストール:
   ```bash
   npm install
   ```

3. 環境変数の設定:
   ```bash
   cp .env.example .env
   # .envファイルを編集してAPIトークンとシークレットを設定
   ```

4. アプリケーションの起動:
   ```bash
   npm run dev
   ```

詳細なセットアップ手順については、`switchbot-app/README.md`を参照してください。

## 機能

- ✅ SwitchBotデバイスリストの取得
- ✅ 物理デバイスと赤外線リモートの分類表示
- ✅ デバイス情報の詳細表示
- ✅ リアルタイム更新機能
- ✅ レスポンシブデザイン

## 技術スタック

- React 18
- Vite
- CryptoJS (HMAC-SHA256認証)
- SwitchBot API v1.1

## ライセンス

MIT
