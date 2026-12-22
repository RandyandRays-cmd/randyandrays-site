# randyandrays-site

The website and CRM for Randy & Ray's LLC, hardscape contractor in Jacksonville and Northeast Florida.

Everything runs on Google Cloud, and GitHub publishes it automatically.

| Part | What it is | Where it runs |
| --- | --- | --- |
| Website | 15 pages: home, services, one page per service, projects, materials, about, FAQ, free estimate | Firebase Hosting |
| Quote form | The 3-step free estimate form. Every request becomes a lead | Cloud Run |
| CRM | `/admin`: a board of leads from New to Done, behind Google sign-in | Cloud Run + Firebase sign-in |
| Leads | Where requests, notes and quote amounts are kept | Firestore |
| Email alerts | An email to Randy for every quote request | Gmail |
| Deploys | Merge a pull request and the site updates itself | GitHub Actions |

The domain, DNS and email stay where they are. Only the website records change on switch day.

## Folders

- `web/src/site.mjs`: every fact about the business (phone, hours, services, areas, photos). Change it here and it changes on every page.
- `web/build.mjs`: turns that into the pages. `web/src/site.css` is the look.
- `web/static/images/`: real photos go here.
- `web/admin/`: the CRM screen.
- `api/`: the backend (quote form and CRM), with tests in `api/test`.
- `firebase.json`: hosting settings and the redirects from the old WordPress addresses.
- `.github/workflows/`: the automatic deploys.
- `scripts/setup-google-cloud.sh`: the one-time Google Cloud setup.

## Try it on your own computer

```bash
cd api && npm install && cd ..
node web/build.mjs
cd api && npm run dev
```

Open http://localhost:8080. On your own computer, leads are kept in memory only and `/admin` opens without signing in. Send a quote request, then open http://localhost:8080/admin to see it arrive.

Run the tests with `cd api && npm test`.

Check the built site with `node web/check.mjs`. It fails on a broken link, a missing image, an image over 400 KB or a page missing its basic HTML. The same check runs on every pull request as "Site check".

## One-time Google Cloud setup

Do this once, signed in as the Google account that owns the business.

1. Create a Google Cloud project and turn on billing (set a $10 budget alert).
2. Run the setup script with the project's ID:

   ```bash
   gcloud auth login
   bash scripts/setup-google-cloud.sh YOUR_PROJECT_ID
   ```

3. Do the three things it prints at the end: turn on Google sign-in, add five values in GitHub, and allow the email alerts.
4. Merge a pull request, or run the Deploy workflow by hand. The site appears at `https://YOUR_PROJECT_ID.web.app`.

Until step 3 is done, pull requests are still checked, but nothing is published.

## Everyday changes

1. Make a branch and change something. Claude Code can do it for you.
2. Open a pull request. It gets checked and gets its own preview link.
3. Merge it. A few minutes later it is live.

To add a real photo: put the file in `web/static/images/` and write its file name in the `photo` field in `web/src/site.mjs`.

To let someone into the CRM: add their Google account to the `ADMIN_EMAILS` value in GitHub and run the Deploy workflow.

## Email alerts

Every quote request is saved first, then emailed to randy@randyandrays.com. Pressing Reply writes to the customer. If the email fails, the lead is still in `/admin`, with a note in its history.

The email is sent through the company's own Gmail. A Google Workspace super administrator allows this once: admin.google.com, Security, Access and data control, API controls, Manage Domain Wide Delegation, Add new. The setup script prints the client ID and scope to paste. That scope can only send mail; it cannot read any. It covers every mailbox in the company's Workspace. To turn alerts off, delete that entry.

To send alerts to a different company mailbox, add an `ALERT_EMAIL` value in GitHub and run the Deploy workflow.

## Sales pitches

Requests that read like a sales pitch (SEO, leads, loans, website work) are saved under "Sales pitch" in `/admin` and send no email. Tick "Show sales pitches" to see them. "Not a pitch, move to New" puts one back.

If a pitch gets through, open it and press "Sales pitch". Later requests from the same phone or email are then set aside too. The wording rules are in `api/pitch.mjs`.

## Switching randyandrays.com to the new site

Do this only when the preview address looks right.

1. Firebase console, Hosting, Add custom domain: `randyandrays.com`, then `www.randyandrays.com`.
2. At the domain's DNS, add the TXT record Firebase shows and change the `A @` and `www` records to what Firebase shows. Leave MX, SPF, DKIM, DMARC and the nameservers alone, so email keeps working.
3. Firebase console, Authentication, Settings, Authorized domains: add `randyandrays.com`, so CRM sign-in works on the real address.
4. To undo, put the old `A` record back.

## Still to come

- Text to Randy the minute a request arrives, and a thank-you to the homeowner
- Photo upload on the quote form
- Quote builder with Randy's own rates, and PDF quotes
- Claude-drafted replies and follow-up reminders
