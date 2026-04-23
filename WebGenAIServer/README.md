# WebGen API Server

Node + Express + MongoDB backend matching all frontend API calls.

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Ensure `.env` exists in this folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/webgen_ai_builder
JWT_SECRET=change_me_dev_secret
ADMIN_EMAIL=admin@example.com
```

3. Start MongoDB (choose one):

- Local MongoDB service on port 27017
- Or Docker:

```bash
docker compose up -d
```

4. Run the API server:

```bash
npm run dev
```

## API Coverage

This backend implements all frontend-used endpoints:

- Auth: `/api/auth/register`, `/api/auth/login`
- Websites: `/api/websites`, `/api/websites/:id`, `/api/websites/from-template`
- Pages: `/api/pages`, `/api/pages/:id`
- Media: `/api/media`, `/api/media/upload`, `/api/media/:id`
- Widgets: `/api/widgets`
- Templates: `/api/templates`
- AI: `/api/ai/chat`, `/api/ai/generate`, `/api/ai/generate-layout`
- Admin: `/api/admin/stats`, `/api/admin/website/:id`

Detailed payload/response analysis is in `API_ANALYSIS.md`.

## Notes

- Templates are auto-seeded on first startup.
- Widgets are served from static in-memory seed data.
- AI endpoints are deterministic mock generators that return editable layouts.
