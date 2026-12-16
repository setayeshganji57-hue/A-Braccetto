# A Braccetto – website

A small website with three pages, written in Italian:

| File | What it is |
|---|---|
| `index.html` | The homepage, with the request form at the bottom |
| `grazie.html` | The "thank you" page people see after sending the form |
| `privacy.html` | The privacy notice. **It is a DRAFT: a lawyer must check it before you publish.** |
| `css/style.css` | The look of the site: colours, fonts, spacing |
| `js/form.js` | Shows clear Italian error messages when a form field is missing |
| `images/` | Three placeholder images for the sample pages |

There is no build step, database or login. The files are the website.

---

## 1. Preview the site on your computer

**Easiest way:** double-click `index.html`. It opens in your browser.
Everything works this way except actually sending the form, which only works
once the site is on Netlify.

**Optional, closer to the real thing:** if your computer has Python (most Macs do),
open the Terminal in this folder and type:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser. Press `Ctrl + C` in the
Terminal to stop it.

---

## 2. Change the text

1. Open the page (for example `index.html`) in a plain text editor such as
   **Visual Studio Code**, **TextEdit** (Mac, in "plain text" mode) or **Notepad** (Windows).
   Do not use Word.
2. Use *Find* (`Cmd + F` / `Ctrl + F`) to locate the sentence you want to change.
3. Change only the words **between** the tags. For example, in
   `<h3>Ricordi</h3>` change only `Ricordi`.
4. Save, then refresh the page in the browser.

**Fill in the placeholders:** search every page for `[` to find all the
missing information, such as `[TEMPI DI RISPOSTA]`. Replace the brackets too.

**Form error messages** are in `index.html`, inside the form, in attributes
that start with `data-msg-`, for example:
`data-msg-missing="Inserite il nome della struttura."`
Change the text inside the quotes.

**The header and footer** are repeated on each of the three pages. If you
change them, change them in all three files.

---

## 3. Change colours and fonts

Open `css/style.css`. At the very top there is a block called `:root`.
Every colour and font on the site comes from there:

```css
--color-background: #FAF5EC;   /* cream: page background */
--color-text: #3A2A20;         /* dark brown: main text */
--color-primary: #A8452F;      /* terracotta: buttons */
--color-detail: #5F6B3C;       /* olive: details, numbers, lines */
```

Change the code after the colon (for example `#A8452F`) and save.

⚠️ **Accessibility:** text must stay readable. If you change a colour, check it
with a free contrast checker such as WebAIM's (search "WebAIM contrast checker"):
normal text needs at least **4.5 : 1** against its background.
The current colours all pass.

**Fonts:** `--font-heading` (titles) and `--font-body` (text) use fonts
already installed on each visitor's device, so nothing is downloaded. If you
want a specific font later, you'll need the font files and a licence that
allows web use. Ask a developer to add them to a `fonts/` folder.

Keep `--font-size-base` at `1.125rem` (18px) or larger.

---

## 4. Replace the sample page images

The three files in `images/` are placeholders.

1. Export your real magazine pages as **JPG** or **PNG**, about 1200 px wide,
   in portrait format (3:4 works best, e.g. 1200 × 1600 px).
2. Put them in the `images/` folder, e.g. `pagina-ricordi.jpg`.
3. In `index.html`, find the section "PAGINE DI ESEMPIO" and change:
   - `src="images/esempio-ricordi.svg"` → `src="images/pagina-ricordi.jpg"`
   - `width="600" height="800"` → the real size of your image in pixels
   - the `alt="..."` text → a short Italian description of what the page shows,
     e.g. `alt="Pagina Ricordi: foto di una classe elementare degli anni Cinquanta con domande per raccontare."`
     The alt text is read aloud to blind visitors, so don't leave the "Segnaposto" text.
4. Remove the line `[IMMAGINI DELLE PAGINE REALI DA INSERIRE]` above the images.
5. Use only images you made or have the rights to use.

---

## 5. Publish on Netlify

**Before publishing:** fill in all `[BRACKETS]` and have the privacy notice
checked by a lawyer. Then remove the dashed "BOZZA" box at the top of
`privacy.html`.

1. Create a free account at <https://www.netlify.com>.
2. In Netlify, go to **Add new site → Deploy manually**.
3. Drag **the whole folder** (the one containing `index.html`) onto the page.
   After a few seconds Netlify gives you an address like
   `something.netlify.app`.
4. **Turn on forms:** in your site, go to **Forms** and click
   **Enable form detection**. Then **upload the folder again** (Deploys →
   drag the folder again), because Netlify only finds the form during an upload.
5. Under **Forms** you should now see a form called `richiesta-copia`.
6. **Get an email for each request:** go to
   **Site configuration → Notifications → Emails and webhooks → Form submission notifications**
   and add your email address.
7. **Test it:** send the form once yourself from the live site. You should land
   on the "Grazie" page, and the request should appear under **Forms**.

Netlify's menu names change from time to time. If you can't find an item,
search for "Netlify Forms" in their documentation.

**Spam protection** is already built in: a hidden field (`bot-field`) that only
robots fill in. Netlify discards those submissions automatically.

**Your own domain** (e.g. `abraccetto.it`): in Netlify, go to **Domain management → Add a domain**.

**Updating the site later:** edit the files, then drag the folder again into
**Deploys**.

---

## What is intentionally *not* on this site

No cookies, analytics, chat, shop, blog or dark mode. The privacy notice
says the site uses no tracking. If you ever add analytics, update the privacy
notice and check whether you need a cookie banner.
