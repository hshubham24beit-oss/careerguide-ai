# CareerGuide AI — Dialogflow ES agent

A ready-to-import **Dialogflow ES** agent plus a fulfillment webhook that runs the full conversation engine.

## What you get

| File | Purpose |
|------|---------|
| `careerguide-agent.zip` | **Import this into Dialogflow ES.** 33 intents: welcome, fallback, 10 career overviews, 10 roadmaps, and capability intents (resources, interviews, resume, personalization, projects, mock questions, six-month plan). |
| `agent-src/` | Unzipped source of the agent (editable JSON). |
| `../webhook/` | Node.js fulfillment webhook — dynamic replies and per-session conversation state. |
| `build.js` | Regenerates `agent-src/` and `../webhook/engine.js` from `../app.js`. |
| `zip.py` | Rebuilds the ZIP with Dialogflow-compatible forward-slash paths. |

The ZIP contains static responses for every intent, so the bot still answers **even if you never deploy the webhook**. With the webhook connected, all flows become dynamic, including the 5-question personalization flow.

## Part 1 — Import the agent (about 5 minutes)

1. Go to the [Dialogflow ES Console](https://dialogflow.cloud.google.com/) and sign in.
2. Create an agent (choose a Google Cloud project; English / `en` language).
3. Open agent **Settings** (gear icon) → **Export and Import** tab.
4. Choose **Restore from ZIP** (replaces defaults) and upload `careerguide-agent.zip`.
   - Use **Import from ZIP** instead if you want to keep your own existing intents.
5. Wait for training to finish.
6. Test in the built-in simulator on the right:
   - `hello`
   - `Tell me about Data Analyst`
   - `Skill roadmap for Android Developer`
   - `Suggest a career for me`

### Try it as a web chat immediately (live demo link)

1. In the left sidebar, click **Integrations**.
2. Find **Web Demo** under the built-in / text-based integrations and click **Enable**.
3. The dialog shows a **URL** (usually `https://bot.dialogflow.com/<id>`), an HTML embed snippet, and an agent-settings link.
4. Copy the **URL** and open it in a new tab — that is your live demo link. Share it with anyone.
5. Test there with `hello` and `Tell me about Data Analyst`.

If the link 404s: wait for training to finish, reload Integrations, and try an incognito window. IAM errors on the Integrations page mean your account needs Dialogflow access on that Google Cloud project.

**Limitation:** Web Demo shows a single plain-text response — line breaks, bullets and links are flattened. For a richer chat UI, use **Integrations → Dialogflow Messenger → Draft → Enable → copy embed code** and paste it into a web page (GitHub Pages works). Messenger gives an embed snippet rather than a standalone URL.

## Part 2 — Connect the webhook (for full dynamic behaviour)

The webhook is a tiny Node.js HTTP server with **zero npm dependencies**.

### Run locally first

```bash
cd careerguide-ai/webhook
npm test          # smoke-tests the conversation engine
npm start         # listens on http://localhost:3000
```

In another terminal, expose it over HTTPS (Dialogflow requires HTTPS). For local testing you can use ngrok:

```bash
ngrok http 3000
```

### Deploy free (Render example)

1. Push `careerguide-ai/` to a GitHub repo.
2. In Render, create a **Web Service** pointing at that repo.
3. Settings:
   - Root Directory: `careerguide-ai/webhook`
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: Free
4. Copy the service URL, for example `https://careerguide-ai.onrender.com`.
5. In Dialogflow: **Fulfillment → Webhook → Enabled**, URL = `https://careerguide-ai.onrender.com/webhook`, then **Save**.
6. The intents in the ZIP already have **"Enable webhook call for this intent"** turned on. No per-intent changes needed. If your Dialogflow project resets those flags during import, re-enable them for the intents you want to be dynamic (at minimum `Default Fallback Intent` and `Personalized`).

Alternative hosts: Google Cloud Run (use `webhook/Dockerfile`), Railway, Fly.io, or any Node host with HTTPS.

### Verify the connection

In the Dialogflow simulator, type `Suggest a career for me`. You should see "Question 1 of 5". Answer with your education, then branch, skills, interests and goal — the bot will suggest three paths at the end. If the webhook is down, the static responses from the ZIP are used instead.

## How state works

`webhook/server.js` keeps one engine instance per Dialogflow `session` id, so multi-turn flows (personalization, roadmap follow-ups, mock questions) work per user. Restarting the host clears in-memory conversations, which is fine for a demo. For production, persist the state object in a database keyed by session id.

## Regenerate after editing the bot logic

The webhook engine is generated from `../app.js` so there is only one source of truth:

```bash
cd careerguide-ai
node dialogflow/build.js
python dialogflow/zip.py
```

Then restore the new ZIP in Dialogflow. Do not edit `webhook/engine.js` by hand — it is overwritten.

## Honesty rules preserved

No invented jobs, salaries, statistics, certifications or placement guarantees. Resume reviews only use text the user pastes. Suggestions are described as guidance, not validated aptitude tests.
