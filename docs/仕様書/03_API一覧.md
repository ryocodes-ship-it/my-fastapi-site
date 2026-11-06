# 03 API一覧

対象：現行システム「my-fastapi-site」（`.development/projects/my-fastapi-site/`。GitHub `ryocodes-ship-it/my-fastapi-site`）
作成日：2026-11-06（コードから起こしたもの。commit adeb2a7（2026-07-08））

> - 凡例：FastAPI（`app/main.py`）。ログインは無い。`/docs` も公開

---

| API | 役割 | 入力 | 書き込み | 備考 |
|---|---|---|---|---|
| GET `/` | 画面 | | | |
| GET `/api/health` | 死活確認 | | | 呼ぶ監視があるかは不明 |
| GET `/api/items` | 一覧（新しい順、全件） | | | 件数の上限なし |
| POST `/api/items` | 追加 | `name`（クエリ） | `items` | 長さ・中身を確かめない |
| `/static/*` | 画面の部品 | | | |
| `/docs`・`/openapi.json` | API の説明・試し打ち | | | |

- 消す・直す API は無い

---

## 【問題】

- 誰でも、いくらでも、どんな長さでも追加できる（全件を返すので、増えると重くなる）

## 【要確認】

なし
