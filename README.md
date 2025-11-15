# Divine Astrology Chat

A beautiful Indian astrology-themed website with a real-time chat interface for spiritual consultations.

## Features

- 🕉️ Indian astrology theme with authentic styling
- 💬 Real-time chat interface between user and astrologer
- 🔮 Separate admin panel at `/kadmin`
- 💾 Export chat history as text file
- 🗑️ Clear chat functionality for admin
- 📱 Fully responsive design
- ⚡ Built with Next.js 14 for optimal performance

## Live URLs

- **User Chat**: `your-domain.vercel.app/`
- **Admin Panel**: `your-domain.vercel.app/kadmin`
- **About Page**: `your-domain.vercel.app/about`

## Deploy to Vercel (Recommended)

### Method 1: Using Vercel Website

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "Add New Project"
4. Import your GitHub repository
5. Click "Deploy" (Vercel auto-detects Next.js settings)
6. Done! Your site is live in ~1 minute

### Method 2: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy from this folder
vercel

# Follow the prompts, then your site is live!
```

## Important Notes for Vercel

✅ **Works perfectly** - All features work on Vercel
✅ **No database needed** - Uses serverless API routes
✅ **Auto-scaling** - Handles multiple users
⚠️ **Chat storage** - Messages are temporary (reset on serverless function restart)
💡 **Export chats** - Use the export button to save important conversations

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open URLs:
   - User: [http://localhost:3000](http://localhost:3000)
   - Admin: [http://localhost:3000/kadmin](http://localhost:3000/kadmin)
   - About: [http://localhost:3000/about](http://localhost:3000/about)

## How to Use

### For Users
1. Visit the homepage
2. Type your message and click "Send"
3. Wait for astrologer's response

### For Admin (You)
1. Visit `/kadmin` URL
2. See all user messages in real-time
3. Reply as the astrologer
4. Export chat history anytime
5. Clear chats when done

## Project Structure

```
├── app/
│   ├── api/
│   │   └── messages/
│   │       └── route.ts       # API for chat messages
│   ├── about/
│   │   └── page.tsx          # About Us page
│   ├── kadmin/
│   │   └── page.tsx          # Admin panel
│   ├── globals.css           # Global styles with astrology theme
│   ├── layout.tsx            # Root layout with navigation
│   └── page.tsx              # Homepage with chat interface
├── package.json
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Technologies Used

- Next.js 14 with App Router
- React 18
- TypeScript
- Tailwind CSS
- Next.js API Routes (serverless)
- Custom astrology-themed color palette

## Theme Colors

- **Gold** (#D4AF37): Sacred accents
- **Orange** (#FF6B35): Energy and warmth
- **Purple** (#6B2D5C): Spiritual depth
- **Deep Purple** (#2D1B4E): Cosmic background

---

Built with 🙏 for spiritual guidance and cosmic wisdom
