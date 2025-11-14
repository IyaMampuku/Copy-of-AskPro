# AskPro - Q&A Platform for Engineers

AskPro is a fully functional, modern Q&A website designed specifically for engineering students and professionals. It provides a platform to ask and answer technical questions, share knowledge, and build a community. The application features a clean, responsive design, light/dark modes, and an AI-powered chatbot to assist users.

## ✨ Features

- **Full Q&A Functionality**: Users can ask questions, post answers, and browse existing content.
- **User Authentication**: Secure sign-up and login system using email/password and Google OAuth, powered by Supabase Auth.
- **Reputation System**: Users earn reputation points when their answers are "hearted" (upvoted) by others.
- **Community Leaderboard**: A public leaderboard ranks users based on their reputation points.
- **Verified Engineer Role**: Special badge for verified experts to lend credibility to their answers.
- **Rich User Profiles**: Users have account pages where they can manage their profile (display name, bio) and view their questions and answers.
- **AI-Powered Chatbot**: An integrated chatbot, powered by the Google Gemini API, provides helpful assistance.
- **Light & Dark Mode**: A sleek, user-toggleable theme for comfortable viewing in any lighting condition.
- **Image Uploads**: Users can attach images to both questions and answers, with storage handled by Supabase Storage.
- **Responsive Design**: The UI is fully responsive and works seamlessly on desktop, tablet, and mobile devices.
- **Ad Monetization**: Strategically placed ad slots for Google AdSense are integrated into the layout.

## 🚀 Tech Stack

- **Frontend**:
  - **Framework**: React
  - **Language**: TypeScript
  - **Styling**: Tailwind CSS
  - **Routing**: React Router
- **Backend as a Service (BaaS)**:
  - **Provider**: Supabase
  - **Services**: Authentication, PostgreSQL Database, and Storage.
- **AI Services**:
  - **Provider**: Google
  - **API**: Gemini API (`@google/genai`)
- **Environment**:
  - The project is set up as a static website without a build tool (like Vite or Webpack). It relies on an `importmap` in `index.html` to handle ES module resolution directly in the browser.

## 📁 Project Structure

```
/
├── public/
│   └── assets/            # MUST BE CREATED: For all static images (logos, etc.)
│       └── images/
├── components/            # Reusable React components (Header, Chatbot, etc.)
├── contexts/              # Global state management (AuthContext, ThemeContext)
├── pages/                 # Top-level components for each route/page
├── services/              # API clients and configuration (Supabase, Gemini)
├── index.html             # The single HTML entry point for the application
├── index.tsx              # The main React application entry file
└── README.md              # This file
```

## 🛠️ Setup and Installation

To get the project running locally, follow these steps:

### 1. Prerequisite: Static Asset Folder

This project requires a `public` folder at the root to serve static assets like images.

1.  Create a folder named `public` in the project's root directory.
2.  Inside `public`, create an `assets` folder, and inside that, an `images` folder.
3.  Place all necessary images (e.g., `logo-light.png`, `logo-dark.png`, and all team member photos) into the `public/assets/images/` directory.

### 2. Supabase Configuration

The application's backend relies entirely on Supabase.

1.  **Create a Supabase Project**: Go to [supabase.com](https://supabase.com) and create a new project.
2.  **Get API Credentials**: In your project's dashboard, go to `Settings` > `API`. Find your Project URL and the `anon` public key.
3.  **Update Config File**: Open `services/supabaseConfig.ts` and replace the placeholder values with your URL and anon key.
4.  **Run the Database Setup Script**:
    - Go to the `SQL Editor` in your Supabase dashboard.
    - Open `services/supabase.ts`, copy the entire multi-line SQL comment block at the top of the file.
    - Paste this script into the Supabase SQL Editor and run it. This will create the necessary table modifications (`reputation`, `role`), the `answer_hearts` table, and the `toggle_heart_answer` RPC function.
5.  **Enable Google Authentication**:
    - Go to `Authentication` > `Providers` in your Supabase dashboard.
    - Enable and configure the Google provider following the official Supabase documentation.
6.  **Set up Storage**:
    - Go to `Storage` in your Supabase dashboard.
    - Create a new bucket named `question_images`.
    - Make sure the bucket is set to be **public**.

### 3. Gemini API Key

The AI chatbot requires a Google Gemini API key.

1.  Obtain an API key from [Google AI Studio](https://aistudio.google.com/).
2.  This project expects the key to be available as an environment variable named `API_KEY`. When deploying or running, ensure this variable is set.

### 4. Google AdSense (Optional)

If you wish to use ads:

1.  Sign up for Google AdSense and get your Publisher ID (`ca-pub-XXXXXXXXXXXXXXXX`).
2.  Replace the placeholder ID in `index.html` and `components/AdComponent.tsx`.
3.  Create ad units in AdSense and use their Slot IDs in the `adSlot` prop for the `AdComponent`.

### 5. Running the Application

Since there is no build step, you can run the project with any simple static file server.

```bash
# Example using the 'serve' package
npm install -g serve
serve .
```

Navigate to the provided local URL (e.g., `http://localhost:3000`) in your browser.
