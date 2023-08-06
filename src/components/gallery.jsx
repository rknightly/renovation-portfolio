import { React, createRef, useEffect, useState } from "react";
import ImageGallery from "react-image-gallery";

import "react-image-gallery/styles/css/image-gallery.css";

export const Gallery = (props) => {

  const [photoURLs, setPhotoURLs] = useState([]);

  // ID of folder in google drive containing photos
  const folderId = 'REMOVED_DRIVE_FOLDER_ID';

  // API URL to fetch the image URLs for the gallery
  const apiUrl = `api/getImageURLs/?folderId=${folderId}`;

  // Fetch photo URLs from Netlify function
  useEffect(() => {
    async function fetchPhotoURLs() {
      try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.error) {
          console.error('Error fetching data:', data.error);
          return;
        }

        setPhotoURLs(data);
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
