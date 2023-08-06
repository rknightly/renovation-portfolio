import { React, createRef, useEffect } from "react";
import ImageGallery from "react-image-gallery";

import "react-image-gallery/styles/css/image-gallery.css";

export const Gallery = (props) => {

  const gallery = createRef();

  const images = [1, 2, 3, 4].map(i => {
    return {
      original: `img/gallery/00${i}.jpg`,
      thumbnail: `img/gallery/00${i}.jpg`,
      originalHeight: 500
    }
  });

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
