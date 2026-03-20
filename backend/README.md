# 🚀 Alok Kumar — Personal Portfolio

A modern, full-stack personal portfolio website with a working contact form backend.

---

## 📁 Project Structure

```
portfolio/
├── frontend/
│   └── index.html          ← Complete single-page portfolio (HTML + Tailwind CSS + JS)
│
└── backend/
    ├── server.js           ← Express.js API server
    ├── package.json        ← Dependencies
    ├── .env.example        ← Environment variable template
    └── .gitignore
```

---

## ⚙️ Local Development Setup

### Step 1 — Backend Setup

```bash
cd portfolio/backend

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Edit .env with your real credentials
nano .env
```

Fill in your `.env`:
```
EMAIL_USER=alokkumar68338@gmail.com
EMAIL_PASS=your_gmail_app_password
PORT=3001
FRONTEND_URL=http://localhost:5500
```

**How to get a Gmail App Password:**
1. Go to [https://myaccount.google.com/security](https://myaccount.google.com/security)
2. Enable **2-Step Verification**
3. Search for **"App passwords"**
4. Create one → Select "Mail" → "Other (Custom name)" → Enter "Portfolio"
5. Copy the 16-character password into `EMAIL_PASS`

```bash
# Start the backend
npm run dev   # with auto-reload (nodemon)
# OR
npm start     # production
```

Backend runs at: `http://localhost:3001`

---

### Step 2 — Frontend Setup

Open `frontend/index.html` in a browser, or use Live Server (VS Code extension):

```bash
# Or serve with Python
cd portfolio/frontend
python3 -m http.server 5500
```

Frontend runs at: `http://localhost:5500`

> **Important:** Make sure `BACKEND_URL` in `index.html` matches your backend:
> ```javascript
> const BACKEND_URL = 'http://localhost:3001';
> ```

---

## 🌐 Deployment

### Frontend → Vercel (Recommended)

1. Push the `frontend/` folder to a GitHub repo
2. Go to [https://vercel.com](https://vercel.com) → "New Project"
3. Import your repository
4. Set **Root Directory** to `frontend`
5. Deploy → Get URL like `https://alok-portfolio.vercel.app`

**OR use Netlify:**
1. Drag & drop the `frontend/` folder to [https://app.netlify.com/drop](https://app.netlify.com/drop)

---

### Backend → Render (Recommended — Free Tier)

1. Push the `backend/` folder to a GitHub repo
2. Go to [https://render.com](https://render.com) → "New Web Service"
3. Connect your repo
4. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Environment:** `Node`
5. Add Environment Variables:
   - `EMAIL_USER` = `alokkumar68338@gmail.com`
   - `EMAIL_PASS` = your Gmail app password
   - `FRONTEND_URL` = your Vercel URL
6. Deploy → Get URL like `https://alok-portfolio-backend.onrender.com`

**OR use Railway:**
1. [https://railway.app](https://railway.app) → New Project → Deploy from GitHub
2. Add env vars in the Variables tab

---

### After Deployment — Update Frontend URL

In `frontend/index.html`, update:
```javascript
const BACKEND_URL = 'https://alok-portfolio-backend.onrender.com';
```

Then re-deploy the frontend.

---

## 🔒 Security Notes

- ✅ Never commit `.env` to Git (it's in `.gitignore`)
- ✅ Use Gmail App Passwords, NOT your real password
- ✅ Set `FRONTEND_URL` to your actual frontend domain in production (strict CORS)
- ✅ Consider adding rate limiting (`express-rate-limit`) before going live

---

## 🌍 Custom Domain (Optional)

**On Vercel:**
1. Go to your project → Settings → Domains
2. Add `alokkumar.dev` (or any domain you own)
3. Update DNS records at your domain registrar (Namecheap, GoDaddy, etc.)

**On Render:**
1. Go to your service → Settings → Custom Domain
2. Add your domain and follow DNS instructions

---

## 📦 Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | HTML5, Tailwind CSS, JS |
| Backend   | Node.js, Express.js     |
| Email     | Nodemailer + Gmail SMTP |
| Deploy FE | Vercel / Netlify        |
| Deploy BE | Render / Railway        |
| Fonts     | Syne + DM Sans (Google) |

---

## 📞 Contact

**Alok Kumar**  
📧 alokkumar68338@gmail.com  
📞 +91 78480 78366  
🎓 IIIT Bhubaneswar — ECE, 4th Semester
