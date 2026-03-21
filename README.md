# AI Prompt App

A lightweight AI-integrated web app built with React and Express.

## Features
- Prompt input and submit button
- Dynamic AI response display
- Loading and error states
- Saved prompt/response history
- Clear history button

## Tech Stack
- React
- Vite
- Node.js
- Express
- OpenAI API

## Setup Instructions

### 1. Clone the repo
git clone <your-repo-url>

### 2. Install frontend dependencies
cd client
npm install

### 3. Install backend dependencies
cd ../server
npm install

### 4. Add environment variables
Create a `.env` file inside `server`:
OPENAI_API_KEY=your_key_here
PORT=5000

### 5. Start backend
cd server
npm run dev

### 6. Start frontend
cd client
npm run dev

## Notes
The API key is stored securely on the backend and is not exposed in the frontend.
