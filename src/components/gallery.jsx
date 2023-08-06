import { React, createRef, useEffect, useState } from "react";
import ImageGallery from "react-image-gallery";

import "react-image-gallery/styles/css/image-gallery.css";

export const Gallery = (props) => {

  const [photoURLs, setPhotoURLs] = useState([]);

// Replace 'YOUR_API_KEY' and 'FOLDER_ID' with your actual API key and folder ID.
const apiKey = 'REMOVED_GOOGLE_API_KEY';
const folderId = 'REMOVED_DRIVE_FOLDER_ID';

// URL to fetch files in the folder using the Drive API.
const apiUrl = `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents&key=${apiKey}`;

  // Fetch photo URLs from google drive
  useEffect(() => {
    async function fetchPhotoURLs() {
      try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.error) {
          console.error('Error fetching data:', data.error);
          return;
        }

        const photoURLs = data.files
          .filter((file) => file.mimeType.startsWith('image/'))
          .map((file) => `http://drive.google.com/uc?export=view&id=${file.id}`);

        setPhotoURLs(photoURLs);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }

    fetchPhotoURLs();
  }, [apiUrl]);

  // Reference to the ImageGallery component
  const gallery = createRef();

  // List of image metadata for the ImageGallery
  const images = photoURLs.map(url => {
    return {
      original: url,
      thumbnail: url,
      originalHeight: 500
    }
  });

  // "Play" the image gallery so the images auto-cycle
  useEffect(() => {
    if (gallery.current) {
      gallery.current.play();
    }
  }, [gallery]);

  return (
    <div id="portfolio" className="section">
      <div className="container">
        <div className="row">
          <div className="col-xs-12 col-md-2">
            {" "}
          </div>
          <div className="col-xs-12 col-md-8">
            <div className="section-title">
              <h2>Work Samples</h2>
            </div>
            <div className="row">
              <ImageGallery items={images} originalHeight={500} ref={gallery}/>;
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
