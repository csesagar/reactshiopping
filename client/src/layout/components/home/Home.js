import React from 'react';
import homeVideo from "../../../assets/1.mp4";

let Home=()=> {
  return (
   <React.Fragment>
            <div className="landing-page">
                <video className="landing-page-video" autoPlay muted loop playsInline aria-hidden="true" tabIndex="-1">
                    <source src={homeVideo} type="video/mp4"/>
                </video>
                <div className="wrapper">
                    <div className="d-flex flex-column justify-content-center align-items-center text-center h-100">
                        <h5 className="display-3">Shopping React App</h5>
                        <p>Discover styles for every occasion, with clothing and accessories for men, women, and kids. Explore the latest looks, find your favorites, and enjoy a simple, seamless shopping experience.</p>
                    </div>
                </div>
            </div>
        </React.Fragment>
  );
}

export default Home;
