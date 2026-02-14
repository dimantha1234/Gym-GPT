# 🏋️‍♂️ GymGPT

**GymGPT** is a specialized, responsive AI coaching interface built with **React** and the **Gemini Pro API**. It acts as **IronMind**, an elite strength coach focused on:

- Progressive overload  
- Smart nutrition guidance  
- Injury prevention  
- Efficient, actionable training protocols  

Unlike generic chatbots, GymGPT uses manual prompt injection to maintain a strict coaching persona, ensuring concise and performance-focused responses.

---

## 🚀 Key Features

### 💪 IronMind Coaching Persona
Custom-engineered system instructions keep the AI focused exclusively on high-intensity strength training and safe execution.

### 🧩 Modular React Architecture
Clean, maintainable component structure:

- `Header`
- `ChatMessage`
- `ChatInput`
- `Footer`

### 💾 Persistent Chat History
Built-in `localStorage` support keeps workout plans and coaching conversations available across browser sessions — no backend required.

### 🌙 Responsive Dark Mode
Designed with **Tailwind CSS**, delivering a mobile-first interface optimized for gym use.

### ⚡ API Resilience
Includes model fallback logic and custom state management to gracefully handle:

- API rate limits (429 errors)  
- Quota constraints

---

## 🛠️ Tech Stack

- **Frontend:** React + Vite  
- **Styling:** Tailwind CSS  
- **AI Engine:** Google Generative AI SDK (Gemini Pro)  
- **Icons:** Lucide React  

---

## 📦 Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/dimantha1234/GymGPT.git
cd GymGPT
