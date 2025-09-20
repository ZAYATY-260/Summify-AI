# 📌 Summify
Summify is a lightweight **AI-powered chat app** built with **Next.js + TypeScript + Tailwind CSS**.  
It supports **local storage memory**, and **smooth animations** with **AOS**.  


### 🏠 Homepage
![Homepage](public/screenshots/home.png)



## 🚀 Features
- 💬 **AI Chat** – Ask questions and get responses from an AI API.  
- 💾 **Local Storage Memory** – Messages are saved in the browser (clear anytime).  
- 🎨 **Modern UI** – Built with TailwindCSS + Lucide icons.  
- ✨ **Smooth Animations** – AOS-powered chat bubble animations.  
- 📋 **Copy Replies** – Copy AI answers with one click.  
- 🗑 **Clear Chat** – Wipe memory with a button.  

---

## 🛠️ Tech Stack
- [Next.js 14](https://nextjs.org/)  
- [TypeScript](https://www.typescriptlang.org/)  
- [Tailwind CSS](https://tailwindcss.com/)  
- [Lucide Icons](https://lucide.dev/)  
- [AOS (Animate on Scroll)](https://michalsnik.github.io/aos/)  

---

### 💬 Chat Screen
![Chat](public/screenshots/chat1.png)
![Chat](public/screenshots/chat2.png)
![Chat](public/screenshots/chat3.png)


### mobile Screen
![Chat](public/screenshots/mobile%20screen.png.png)

---

## 📦 Installation

Clone the repo and install dependencies:

```bash
git clone https://github.com/your-username/summify.git
cd summify
npm install
Run the dev server:

bash
Copy code
npm run dev
Build for production:

bash
Copy code
npm run build
npm start
⚙️ Setup
Create an API route in pages/api/chat.ts (or app/api/chat/route.ts if using App Router).

Inside, call your preferred AI provider (e.g., OpenAI, Gemini, etc.). Example:

ts
Copy code
// /api/chat.ts
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { message } = req.body;

  // Call your AI API here
  const reply = `Echo: ${message}`; // Replace with actual API call

  res.status(200).json({ reply });
}
Add your API key(s) to .env.local:

ini
Copy code
OPENAI_API_KEY=your_api_key_here
🎬 Preview
Sidebar with chat sessions.

AI + User chat bubbles with animations.

Persistent local storage.

📸 Screenshots
👉 (Add your app screenshots here – homepage, chat screen, sidebar, etc.)

🤝 Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you’d like to change.

📜 License
This project is licensed under the MIT License.