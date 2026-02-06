import React from 'react';
import '../styles/Controls.css';

const Controls = ({ isPlaying, onPlayPause, onNext, onPrevious }) => {
  return (
    <div className="controls">
      <button className="control-btn" onClick={onPrevious} title="Previous">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="7 6 7 18 17 12"></polygon>
          <polygon points="17 6 17 18 27 12"></polygon>
        </svg>
      </button>

      <button className="control-btn play-btn" onClick={onPlayPause} title={isPlaying ? 'Pause' : 'Play'}>
        {isPlaying ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16"></rect>
            <rect x="14" y="4" width="4" height="16"></rect>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21"></polygon>
          </svg>
        )}
      </button>

      <button className="control-btn" onClick={onNext} title="Next">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="7 6 7 18 17 12"></polygon>
          <polygon points="17 6 17 18 27 12"></polygon>
        </svg>
      </button>
    </div>
  );
};

export default Controls;
