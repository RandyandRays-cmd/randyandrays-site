# Randy & Ray's site

Website and CRM for Randy & Ray's LLC, a hardscape contractor in Jacksonville and Northeast Florida. Owner: Randy Metzger.

## Rules

- Everything runs on Google Cloud products only: Firebase Hosting (site), Cloud Run (backend in `api/`), Firestore (leads), Firebase Authentication (Google sign-in for `/admin`). Do not add other vendors without asking.
- Every change goes through a pull request. Merging to `main` deploys (see `.github/workflows/deploy.yml`). Never deploy by hand.
- Business facts live in `web/src/site.mjs` and nowhere else. Do not hard-code the phone, hours or areas in pages.
- No invented reviews, licence numbers, prices or project stories. Leave a field empty until Randy supplies it.
- Browsers never talk to Firestore. All reads and writes go through `api/`, which checks the signed-in admin against `ADMIN_EMAILS`.
- The public site has no build dependencies: `node web/build.mjs` writes `web/dist`. Keep it that way unless there is a strong reason.
- Mobile first. Randy uses `/admin` on his phone at job sites.

## Commands

- Build the site: `node web/build.mjs`
- Run everything locally: `cd api && npm run dev` (in-memory leads, no sign-in), then http://localhost:8080
- Check the built site: `node web/check.mjs` (links, images under 400 KB, basic HTML). Shrink photos before adding them.
- Tests: `cd api && npm test`

## Voice

Write like Randy talks to a homeowner on site: plain, direct, practical. Short sentences. Name the real material and the real neighbourhood. No hype words ("stunning", "elevate", "dream"). Never promise prices or dates.

## Facts

Phone (904) 874-5800. Email randy@randyandrays.com. Hours Mon to Fri, 7:30am to 4:30pm. Up to a 5-year craftsmanship warranty. Reply within one business day. No vendor sales solicitations through the estimate request (homeowners, general contractors and commercial customers are all welcome).

Open items for Randy: founding year (2003 on the old homepage, 2005 implied by the About story), licence number, real photos, real customer reviews.
