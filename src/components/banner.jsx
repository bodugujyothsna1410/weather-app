import React from 'react';

const Banner = () => {  
    return (
        <div className="bannerSection">
            <div className="gentsBanner">
                <img src="assets/gents_banner.jpg" alt="banner" />

            </div>
            <div className='girlsBanner'>
                <img src= "assets/womens_banner.jpg" alt="banner" />
            </div>
        
        </div>
    );
}

export default Banner;