import React from 'react'

function Video() {
  return (
    <section className="w-full h-screen bg-black flex items-center justify-center">
      <div className="w-full h-full">
        <div className="w-full h-full">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/E1czmX6bjFA?start=10"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}

export default Video
