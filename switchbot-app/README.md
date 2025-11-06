# SwitchBot API サンプルアプリケーション

SwitchBot APIを使用してデバイスリストを取得・表示するReactアプリケーションです。

## 機能

- SwitchBotデバイスの一覧表示
- 物理デバイスと赤外線リモートデバイスの分類表示
- デバイス情報の詳細表示（デバイスタイプ、ID、ハブID、クラウド接続状態など）
- リアルタイム更新機能

## 前提条件

- Node.js 18以上
- SwitchBotアカウントとAPIトークン

## セットアップ

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. SwitchBot APIトークンの取得

1. SwitchBotアプリを開く
2. プロフィール > 設定 > アプリバージョン（10回タップして開発者モードを有効化）
3. 開発者向けオプションを開く
4. トークンを取得

詳細: [SwitchBot API Documentation](https://github.com/OpenWonderLabs/SwitchBotAPI)

### 3. 環境変数の設定

`.env.example`をコピーして`.env`ファイルを作成し、取得したトークンとシークレットを設定します。

```bash
cp .env.example .env
```

`.env`ファイルを編集:

```env
VITE_SWITCHBOT_TOKEN=あなたのトークン
VITE_SWITCHBOT_SECRET=あなたのシークレット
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
- **CryptoJS**: HMAC-SHA256署名生成
- **SwitchBot API v1.1**: デバイス管理

## API認証

このアプリケーションはSwitchBot API v1.1の認証方式を使用しています：

1. タイムスタンプとノンスを生成
2. トークン + タイムスタンプ + ノンスをシークレットキーでHMAC-SHA256署名
3. 署名をBase64エンコード
4. HTTPヘッダーに認証情報を追加

## 注意事項

- `.env`ファイルは`.gitignore`に含まれているため、Gitにコミットされません
- APIトークンとシークレットは絶対に公開しないでください
- ブラウザのコンソールでエラーが表示される場合は、環境変数の設定を確認してください

## ライセンス

MIT
