import React from 'react'
import './Videoplayer.css'

function Videoplayer() {
  return (
    
    <div className='video-background'>
       
      <video autoPlay muted loop   width="100%" playbackRate="0.1" 
        height="100%" playsInline className="video">
        <source src="Untitled design2.mp4" type="video/mp4" />
      </video>
      </div>
    
  );
};

export default Videoplayer