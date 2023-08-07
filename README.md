# Lambourg Renovations, LLC Portfolio

Made using [this template](https://github.com/issaafalkattan/React-Landing-Page-Template)

## Usage
1. npm install
2. npm install -g netlify-cli
3. netlify dev

## Design
- Frontend: ReactJS
- Backend: Netlify
  - Content Storage: Google Drive stores images for gallery.
  - Netlify function (getImageURLs) uses Google Drive API to get the list of URLs for the images in the (public) Drive folder.
  - EmailJS sends emails for "Contact Us" form.
