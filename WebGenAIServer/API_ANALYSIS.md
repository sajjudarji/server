# Frontend API Analysis And Backend Contract

This document maps all frontend API calls to backend endpoints, with request payloads, headers, query params, and expected response shapes.

## Base URL

- Frontend uses: `http://localhost:5000/api`
- Auth header for protected routes: `Authorization: Bearer <token>`

## Shared Response Pattern

Most routes follow:

```json
{
  "success": true,
  "data": {}
}
```

Errors follow:

```json
{
  "success": false,
  "message": "Readable error message"
}
```

## 1) Auth APIs

### POST /api/auth/register

- Used from: `src/store/authSlice.js`
- Payload sent by frontend:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123",
  "confirmPassword": "secret123"
}
```

- Backend required fields: `name`, `email`, `password`
- Response consumed by frontend:

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "jwt-token"
  }
}
```

### POST /api/auth/login

- Used from: `src/store/authSlice.js`
- Payload:

```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

- Response:

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "jwt-token"
  }
}
```

## 2) Website APIs

### GET /api/websites

- Used from: `src/pages/Dashboard.jsx`, `src/pages/MyWebsites.jsx`
- Query params:
  - `search` (optional)
  - `status` (optional: `draft` / `published` / `archived`)
  - `page` (number)
  - `limit` (number)

- Response required by frontend:

```json
{
  "success": true,
  "total": 20,
  "pages": 4,
  "data": [
    {
      "_id": "...",
      "name": "My Website",
      "status": "draft",
      "pages": []
    }
  ]
}
```

### GET /api/websites/:id

- Used from: `src/pages/Builder.jsx`, `src/pages/ProjectSettings.jsx`, `src/pages/LivePreview.jsx`
- Response must include pages array:

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "My Website",
    "description": "...",
    "settings": {},
    "pages": [
      {
        "_id": "...",
        "name": "Home",
        "slug": "home",
        "isHome": true,
        "layout": []
      }
    ]
  }
}
```

### PUT /api/websites/:id

- Used from: `src/pages/Builder.jsx`, `src/pages/ProjectSettings.jsx`
- Payload examples:

```json
{
  "name": "Updated Name",
  "description": "Updated description",
  "settings": {
    "seo": {
      "title": "SEO title"
    }
  }
}
```

- Response:

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Updated Name"
  }
}
```

### DELETE /api/websites/:id

- Used from: `src/pages/Dashboard.jsx`, `src/pages/MyWebsites.jsx`
- Response:

```json
{
  "success": true,
  "message": "Website deleted"
}
```

### POST /api/websites/from-template

- Used from: `src/pages/Templates.jsx`
- Payload:

```json
{
  "templateId": "...",
  "name": "My Template Site"
}
```

- Response used for redirect to builder:

```json
{
  "success": true,
  "data": {
    "_id": "newWebsiteId",
    "pages": []
  }
}
```

## 3) Page APIs

### POST /api/pages

- Used from: `src/builder/BuilderTopBar.jsx`
- Payload:

```json
{
  "websiteId": "...",
  "name": "About",
  "slug": "about",
  "layout": []
}
```

- Response:

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "websiteId": "...",
    "name": "About",
    "slug": "about",
    "isHome": false,
    "layout": []
  }
}
```

### PUT /api/pages/:id

- Used from: `src/pages/Builder.jsx` (auto-save + manual save)
- Payload:

```json
{
  "layout": [],
  "name": "Home",
  "slug": "home"
}
```

- Response:

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "layout": []
  }
}
```

### DELETE /api/pages/:id

- Used from: `src/builder/BuilderTopBar.jsx`
- Response:

```json
{
  "success": true,
  "message": "Page deleted"
}
```

## 4) Media APIs

### GET /api/media

- Used from: `src/builder/MediaLibrary.jsx`
- Response:

```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "name": "image.jpg",
      "url": "https://...",
      "type": "image",
      "size": 0,
      "format": "url"
    }
  ]
}
```

### POST /api/media/upload

- Used from: `src/builder/MediaLibrary.jsx`
- Payload:

```json
{
  "name": "image.jpg",
  "url": "https://...",
  "type": "image",
  "size": 0,
  "format": "url"
}
```

- Response:

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "url": "https://..."
  }
}
```

### DELETE /api/media/:id

- Used from: `src/builder/MediaLibrary.jsx`

## 5) Widget API

### GET /api/widgets

- Used from: `src/builder/LeftPanel.jsx`
- Response:

```json
{
  "success": true,
  "data": [
    {
      "_id": "w_h1",
      "type": "h1",
      "label": "Heading 1",
      "category": "Typography",
      "iconName": "HashtagIcon",
      "defaultProps": {},
      "defaultStyles": {}
    }
  ]
}
```

## 6) Template API

### GET /api/templates

- Used from: `src/pages/Templates.jsx`
- Response:

```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "name": "SaaS Launch",
      "description": "...",
      "thumbnail": "https://...",
      "pages": []
    }
  ]
}
```

## 7) AI APIs

### POST /api/ai/chat

- Used from: `src/pages/AIPromptBuilder.jsx`
- Payload:

```json
{
  "prompt": "create me a startup landing page",
  "history": [
    { "role": "user", "text": "..." }
  ],
  "model": "nvidia/nemotron-3-super:free"
}
```

- Response used by frontend logic:

```json
{
  "success": true,
  "data": {
    "shouldGenerate": true,
    "text": "I can generate this now..."
  }
}
```

### POST /api/ai/generate

- Used from: `src/pages/AIOnboarding.jsx`, `src/pages/AIPromptBuilder.jsx`
- Payload examples:

```json
{
  "businessName": "Acme Labs",
  "businessType": "Technology Agency",
  "description": "We build automation products",
  "colorPreference": "#4f46e5",
  "layoutStyle": "modern",
  "model": "nvidia/nemotron-3-super:free"
}
```

- Response must include created website and pages:

```json
{
  "success": true,
  "data": {
    "_id": "newWebsiteId",
    "name": "Acme Labs",
    "pages": [
      {
        "_id": "homePageId",
        "layout": []
      }
    ]
  }
}
```

### POST /api/ai/generate-layout

- Used from: `src/ai/AIAssistant.jsx`
- Payload:

```json
{
  "prompt": "Create a minimal hero and feature section",
  "model": "gemini-2.0-flash"
}
```

- Response:

```json
{
  "success": true,
  "data": {
    "layout": []
  }
}
```

## 8) Admin APIs

### GET /api/admin/stats

- Used from: `src/pages/AdminPanel.jsx`
- Requires admin role
- Response:

```json
{
  "success": true,
  "data": {
    "totalUsers": 12,
    "totalWebsites": 33,
    "recentWebsites": [
      {
        "_id": "...",
        "name": "Website",
        "userId": {
          "name": "Owner Name",
          "email": "owner@example.com"
        },
        "createdAt": "2026-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

### DELETE /api/admin/website/:id

- Used from: `src/pages/AdminPanel.jsx`
- Requires admin role

## Notes

- `src/pages/Analytics.jsx` currently has no backend calls.
- Frontend hardcodes `http://localhost:5000`; if needed, this can be moved to environment variables later.
