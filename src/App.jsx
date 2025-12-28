import { useState } from "react";
import StoriesList from "./components/StoriesList";
import StoryViewer from "./components/StoryViewer";

import "./App.css";

function App() {
  const [currentIndex, setCurrentIndex] = useState(null);

  return (
    <>
      <div className="app">
        <StoriesList setCurrentIndex={setCurrentIndex} />

        {currentIndex !== null && (
          <StoryViewer
            currentIndex={currentIndex}
            setCurrentIndex={setCurrentIndex}
          />
        )}
      </div>
    </>
  );
}

export default App;
