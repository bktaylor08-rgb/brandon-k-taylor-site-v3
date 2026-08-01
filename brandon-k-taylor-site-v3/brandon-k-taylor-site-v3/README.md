# Brandon K. Taylor Website — Version 1 Foundation

A responsive Next.js App Router website prepared for deployment to Vercel and connection to `brandonktaylor.com`.

## Included
- Approved homepage rebuilt as editable HTML/CSS
- About, Priorities, News, Events, Volunteer, Resources, Gallery, and Contact routes
- Shared header, footer, metadata, accessibility skip link, and responsive layout
- Real headshot and approved Leadership in Action photos
- Placeholder Formspree endpoints for newsletter, volunteer, and contact forms
- Privacy, accessibility, and terms placeholders

## Run locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Before launch
1. Replace every `https://formspree.io/f/REPLACE_ME` with your form endpoint or another form service.
2. Replace placeholder social-media links and confirm the email address.
3. Verify every event date, location, and RSVP destination.
4. Replace placeholder legal text with reviewed policies.
5. Add final news articles, resources, and photo captions.

## Deploy with GitHub and Vercel
1. Create a GitHub repository named `brandon-k-taylor-site`.
2. Upload this project's contents to the repository root.
3. In Vercel, choose **Add New → Project**, import the GitHub repository, and deploy.
4. In the Vercel project, open **Settings → Domains** and add:
   - `brandonktaylor.com`
   - `www.brandonktaylor.com`
5. Copy the DNS values Vercel provides into Porkbun DNS. Do not delete email-related MX/TXT records.
6. Choose one domain as primary and redirect the other.

## Note
The package could not be dependency-installed in the creation environment because its internal npm mirror did not provide the public Next.js packages. Vercel and a normal local npm connection should install the declared public dependencies.
