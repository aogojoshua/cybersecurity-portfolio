# Aogo Joshua Peter — Cybersecurity Portfolio

A clean, static, recruiter-friendly cybersecurity portfolio built with plain HTML, CSS, and vanilla JavaScript. No frameworks, build tools, or backend dependencies are required.

## Project Structure

```text
├── index.html       # Main portfolio page (Hero, About, Projects, Skills, Experience, Education, Contact)
├── css/
│   └── styles.css   # Dark-neutral responsive stylesheet
├── js/
│   └── script.js    # Interactive project details modal, mobile menu, and copy-email helper
├── assets/          # Place your redacted CV PDF or project screenshots here
└── README.md        # Setup and editing instructions
```

## How to Run Locally

1. Put `index.html`, `css/styles.css`, and `js/script.js` in the same folder structure shown above.
2. Double-click `index.html` to open it directly in any web browser (Chrome, Edge, Firefox, or Safari).

## How to Update Your Content

Open `index.html` in any text editor (Notepad, VS Code, or Obsidian) and look for the clear section comments:

- **MY NAME & HERO:** Update your headline or intro paragraph inside `<!-- ==================== HERO SECTION ==================== -->`.
- **ABOUT ME:** Edit the paragraphs under `<!-- ==================== ABOUT ME ==================== -->`.
- **PROJECTS:**
  - Edit project cards in `index.html` under `<!-- ==================== PROJECTS ==================== -->`.
  - Edit the detailed modal write-ups inside `js/script.js` under `const PROJECT_DETAILS`.
- **SKILLS:** Add or remove `<li>` tags inside `<!-- ==================== SKILLS ==================== -->`.
- **EDUCATION & CERTIFICATIONS:** Update your university name or move **CompTIA Security+** from *In Progress* once certified under `<!-- ==================== EDUCATION & CERTIFICATIONS ==================== -->`.
- **CONTACT DETAILS:** Update email, GitHub, or LinkedIn links under `<!-- ==================== CONTACT ==================== -->`.

## How to Publish for Free on GitHub Pages

1. Create a new public repository on GitHub (for example, `cybersecurity-portfolio`).
2. Upload `index.html`, the `css/` folder, the `js/` folder, and `README.md`.
3. Go to **Settings → Pages** in your GitHub repository.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
5. GitHub will publish your live portfolio URL within a minute or two.
