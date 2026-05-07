# VocaLinc - Community Operating System

VocaLinc is a sophisticated, voice-powered community management platform designed to streamline residential operations, safety, and engagement. It provides a "Voice-First" interface for residents and managers to interact with community services, track events, and manage security protocols.

## 🚀 Features

- **Voice-Powered Dashboard**: Natural language interface for community management.
- **Aura Safety Engine**: Real-time safety monitoring and SOS signal integration.
- **Event Hub**: Community event planning with integrated feedback systems.
- **Analytics & Operations**: Data-driven insights into community health and technician scheduling.
- **Secure Authentication**: Robust user profile management powered by Supabase Auth.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Framer Motion (for animations)
- **Backend/Database**: Supabase (PostgreSQL)
- **State Management**: TanStack Query (React Query)
- **UI Components**: Shadcn UI, Lucide React

## 📦 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd vocalinc-community-os
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Variables**:
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 🌐 Deployment

This project is optimized for deployment on **Vercel** or **Netlify**.

### Deploying to Vercel (Recommended)
1. Push your code to a GitHub repository.
2. Import the project into Vercel.
3. In the "Environment Variables" section of the Vercel dashboard, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Click **Deploy**.

## 📄 License

This project is licensed under the MIT License.
