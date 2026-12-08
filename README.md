# In Plain Sight · Engineering portfolio

GitHub Pages serves the site from the root of `main`. The homepage links to one gallery per project. Pictures remain visible without JavaScript; the image viewer is an optional enhancement.

- Edit project titles, descriptions, and cover art in `_data/engineering_projects.json`.
- Put WebP photo copies in `assets/` and update `_data/engineering_photos.json` with a caption, alt text, and the exact project collection name.
- Add click-to-play MP4 videos and WebP preview images to `assets/`. List them by project in `_data/engineering_videos.json`.
- Project routes live in `galleries/`; `_layouts/project_gallery.html` renders the photos and videos together. Update a card’s photo or video count when adding media.
- Keep the original media off the public repository. Remove GPS metadata from web copies.
