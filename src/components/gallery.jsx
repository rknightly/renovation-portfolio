import { Image } from "./image";
import React from "react";

export const Gallery = (props) => {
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
              <div className="portfolio-items">
                {props.data
                  ? props.data.map((d, i) => (
                      <div
                        key={`${d.title}-${i}`}
                        className="col-sm-6 col-md-4 col-lg-4"
                      >
                        <Image
                          title={d.title}
                          largeImage={d.largeImage}
                          smallImage={d.smallImage}
                        />
                      </div>
                    ))
                  : "Loading..."}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
