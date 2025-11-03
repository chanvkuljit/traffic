# Project — Setup & Run

Prerequisites

- Node.js installed (recommended v16+).

Quick setup

1. Open a terminal and change to the project folder:
   - cd /f/traffic
   - (or open the folder in your editor and use the integrated terminal)
2. Install dependencies:
   - npm install
3. Run the project in development mode:
   - npm run dev

API key (AI Studio)

1. Generate an API key at: https://aistudio.google.com/api-keys
2. Create a .env file in the project root and add your key. Example (comments show usage):

```env
# .env (example)
# Replace the value below with the API key you generated
GEMINI_API_KEY=your_api_key_here
``
```
