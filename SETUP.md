# Setting up your business website

This is the list of things we need from you to get your site live. Most of it is sending us your words and photos, and one short account sign-up for the contact form.

## 1. Send us your content

- [ ] **Business name**, your town, and the **neighbourhoods you serve**
- [ ] **Phone and email** for customers, and your Instagram if you have one
- [ ] **Services and prices**: for each package, a name, the price, and what's included. Tell us which one to highlight as the most popular
- [ ] **Why choose you**: 3–6 short points (insured, background-checked, photo updates, years of experience…)
- [ ] **3–8 reviews** with first name and neighbourhood. Google reviews you've received are perfect (ask permission first)
- [ ] **Common questions** customers ask you, with your answers
- [ ] **Photos**: 4–8 photos of you at work. Send the original files (full size, not screenshots or photos sent over WhatsApp/Facebook). Photos taken in daylight, with your phone held sideways, work best.

## 2. Get messages from your form (5 minutes)

So that messages from your website land straight in your inbox:

1. Sign up for a free account at [formspree.io](https://formspree.io) **using the email address where you want to receive messages**.
2. Click **+ New Form**, name it "Website", and click **Create Form**.
3. Copy the form's endpoint (it looks like `https://formspree.io/f/abcd1234`) and **send it to us**.
4. After launch, send yourself a test message from the site. The first one asks you to confirm your email.

Skip this and the form still works: it opens the visitor's own email app with the message filled in. That's fine to start with, but some visitors won't finish sending it.

## 3. Your web address

- [ ] **Already have a domain** (like `yourbusiness.ca`)? Tell us where you bought it (GoDaddy, Namecheap, Squarespace, Google…). We'll send you two records to add, or you can add us as a user on the account.
- [ ] **Don't have one?** Tell us the name you'd like and we'll check it's available. Expect about $15–25 a year.

## 4. After launch

New prices, a new area or fresh reviews? Send us the change and we'll update it.

---

## Developer steps

Everything above goes in [`src/site.config.ts`](src/site.config.ts): the endpoint in `formEndpoint`. Photos: put the originals in `/photos`, run `npm run images`, and use the printed paths. Page title and link-preview text: [`index.html`](index.html). Details in [README.md](README.md).

**Before launch, and after every change:** run `npm run check:mobile` and look at the 360px screenshots. It must pass. See the "Phone-width check" section in the README.
