#!/usr/bin/env bash
# One-time Google Cloud setup for randyandrays.com.
# Run it once, signed in to gcloud as the Google account that owns the project:
#
#   bash scripts/setup-google-cloud.sh PROJECT_ID
#
# It is safe to run again: steps that are already done are skipped.
# It does not touch the domain, DNS or email.
set -euo pipefail

PROJECT="${1:?Usage: bash scripts/setup-google-cloud.sh PROJECT_ID}"
# Spelled exactly as GitHub reports it: the deploy sign-in compares it letter for letter.
REPO="${GITHUB_REPO:-RandyandRays-cmd/randyandrays-site}"
REGION="us-east1"
DEPLOY_SA="github-deploy@$PROJECT.iam.gserviceaccount.com"
RUN_SA="rr-api@$PROJECT.iam.gserviceaccount.com"

say() { printf '\n\033[1m%s\033[0m\n' "$*"; }
g() { gcloud --project "$PROJECT" --quiet "$@"; }

say "1/7 Checking the project and billing"
NUMBER="$(gcloud projects describe "$PROJECT" --format='value(projectNumber)')"
if [ "$(gcloud billing projects describe "$PROJECT" --format='value(billingEnabled)')" != "True" ]; then
  echo "Billing is not turned on for $PROJECT. Turn it on, then run this again:"
  echo "  https://console.cloud.google.com/billing/linkedaccount?project=$PROJECT"
  exit 1
fi

say "2/7 Turning on the Google services the site uses"
g services enable run.googleapis.com artifactregistry.googleapis.com firestore.googleapis.com \
  firebase.googleapis.com firebasehosting.googleapis.com firebaserules.googleapis.com \
  identitytoolkit.googleapis.com iam.googleapis.com iamcredentials.googleapis.com \
  gmail.googleapis.com sts.googleapis.com cloudresourcemanager.googleapis.com serviceusage.googleapis.com

say "3/7 Creating the database and the place the backend is stored"
g firestore databases describe --database='(default)' >/dev/null 2>&1 \
  || g firestore databases create --location="$REGION"
g artifacts repositories describe rr --location="$REGION" >/dev/null 2>&1 \
  || g artifacts repositories create rr --repository-format=docker --location="$REGION" \
       --description="Randy & Ray's backend"

say "4/7 Creating the two robot accounts (one runs the backend, one deploys)"
g iam service-accounts describe "$RUN_SA" >/dev/null 2>&1 \
  || g iam service-accounts create rr-api --display-name="Randy & Ray's backend"
g iam service-accounts describe "$DEPLOY_SA" >/dev/null 2>&1 \
  || g iam service-accounts create github-deploy --display-name="GitHub deploys"
sleep 5
grant() { g projects add-iam-policy-binding "$PROJECT" --member="serviceAccount:$1" --role="$2" --condition=None >/dev/null; }
grant "$RUN_SA" roles/datastore.user
# Lets the backend sign its own request to send email alerts, so no key is stored.
g iam service-accounts add-iam-policy-binding "$RUN_SA" \
  --member="serviceAccount:$RUN_SA" --role=roles/iam.serviceAccountTokenCreator >/dev/null
for role in roles/run.admin roles/artifactregistry.writer roles/firebasehosting.admin \
            roles/firebaserules.admin roles/firebase.viewer roles/serviceusage.serviceUsageConsumer; do
  grant "$DEPLOY_SA" "$role"
done
g iam service-accounts add-iam-policy-binding "$RUN_SA" \
  --member="serviceAccount:$DEPLOY_SA" --role=roles/iam.serviceAccountUser >/dev/null

say "5/7 Letting GitHub ($REPO) deploy without a stored password"
g iam workload-identity-pools describe github --location=global >/dev/null 2>&1 \
  || g iam workload-identity-pools create github --location=global --display-name="GitHub"
g iam workload-identity-pools providers describe github --location=global --workload-identity-pool=github >/dev/null 2>&1 \
  || g iam workload-identity-pools providers create-oidc github --location=global --workload-identity-pool=github \
       --issuer-uri="https://token.actions.githubusercontent.com" \
       --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository" \
       --attribute-condition="assertion.repository=='$REPO'"
