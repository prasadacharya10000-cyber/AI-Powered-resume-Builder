# AI-Powered Resume Builder

A full-stack web application that helps users build ATS-optimized resumes with AI assistance, real-time preview, and one-click export.

## Features
- AI summary generation using Google Gemini API
- ATS scoring engine built with TF-IDF and cosine similarity for job-description matching
- Skill gap analysis between your resume and job descriptions
- PDF and DOCX resume parsing with OCR (pdf-parse, Mammoth.js, Tesseract.js)
- Real-time resume preview with theme customization
- One-click PDF export
- CGPA verification system against MongoDB records
- Interview prep module powered by YouTube Data API
- Authentication via Clerk

## Tech Stack
Next.js · TypeScript · MongoDB · Google Gemini API · Tailwind CSS · Clerk · REST APIs

## Live Demo
[Deployed on Vercel — add your link here]

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Google Gemini API key
- Clerk account

### Installation
```bash
git clone https://github.com/prasadacharya10000-cyber/AI-Powered-resume-Builder.git
cd AI-Powered-resume-Builder
npm install
```

### Environment Variables
Create a `.env.local` file:
```
MONGODB_URI=your_mongodb_uri
GEMINI_API_KEY=your_gemini_key
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret
YOUTUBE_API_KEY=your_youtube_key
```

### Run
```bash
npm run dev
```
Open http://localhost:3000

## Stats
- 500+ active users
- Deployed on Vercel
