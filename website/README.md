# SYN Main Site Worker

Dedicated Cloudflare Worker for the official SYN Main Site.

- Worker: `synai-main-website`
- Intended hostname: `synai.loc.cc`
- Health endpoint: `/health`
- Cloudflare CLI: `cf` only
- Project root: `website/`

## Local development

Run from this directory:

```sh
npm install
npx cf dev
```

## Build and deploy

```sh
npx cf build
npx cf deploy --dry-run
npx cf deploy
```

CI authentication uses GitHub Actions secrets:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Never place token values in this repository.

Attach the custom domain only after confirming the Cloudflare account owns `synai.loc.cc`. Blogger and Personal Site stay separate.
