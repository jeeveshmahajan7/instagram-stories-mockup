import { useEffect, useState } from "react";
import stories from "../data/stories";

const StoryViewer = ({ currentIndex, setCurrentIndex }) => {
  const [direction, setDirection] = useState("next");
  const [isInitial, setIsInitial] = useState(true);

  const closeViewer = () => setCurrentIndex(null);

  const goNext = () => {
    setIsInitial(false);
    setDirection("next");
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(null);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setIsInitial(false);
      setDirection("prev");
      setCurrentIndex(currentIndex - 1);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      goNext();
    }, 5000);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <>
      <div className="story-viewer">
        <div className="progress-container">
          <div key={currentIndex} className="progress-bar" />
        </div>

        <div className="tap-zone left" onClick={goPrev} />
        <div className="tap-zone right" onClick={goNext} />

        <div
          className={`story-media story-slide ${
            isInitial ? "no-anim" : direction
          }`}
          key={currentIndex}
        >
          <img
            src={stories[currentIndex].image}
            alt={`Story ${currentIndex + 1}`}
          />
        </div>

        <button className="close-btn" onClick={closeViewer}>
          ✕
        </button>
      </div>
    </>
  );
};

export default StoryViewer;
