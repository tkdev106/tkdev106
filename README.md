## tkdev106

自分の生活で使うアプリを、設計から公開まで1人で作っています。
最近は実装の大半を Claude Code に任せ、仕様・設計・レビューを自分で担当する進め方を試しています。

### 作っているもの

**[fridge-to-meal](https://github.com/tkdev106/fridge-to-meal)**\
冷蔵庫にある食材から、今日作れる献立を Gemini が提案してくれる Web アプリ。期限が近い食材から優先して使い、家族と冷蔵庫を共有することもできる。LLM の出力は TypeSafe AI の Jev で評価し、すでにある献立と実質的に同じものや、似たような献立が並ぶのを防いでいる。\
React / Hono on Cloudflare Workers / Supabase / Drizzle（[公開中のアプリ](https://fridge-to-meal.tkdev106.workers.dev)）

**[my-android-launcher](https://github.com/tkdev106/my-android-launcher)**\
自分の Pixel 7 専用の Android ホームアプリ。天気・予定・再生中の曲に加えて、スマートウォッチで計測したヘルスデータもホーム画面に表示する。\
Kotlin（外部ライブラリなし）

**[new-release-info](https://github.com/tkdev106/new-release-info)**\
登録したアーティストの新譜を通知する Android アプリ。よく聴くアーティストは再生履歴から自動で拾う。\
Kotlin / Jetpack Glance

### 使っている技術

**業務**\
TypeScript, NestJS, GraphQL, PostgreSQL, Google Cloud, Terraform, Datadog, GitHub Actions, React

**個人開発**\
TypeScript, React, Hono, Cloudflare Workers, Supabase (Postgres), Drizzle, Gemini, Kotlin, Android

<img src="./stats.svg" alt="GitHub stats" width="480">
