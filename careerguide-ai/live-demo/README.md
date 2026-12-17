# Live demo page (Dialogflow Messenger)

`index.html` here is a ready-to-publish page containing your Dialogflow Messenger embed code.

## Publish on GitHub Pages

1. Create a GitHub repository and push the **`careerguide-ai`** folder as the repository root.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main`, folder: **/ (root)**
   - Save.
4. Wait 1–2 minutes, then open:

   `https://<your-username>.github.io/<repo-name>/live-demo/`

5. Share that URL. There is no `bot.dialogflow.com` certificate warning because the chat loads inside your own HTTPS page.

## Test locally

```bash
cd careerguide-ai/live-demo
python -m http.server 8000
# open http://localhost:8000
```

The Messenger widget appears as a chat bubble in the bottom-right corner.

## Change the agent

If you recreate the agent, replace the `agent-id` value in `index.html` with the new ID from Dialogflow's **Integrations → Dialogflow Messenger** embed code. Keep `intent="WELCOME"` so the welcome message fires.

## Note

The widget uses the agent's static responses by default. If you deployed the webhook from `../webhook/` and enabled it in **Fulfillment**, the chat will use the dynamic conversation engine (personalization, mock questions, follow-ups).
