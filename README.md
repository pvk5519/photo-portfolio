# In Plain Sight — photo portfolio

A responsive gallery for GitHub Pages with collection filters, a featured photo, and a full-screen keyboard-friendly viewer. It needs no server, API key, or Git command for everyday uploads.

## Publish once

1. Extract the ZIP. Create a repository on GitHub called `photo-portfolio`. On GitHub Free, use a **public** repository for Pages.
2. On Windows, open the extracted `photo-portfolio` folder, select **the files and folders inside** it and drag them into GitHub's **Add file → Upload files** screen. Click **Commit changes**. The repository root should show `index.html`, `gallery.json`, `_config.yml`, `_data/`, `assets/` and `photos/`. Don't upload the ZIP itself, nest the whole project in an extra folder, or add a `.nojekyll` file.
3. In the repository, open **Settings → Pages**. Choose **Deploy from a branch**, select **main** and **/(root)**, then save. GitHub will show the public URL on that page when it publishes.
4. You can open `index.html` locally for a sample preview. Your own uploads appear in the deployed gallery after the Pages build.

[GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Add photos

1. In your repository, open `photos/` and then the collection you want, such as `Landscapes`. Choose **Add file → Upload files** and drag in your photos. Commit the upload.
2. A new Pages build adds those photos automatically. No HTML or gallery list to edit. The sample gallery disappears after your first real upload.
3. To add a collection, make a folder under `photos/` (upload a folder from your computer or use GitHub's **Create new file** with a path such as `photos/Portraits/UPLOAD-HERE.txt`). Folder names become filter labels.

Tips:
- Use JPG, JPEG, PNG, WebP, AVIF, or GIF. For photographs, JPG or WebP at about 1600–2400 pixels on the long edge is a good starting point. GitHub browser uploads are limited to 25 MiB per file.
- Name files for their captions, e.g. `quiet-morning.jpg`. Within a folder, `01-quiet-morning.jpg` and `02-blue-hour.jpg` control order without showing numbers in captions. To feature a particular photo, start its filename with `cover-`, e.g. `cover-blue-hour.jpg`.
- For a custom caption or meaningful alt text, edit `_data/captions.yml` and replace the example with your actual file path. Keep the indentation and remove the final `{}` when adding entries.
- To change your displayed name, intro, or About text, edit `settings.js`. The optional email is blank by default.
- Only upload photos you intend to make public. Export web copies with GPS and other sensitive metadata removed, and get permission before sharing work or client photos.

[Sample photo sources](ASSET-CREDITS.md)

## Edit engineering projects

Open `projects.js` in GitHub and click the pencil to edit. Each entry has a title, short description, category, and tool tags. Duplicate an entry to add one, and keep the surrounding quotes and commas.

To add a project photo, upload it into `project-media/`. In the matching entry, set `image: "project-media/your-photo.jpg"` and set `imageAlt` to a short description of what the photo shows. Leave the image blank to keep the diagram. Project photos are separate from the photography gallery. Only publish images and project details you have permission to share.
