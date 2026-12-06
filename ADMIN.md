# Blog admin and server guide

Write and publish **Insights** articles yourself at **`/admin`**. 100% free, built into this site, no outside services.

## Where articles are stored
Everything lives in **one folder on the server** (set by `BLOG_DATA_DIR`, default `./data`):

| What | File |
|---|---|
| All articles (title, text, tags, category, author, dates, draft/published) | `data/blog.db` (one SQLite file) |
| Uploaded images (shrunk to `.webp` automatically) | `data/uploads/` (shown on the site at `/uploads/<file>`) |

- Publishing is **instant**: the article appears on `/insights` the moment you click Publish.
- The `data` folder is **not** in Git, so pushing new code never overwrites your articles.
- You can open `blog.db` with any free SQLite viewer, for example [DB Browser for SQLite](https://sqlitebrowser.org).
- **Back up this one folder and you have backed up the whole blog.**

## Using the admin
1. Open `/admin` and sign in with the admin password.
2. Click **+ New article**, add a title and short summary, and write in the editor:
   - Text style (Normal, Heading 1 to 3), bold, italic, underline, strikethrough, highlight, text color
   - **Link** button (or Ctrl+K): pick a page on our site, paste another website, or an email/phone
   - Align left, center, right, justify; bulleted and numbered lists; quotes; divider lines
   - **Image** button, or drag and drop / paste an image into the text
   - **Shape** button: lines, circles, squares, boxes, triangles, diamonds, stars, arrows, check marks
   - Undo / redo (Ctrl+Z / Ctrl+Y)
3. On the right: cover image, category, tags (type and press Enter), author and web address.
4. **Save draft** (hidden from the site) or **Publish**. To take an article down, click **Unpublish** or **Delete**.

---

## Deploying on your own server

**Needs:** a Linux server (Ubuntu recommended) with **Node.js 20 or newer**, and a domain pointing to it.

### First time
```bash
# 1. Get the code
git clone https://github.com/Maxiatef/kemetmediagroup.git /var/www/kemet
cd /var/www/kemet

# 2. Create the data folder OUTSIDE the app folder
sudo mkdir -p /var/kemet-data && sudo chown $USER /var/kemet-data

# 3. Settings: copy the example and fill in ADMIN_PASSWORD, ADMIN_SECRET, BLOG_DATA_DIR=/var/kemet-data
cp .env.example .env.local
nano .env.local

# 4. Install, build and start (PM2 keeps it running and restarts it after a reboot)
npm ci
npm run build
sudo npm i -g pm2
pm2 start npm --name kemet -- start
pm2 save && pm2 startup
```
The site now runs on port **3000**. Put **Nginx** (or Caddy) in front of it for your domain and free HTTPS
(Let's Encrypt via `certbot`). Allow uploads up to 15 MB in Nginx: `client_max_body_size 15m;`

### Updating the site after code changes
```bash
cd /var/www/kemet && git pull && npm ci && npm run build && pm2 restart kemet
```
Your articles in `/var/kemet-data` are untouched.

### Daily backups (free)
Add this with `crontab -e` to keep 30 days of copies:
```bash
0 3 * * * tar -czf /var/backups/kemet-blog-$(date +\%F).tgz -C /var/kemet-data . && find /var/backups -name 'kemet-blog-*.tgz' -mtime +30 -delete
```
For extra safety, also copy backups off the server (another machine, Google Drive, etc.).

---

## If someone gets into the admin
1. **Lock them out:** change `ADMIN_PASSWORD` **and** `ADMIN_SECRET` in `.env.local`, then `pm2 restart kemet`.
   A new `ADMIN_SECRET` signs everyone out instantly.
2. **Take the bad content down:** sign in and **Delete** or **Unpublish** the articles,
   or restore the last clean backup:
   ```bash
   pm2 stop kemet
   rm -rf /var/kemet-data/* && tar -xzf /var/backups/kemet-blog-YYYY-MM-DD.tgz -C /var/kemet-data
   pm2 start kemet
   ```
3. **Check the server:** change your server/SSH passwords, make sure only you have SSH access,
   and keep the system updated (`sudo apt update && sudo apt upgrade`).

## Local password
Your local admin password is in `.env.local` (not committed to GitHub). Change it there any time.
