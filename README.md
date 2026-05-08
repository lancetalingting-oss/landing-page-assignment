# BuildPro Supply — Landing Page (Civil Engineering Assignment)

A clean, modern, responsive landing page for a fictional **construction materials & equipment supplier**, built with plain **HTML, CSS, and JavaScript** — no frameworks, no build tools.

This is a separate project, intentionally not connected to your E-GOES Solutions PHP system.

It includes:

- Sticky navigation with mobile menu
- Hero section with a call-to-action and animated dashboard mockup
- Features grid, "How it works" steps, pricing table, testimonials
- Contact form with client-side validation
- Scroll-reveal animations and a back-to-top button
- Fully responsive (mobile, tablet, desktop)

## Project Structure

```
landing-page-assignment/
├── index.html      Page markup
├── styles.css      Styling & responsive layout
├── script.js       Interactivity
├── assets/         Images, videos, etc.
├── .gitignore
└── README.md
```

## Run It Locally

You have three easy options:

### 1. Open the file directly

Double-click `index.html` — it opens in your browser. Done.

### 2. Use Laragon (you already have it)

The folder lives at `c:\laragon\www\landing-page-assignment`, so once Laragon is started visit:

```
http://localhost/landing-page-assignment/
```

### 3. Use VS Code Live Server

Install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

## Deploy to GitHub Pages (free shareable link)

This is the easiest way to get a real link like
`https://your-username.github.io/landing-page-assignment/`.

### Step 1 — Create a free GitHub account

If you don't have one yet: https://github.com/signup

Install Git for Windows if needed: https://git-scm.com/download/win

### Step 2 — Create a new repository on GitHub

1. Go to https://github.com/new
2. **Repository name**: `landing-page-assignment` (or anything you like)
3. Set it to **Public**
4. Do NOT add README/.gitignore (this project already has them)
5. Click **Create repository**

GitHub will show a URL similar to:
`https://github.com/your-username/landing-page-assignment.git`

### Step 3 — Push this project to GitHub

Open a terminal **inside this folder** (`c:\laragon\www\landing-page-assignment`) and run:

```bash
git init
git add .
git commit -m "Initial commit: landing page"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/landing-page-assignment.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

> First push will ask you to log in — a browser window will open and let you sign in to GitHub.

### Step 4 — Turn on GitHub Pages

1. On your repo page, click **Settings**
2. In the left sidebar click **Pages**
3. Under **Build and deployment** → **Source**, choose **Deploy from a branch**
4. Set **Branch** to `main` and folder to `/ (root)`
5. Click **Save**

Wait about 30–60 seconds, then refresh. GitHub will show:

```
Your site is live at https://your-username.github.io/landing-page-assignment/
```

That URL is what you submit to the assignment form.

## Customizing

| What to change            | Where                                                    |
| ------------------------- | -------------------------------------------------------- |
| Brand / store name        | `index.html` — search for "BuildPro Supply"              |
| Hero headline & subtitle  | `index.html` — `<section class="hero">`                  |
| Products list             | `index.html` — `<section class="features" id="products">`|
| Project services          | `index.html` — `<section class="services">`             |
| Pricing tiers             | `index.html` — `<section class="pricing">`               |
| Contact email/phone/Viber | `index.html` — `<ul class="contact-list">` & footer      |
| Brand colors              | `styles.css` — top of file, the `:root` variables        |
| Add a real warehouse video| `index.html` — replace `<div class="video-frame">` with `<iframe>` from YouTube/Vimeo |

## Browser Support

Works in all modern browsers (Chrome, Edge, Firefox, Safari).
