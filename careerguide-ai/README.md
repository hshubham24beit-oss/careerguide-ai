# CareerGuide AI

An AI-powered career guidance chatbot for college students, engineering students and fresh graduates.

Two ways to run it:

1. **Dialogflow ES agent (recommended if you asked for a platform)** — see [`dialogflow/README.md`](dialogflow/README.md). Import `dialogflow/careerguide-agent.zip` into Dialogflow, enable the included webhook, and use Dialogflow's free Web Demo integration.
2. **Standalone web app** — open `index.html` directly. Zero dependencies, no accounts, works offline.

Both share the same conversation knowledge base: editing `app.js` and running `node dialogflow/build.js` regenerates the webhook engine and agent files.

## Features

- **Career exploration** — 10 roles (Full-Stack, Frontend, Backend, Data Analyst, Data Scientist, AI/ML, Cybersecurity, Cloud, DevOps, Android) with role description, skills, tools, projects and progression.
- **Skill roadmaps** — beginner → intermediate → advanced → projects → interview prep for each role, plus a six-month study plan.
- **Learning resources** — curated free resources with direct links (freeCodeCamp, MDN, Roadmap.sh, Kaggle, Hugging Face, OWASP, AWS Free Tier, National Career Service, and more), filtered by topic.
- **Interview preparation** — technical (role-specific), coding round, HR/behavioral (STAR method) and mock questions with a self-checklist.
- **Resume guidance** — structure, technical skills section, project descriptions, internship entries, ATS-friendly formatting and common mistakes. You can paste resume text for a section-level review; the bot never invents details.
- **Personalized suggestions** — a 5-question flow (education, branch, skills, interests, goals) that suggests 3 relevant paths with honest caveats.
- **Fallback handling** — exactly matches the required fallback message for unrecognized input.
- **Follow-up chips** — one useful next step after each reply.
- **Extras** — typing indicator, quick-reply buttons, chat history saved in `localStorage`, responsive layout and a "New chat" reset.

## Run it

Open `index.html` in a browser, or serve the folder locally:

```bash
cd careerguide-ai
python -m http.server 8000
# then open http://localhost:8000
```

No installation needed.

## Deploy for free (optional)

Because it is a static site, you can publish it free on GitHub Pages, Netlify or Vercel:

1. Create a GitHub repository and push this folder.
2. GitHub repo → **Settings → Pages → Source: main / root** → save.
3. Your chatbot is live at `https://<username>.github.io/<repo>/`.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Chat UI layout |
| `styles.css` | Responsive dark theme |
| `app.js` | Knowledge base, intent detection, multi-step flows and rendering |

## Platforms

- **Dialogflow ES**: `dialogflow/careerguide-agent.zip` is importable through Settings → Export and Import → Restore from ZIP. `webhook/` contains the fulfillment service.
- **Botpress**: not included, since Botpress Cloud bots are built in its Studio rather than imported from a file. If you prefer Botpress, the `getResponse(text)` function in `app.js` returns `{ text, suggestions }` and can be lifted into a Botpress action/card. Tell me and I'll produce that variant too.

## Honesty rules followed

- No invented jobs, salaries, statistics, certifications or placements.
- Suggestions are described as guidance based on the user's answers, not validated aptitude tests or guarantees of employment.
- Resume reviews only analyse text the user pastes.
