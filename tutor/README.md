# Physics Rooms AI tutor

A small Cloudflare Worker that sits between the website and Claude. Students' questions
go to this Worker, which adds the topic they are studying and asks Claude. The Anthropic
API key is stored here as a secret, so it never appears in the public website.

## What you need
- A free Cloudflare account: https://dash.cloudflare.com/sign-up
- An Anthropic API key with some credit: https://console.anthropic.com (Settings → API keys)
- Node.js on your computer (https://nodejs.org), for the one-time deploy below

## Deploy (about 10 minutes, once)
In a terminal, inside this `tutor` folder:

    npm install
    npx wrangler login                       # opens the browser to sign in to Cloudflare
    npx wrangler secret put ANTHROPIC_API_KEY  # paste the API key when asked
    npx wrangler deploy

The last command prints the tutor's address, like
`https://physics-rooms-tutor.<your-name>.workers.dev`.

## Switch the chat on
Open `config.js` in the repository root on GitHub, press the pencil, and paste that address:

    tutorUrl: 'https://physics-rooms-tutor.<your-name>.workers.dev',

Commit. The chat boxes on the site start answering within a minute or two.

## Settings (wrangler.toml)
- `ALLOWED_ORIGINS`: websites allowed to use the tutor. Other sites get refused, so nobody can use your key from elsewhere.
- `MODEL`: the Claude model. `claude-opus-5-5` gives the best explanations. `claude-haiku-5-5` is far cheaper (around 40 times) and still good for simple doubts.
- `HOURLY_LIMIT`: questions one visitor may ask per hour (default 30).

After changing a setting, run `npx wrangler deploy` again.

## Cost
You pay Anthropic per question. With `claude-opus-5-5` a typical question and answer costs
about one to two US cents; with `claude-haiku-5-5` well under a tenth of a cent. Set a monthly
spend limit in the Anthropic Console (Settings → Limits) so the bill can never surprise you.
