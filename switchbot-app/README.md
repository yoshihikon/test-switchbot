# SwitchBot API サンプルアプリケーション（フロントエンド）

SwitchBot APIを使用してデバイスリストを取得・表示するReactアプリケーションです。

## アーキテクチャ

このアプリケーションは以下の構成で動作します：

- **フロントエンド（このディレクトリ）**: Reactアプリケーション
- **バックエンド（../switchbot-server）**: Express APIサーバー（SwitchBot API呼び出しを担当）

CORS制約のため、ブラウザから直接SwitchBot APIを呼び出すことはできません。バックエンドサーバーを経由してAPIを呼び出します。

## 機能

- SwitchBotデバイスの一覧表示
- 物理デバイスと赤外線リモートデバイスの分類表示
- デバイス情報の詳細表示（デバイスタイプ、ID、ハブID、クラウド接続状態など）
- リアルタイム更新機能

## 前提条件

- Node.js 18以上
- SwitchBotアカウントとAPIトークン
- バックエンドサーバーが起動していること（`../switchbot-server`）

## セットアップ

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. バックエンドサーバーの設定と起動

まず、バックエンドサーバーを設定して起動する必要があります。詳細は `../switchbot-server/README.md` を参照してください。

```bash
cd ../switchbot-server
cp .env.example .env
# .envファイルにSwitchBot APIトークンとシークレットを設定
npm install
npm start
```

### 3. 環境変数の設定（オプション）

デフォルトでは `http://localhost:3001` をバックエンドサーバーとして使用します。別のURLを使用する場合は `.env` ファイルを作成します。

```bash
cp .env.example .env
```

`.env`ファイルを編集:

```env
VITE_API_URL=http://localhost:3001
```

### 4. アプリケーションの起動

```bash
npm run dev
```

ブラウザで http://localhost:5173 を開くとアプリケーションが表示されます。

## プロジェクト構造

```
switchbot-app/
├── src/
│   ├── components/
│   │   ├── DeviceList.jsx      # デバイス一覧コンポーネント
│   │   └── DeviceList.css      # スタイル
│   ├── services/
│   │   └── switchbot.js        # SwitchBot API通信
│   ├── App.jsx                 # メインアプリケーション
│   ├── App.css
│   └── main.jsx
├── .env.example                # 環境変数テンプレート
└── package.json
```

## 技術スタック

- **React 18**: UIフレームワーク
- **Vite**: ビルドツール

## 注意事項

- バックエンドサーバー（`../switchbot-server`）が起動していることを確認してください
- APIトークンとシークレットはバックエンドサーバーで管理されます
- ブラウザのコンソールでエラーが表示される場合は、バックエンドサーバーの状態を確認してください

## ライセンス

MIT
