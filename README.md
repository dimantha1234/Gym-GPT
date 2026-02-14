🏋️‍♂️ GymGPT
GymGPT is a specialized, responsive AI coaching interface built with React and the Gemini Pro API. It is designed to act as "IronMind," an elite strength coach focused on progressive overload, nutrition, and injury prevention.

Unlike generic chatbots, GymGPT utilizes manual prompt injection to maintain a strict coaching persona, delivering concise, actionable training protocols.

🚀 Key Features
IronMind Persona: Custom-engineered system instructions ensure the AI focuses solely on high-intensity strength training and safe execution.

Modular React Architecture: Clean component-driven structure featuring Header, ChatMessage, ChatInput, and Footer for high maintainability.

Persistent Chat History: Integrated localStorage support ensures that your workout plans and coaching history persist across browser sessions without a backend database.

Responsive Dark Mode: Built with Tailwind CSS, providing a mobile-first interface optimized for use in the gym.

API Resilience: Implemented model-fallback logic and custom state management to handle API rate limits (429 errors) and quota constraints.

🛠️ Tech Stack
Frontend: React + Vite

Styling: Tailwind CSS

AI Engine: Google Generative AI SDK (Gemini Pro)

Icons: Lucide React

📦 Installation & Setup
Clone the repo:
git clone https://github.com/dimantha1234/GymGPT.git
cd GymGPT

Install dependencies:
npm install

Configure Environment:
Create a .env file in the root directory and add your API key:
VITE_GEMINI_API_KEY=your_api_key_here

Run Development Server:
npm run dev

📂 Project Structure
src/
├── components/       # UI Components (Header, ChatMessage, etc.)
├── assets/           # Images and static assets
├── App.jsx           # Main application logic & API handling
├── index.css         # Global styles & Tailwind directives
└── main.jsx          # Entry point
