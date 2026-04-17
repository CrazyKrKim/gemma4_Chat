# gemma4_Chat

A modern, responsive chatbot web interface built with Next.js that integrates with a Gemma-powered AI backend.

## 🚀 Features

- **Interactive Chat Interface**: Clean and intuitive UI for seamless AI conversations.
- **Next.js 14 App Router**: Utilizing the latest React patterns for performance and scalability.
- **Markdown Support**: Beautiful rendering for AI-generated content (e.g., poems, code).
- **API Proxying**: Integrated backend proxy to handle communication with the local Gemma model.
- **Responsive Design**: Optimized for both desktop and mobile viewing.
- **Real-time Feedback**: Loading indicators and error handling for a smooth UX.

## 🛠 Tech Stack

- **Frontend**: [Next.js](https://nextjs.org/) (App Router), [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Vanilla CSS / CSS Modules
- **AI Integration**: Custom Gemma-based backend API
- **Markdown Rendering**: `react-markdown`

## 🏁 Getting Started

### Prerequisites

- Node.js 18.17 or later
- A running Gemma AI backend at `http://localhost:3000/api/chat` (or as configured)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/CrazyKrKim/gemma4_Chat.git
   cd gemma4_Chat
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3001](http://localhost:3001) (or the port shown in your terminal) to see the result.

## 📁 Project Structure

- `app/`: Next.js App Router files (Pages and API Routes)
- `docs/01-plan/`: Project planning and PDCA documentation
- `public/`: Static assets
- `styles/`: Global and component-specific CSS

## 📄 License

This project is licensed under the MIT License.
