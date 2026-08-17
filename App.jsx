import React, { useState } from "react";
import "./App.css";

function App() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
      title: "Mountain Landscape",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
      title: "Beautiful Beach",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
      title: "Nature",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80",
      title: "Green Forest",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
      title: "Snow Mountain",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
      title: "Mountain View",
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
      title: "Lake View",
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80",
      title: "Forest Road",
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
      title: "Nature Valley",
    },
  ];

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <div className="logo">
          Image<span>Gallery</span>
        </div>

        <p>Explore Beautiful Moments</p>
      </header>


      {/* Main Section */}
      <main className="gallery-section">

        <div className="heading">
          <p className="small-heading">MY COLLECTION</p>

          <h1>Beautiful Image Gallery</h1>

          <p>
            Click on any image to view it in full size.
          </p>
        </div>


        {/* Gallery */}
        <div className="gallery">

          {images.map((image) => (
            <div
              className="image-card"
              key={image.id}
              onClick={() => openModal(image)}
            >

              <img
                src={image.src}
                alt={image.title}
              />

              <div className="image-overlay">
                <h3>{image.title}</h3>
                <span>🔍 View Image</span>
              </div>

            </div>
          ))}

        </div>

      </main>


      {/* Modal */}
      {selectedImage && (

        <div
          className="modal"
          onClick={closeModal}
        >

          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-button"
              onClick={closeModal}
              aria-label="Close image"
            >
              ×
            </button>

            <img
              src={selectedImage.src}
              alt={selectedImage.title}
            />

            <div className="modal-caption">
              <h2>{selectedImage.title}</h2>
              <p>Click × or outside the image to close</p>
            </div>

          </div>

        </div>

      )}


      {/* Footer */}
      <footer>
        <p>
          © 2026 ImageGallery | React.js Project
        </p>
      </footer>

    </div>
  );
}

export default App;