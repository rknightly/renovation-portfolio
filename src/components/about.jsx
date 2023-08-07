import React from "react";

export const About = (props) => {
  return (
    <div id="about" className="section">
      <div className="container">
        <div className="row">
          <div className="col-xs-12 col-md-2">
            {" "}
          </div>
          <div className="col-xs-12 col-md-8">
            <div className="about-text">
              <div className="section-title">
                <h2>About Us</h2> 
                { // Paragraphs of text
                props.data ?
                  props.data.text.map((text, i) => <p key={i}>{text}</p>) : null
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
