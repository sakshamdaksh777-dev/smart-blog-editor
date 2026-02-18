# Smart Blog Editor Architecture

## Frontend

- React + Lexical
- Zustand for global editor state
- Tailwind for UI

## State Management

Zustand manages:
- Editor JSON content
- Sync between components

Editor UI state is kept local.

## Auto-Save Logic

Auto-save uses a custom debounce mechanism.

Whenever editor changes:
- Previous timeout cleared
- New timeout set (2 seconds)
- If user stops typing, save is triggered

This prevents API spam and optimizes performance.

## Data Storage

Editor content stored as:
Lexical Serialized JSON

Reason:
- Preserves full structure
- No data loss
- Can rehydrate editor exactly

## Backend (Planned)

Future API structure:

POST /api/posts
PATCH /api/posts/{id}
POST /api/posts/{id}/publish
POST /api/ai/generate
Frontend Architecture:
- Editor.tsx (Core Editor)
- Toolbar.tsx (UI controls)
- commands/ (Insert logic)
- nodes/ (Custom Lexical nodes)
- store/ (Zustand global state)

State Separation:
- Editor state in Zustand
- UI state local
- Auto-save async handled via debounce

Backend Architecture:
- FastAPI REST API
- Content stored as JSON
- Draft vs Published status