POOL="projects/$NUMBER/locations/global/workloadIdentityPools/github"
g iam service-accounts add-iam-policy-binding "$DEPLOY_SA" \
  --member="principalSet://iam.googleapis.com/$POOL/attribute.repository/$REPO" \
  --role=roles/iam.workloadIdentityUser >/dev/null

say "6/7 Adding Firebase (website hosting and Google sign-in)"
TOKEN="$(gcloud auth print-access-token)"
fb() { curl -sS -H "Authorization: Bearer $TOKEN" -H "x-goog-user-project: $PROJECT" -H "Content-Type: application/json" "$@"; }
if ! fb "https://firebase.googleapis.com/v1beta1/projects/$PROJECT" | grep -q '"projectId"'; then
  fb -X POST "https://firebase.googleapis.com/v1beta1/projects/$PROJECT:addFirebase" -d '{}' >/dev/null
  echo "Waiting for Firebase to finish..."
  for _ in $(seq 1 30); do
    fb "https://firebase.googleapis.com/v1beta1/projects/$PROJECT" | grep -q '"projectId"' && break
    sleep 4
  done
fi
if ! fb "https://firebase.googleapis.com/v1beta1/projects/$PROJECT/webApps" | grep -q '"appId"'; then
  fb -X POST "https://firebase.googleapis.com/v1beta1/projects/$PROJECT/webApps" -d '{"displayName":"Randy & Rays website"}' >/dev/null
  sleep 15
fi
APP_ID="$(fb "https://firebase.googleapis.com/v1beta1/projects/$PROJECT/webApps" | sed -n 's/.*"appId": *"\([^"]*\)".*/\1/p' | head -1)"
API_KEY=""
if [ -n "$APP_ID" ]; then
  API_KEY="$(fb "https://firebase.googleapis.com/v1beta1/projects/$PROJECT/webApps/$APP_ID/config" | sed -n 's/.*"apiKey": *"\([^"]*\)".*/\1/p' | head -1)"
fi

RUN_SA_ID="$(g iam service-accounts describe "$RUN_SA" --format='value(uniqueId)')"

say "7/7 Done. Three things left to do by hand."
cat <<DONE

A) Turn on Google sign-in for the CRM (two clicks):
   https://console.firebase.google.com/project/$PROJECT/authentication/providers
   Click "Get started" if asked, then Google, Enable, Save.

B) Add these five values in GitHub:
   https://github.com/$REPO/settings/variables/actions  (the "Variables" tab, "New repository variable")

   GCP_PROJECT_ID                  $PROJECT
   GCP_WORKLOAD_IDENTITY_PROVIDER  $POOL/providers/github
   GCP_DEPLOY_SERVICE_ACCOUNT      $DEPLOY_SA
   FIREBASE_WEB_API_KEY            ${API_KEY:-(not found: copy "apiKey" from Firebase console > Project settings > Your apps)}
   ADMIN_EMAILS                    the Google accounts allowed into the CRM, separated by commas

   Or, with the GitHub CLI:
   gh variable set GCP_PROJECT_ID -R $REPO -b "$PROJECT"
   gh variable set GCP_WORKLOAD_IDENTITY_PROVIDER -R $REPO -b "$POOL/providers/github"
   gh variable set GCP_DEPLOY_SERVICE_ACCOUNT -R $REPO -b "$DEPLOY_SA"
   gh variable set FIREBASE_WEB_API_KEY -R $REPO -b "$API_KEY"
   gh variable set ADMIN_EMAILS -R $REPO -b "randy@example.com,helper@example.com"

C) Allow the email alerts, signed in as a Google Workspace super administrator:
   https://admin.google.com/ac/owl/domainwidedelegation
   Click "Add new", paste these two values, then Authorize.

   Client ID      $RUN_SA_ID
   OAuth scopes   https://www.googleapis.com/auth/gmail.send

Then merge a pull request (or run the Deploy workflow by hand) and the site
goes live at https://$PROJECT.web.app
DONE
