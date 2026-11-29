# Borun Das â€” Academic Website

The nine pages are ready for static hosting. Visitors can read the full site without a build process. The update script uses Node.js and has no package dependencies.

## Update content

Edit the relevant records in data/publications.json, data/research.json, data/news.json, data/blog.json, or data/gallery.json. A publication's category determines its filter. Keep a submission under review until acceptance is confirmed. Dates referring to future conference venues are labeled accordingly.

Edit build.mjs for teaching, experience, awards, contact, and page structure. Edit assets/style.css for the layout. To replace the photograph placeholder, replace images/profile_pic.jpg with your new portrait.

Run `node build.mjs` from the project directory after each edit. It refreshes the homepage, section directories, and legacy .html redirects and assembles the Sites deployment in dist/. Preview with `python -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000. Check the mobile menu, filters, and changed pages.

## Version history and hosting

Commit the updated data, source files, and generated HTML and section directories together. Review locally by opening index.html directly in a browser. After approval, add the GitHub repository as a remote. Confirm its owner and visibility before pushing.

For the approved public launch, enable GitHub Pages on the root of the main branch. Subsequent pushes of rebuilt HTML deploy through Pages. Add the CNAME file only when the custom domain is ready. Configure the custom domain and DNS only after approval and verification of the Pages deployment. Keep Google Sites serving the existing domain until cutover.

## Updating the CV

The homepage and sidebar link to the same Google Drive PDF used by borundas.com. In Drive, select that file and choose File information > Manage versions > Upload new version. The website links continue to use the same file ID.
