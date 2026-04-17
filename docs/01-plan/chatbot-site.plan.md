# PDCA Plan: gemmaChat Website

## Objective
Create a modern, responsive chatbot website (Next.js) that integrates with an existing gemma4-powered backend API (`http://localhost:3000/api/chat`).

## Background
The user has developed a backend that responds to POST requests with a prompt and returns a poem or other content. This project aims to provide a professional web-based interface for this backend.

## Scope & Impact
- **Frontend**: Next.js 14+ (App Router), TypeScript, CSS Modules.
- **Backend Integration**: Proxying requests to `http://localhost:3000/api/chat` to avoid CORS issues and secure communication.
- **Features**:
  - Message input area with multi-line support.
  - Chat window displaying message history (in-memory).
  - Markdown rendering for AI responses (e.g., poems).
  - Loading states and error handling.

## Proposed Solution
1. **Project Setup**: Initialize a Next.js project in the root directory.
2. **API Proxy**: Create a Next.js API Route (`/api/chat`) that forwards requests to the local gemma4 backend.
3. **UI Components**:
   - `ChatContainer`: Main layout component.
   - `MessageList`: Displays the conversation history.
   - `MessageInput`: Text area for user prompts.
4. **State Management**: Use React `useState` for managing message history and loading states.
5. **Styling**: Implement a clean, "AI-native" look using global CSS and CSS Modules (avoiding Tailwind as per general guidelines).

## Key Files & Context
- `app/page.tsx`: Main chat interface.
- `app/api/chat/route.ts`: Backend proxy.
- `components/`: UI components (ChatWindow, MessageItem, etc.).
- `styles/`: CSS Modules and global styles.

## Implementation Steps
### Phase 1: Environment Setup
- [ ] Initialize Next.js project (if not already done).
- [ ] Install necessary dependencies (`react-markdown`).

### Phase 2: API Integration
- [ ] Create `app/api/chat/route.ts` to proxy requests to `http://localhost:3000/api/chat`.
- [ ] Verify connectivity with the backend via the proxy.

### Phase 3: Core UI Development
- [ ] Create `MessageList` component to display user and AI messages.
- [ ] Create `MessageInput` with "Enter to send" and "Shift+Enter for new line" logic.
- [ ] Implement Markdown rendering for the AI's response.

### Phase 4: Styling & UX
- [ ] Apply CSS Modules for a polished look.
- [ ] Add auto-scrolling to the latest message.
- [ ] Add loading indicators during AI inference.

## Verification & Testing
- [ ] Manual verification: Send a prompt and ensure the AI response is displayed correctly.
- [ ] Test multi-line inputs and Markdown formatting.
- [ ] Verify error handling when the backend is unreachable.

## Migration & Rollback
- Since this is a new project, rollback is simply deleting the new files.
- Version control (git) will be used to track changes.
