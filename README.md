# Backtome Admin Panel

This repository contains the Moderation Dashboard frontend for **Backtome**, built with React, Vite, and Tailwind CSS v4.

## Features

- **Dark Mode First**: Implements a curated palette using deep navy, electric blue, and slate.
- **Vite Setup**: Extremely fast local dev server and optimized production builds.
- **Tailwind v4 CSS**: Modern zero-config utility classes.

## Prerequisites

- **Node.js** (v18 or v20 recommended)

## Installation & Setup

1. **Install Dependencies**
   Navigate to this directory and install the Node modules.
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm run dev
   ```
   The dashboard will automatically open (typically on `http://localhost:5173`).

3. **Build for Production**
   When you're ready to deploy to a static host (like AWS S3/CloudFront, Vercel, or Netlify):
   ```bash
   npm run build
   ```
   The compiled assets will be placed in the `dist/` directory.

## Environment Variables

When connecting this frontend to the API Gateway deployed via Serverless, you will need to map the endpoints in your `.env` file (e.g., `.env.development` and `.env.production`).

```env
VITE_API_BASE_URL=https://<your-api-gateway-id>.execute-api.us-east-1.amazonaws.com/
```
