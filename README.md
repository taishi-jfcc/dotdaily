# ドットデイリー(通知の受け口)
ホーム画面のアイコンと、相棒からのプッシュ通知用の小さなサイト。ニュース本体は Claude のアーティファクト。
- `msg.json` が更新されると GitHub Actions が登録端末に通知を送る。
- Secrets: `VAPID_PRIVATE`(通知用の秘密鍵)、`PUSH_SUB`(端末の宛先 JSON。複数台なら配列)。
