# Combo GPT-4.0

The ultimate SaaS platform for multi-model AI comparison. Side-by-side results from **ChatGPT-4o**, **Grok-2**, and **Gemini 1.5 Pro**.

## Features

- **Triple-Model Orchestration**: Ask once, get three answers simultaneously.
- **Premium Design**: Sleek dark mode, glassmorphism UI, and smooth animations.
- **Comparison Engine**: Easily compare accuracy, tone, and speed across leading LLMs.
- **Mobile Responsive**: Fully optimized for all screens.

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript
- **Styling**: Vanilla CSS (Premium Design System)
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- **Node.js 20.9.0** or later is required.

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## API Integration

To enable live responses, integration with the following APIs is required:
- [OpenAI API](https://platform.openai.com/)
- [X.ai API](https://x.ai/api)
- [Google Gemini API](https://aistudio.google.com/)

See `src/app/api/chat/route.ts` for integration placeholders.
