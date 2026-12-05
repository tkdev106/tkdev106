## tkdev106

自分の生活で使うものを、設計から公開まで1人で作っています。
最近は Claude Code に実装の大半を任せて、仕様・設計・レビューを自分が持つやり方で進めています。

### 作っているもの

**[fridge-to-meal](https://github.com/tkdev106/fridge-to-meal)**\
冷蔵庫の在庫から、今日作れる献立を Gemini に出してもらう Web アプリ。期限の近い食材から使い、家族と冷蔵庫を共有できる。LLM の応答は TypeSafe AI の Jev で評価し、重複や似通いを落としてから出している。\
React / Hono on Cloudflare Workers / Supabase / Drizzle（[動いているもの](https://fridge-to-meal.tkdev106.workers.dev)）

**[my-android-launcher](https://github.com/tkdev106/my-android-launcher)**\
自分の Pixel 7 専用の Android ホームアプリ。天気・予定・再生中の曲と、スマートウォッチのヘルスデータをホーム画面に出している。\
Kotlin、依存ライブラリなし

**[new-release-info](https://github.com/tkdev106/new-release-info)**\
登録したアーティストの新譜を通知する Android アプリ。よく聴くアーティストを再生履歴から拾う。\
Kotlin / Jetpack Glance

### よく使う技術

TypeScript, React, Hono, Cloudflare Workers, Supabase (Postgres), Kotlin, Android

<img src="./stats.svg" alt="GitHub stats" width="480">
