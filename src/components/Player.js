import React from 'react';
import Controls from './Controls';
import '../styles/Player.css';

const Player = ({
  song,
  isPlaying,
  onPlayPause,
  onNext,
  onPrevious,
  progress,
  onProgressChange,
  isLiked,
  isDisliked,
  onLike,
  onDislike,
  onShare,
  onSubscribe,
  onDownload
}) => {
  return (
    <div className="player">
      <div className="player-card">
        <div className="album-art">
          {song.youtubeId ? (
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${song.youtubeId}?autoplay=${isPlaying ? 1 : 0}&controls=0&modestbranding=1`}
              title={song.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <>
              <img src={song.cover} alt={song.title} className={isPlaying ? 'playing' : ''} />
              <div className="album-overlay"></div>
            </>
          )}
        </div>

        <div className="song-info">
          <h2 className="song-title">{song.title}</h2>
          <p className="artist-name">{song.artist}</p>
        </div>

        <div className="progress-container">
          <span className="time">0:00</span>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => onProgressChange(e.target.value)}
              className="progress-slider"
            />
          </div>
          <span className="time">{song.duration}</span>
        </div>

        <Controls
          isPlaying={isPlaying}
          onPlayPause={onPlayPause}
          onNext={onNext}
          onPrevious={onPrevious}
        />

        <div className="action-buttons">
          <button 
            className={`action-btn like-btn ${isLiked ? 'active' : ''}`}
            onClick={onLike}
            title="Like"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>

          <button 
            className={`action-btn dislike-btn ${isDisliked ? 'active' : ''}`}
            onClick={onDislike}
            title="Dislike"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill={isDisliked ? 'currentColor' : 'none'} stroke="currentColor">
              <path d="M3.16 19.39a5.5 5.5 0 0 0 7.78 0L12 18.33l1.06 1.06a5.5 5.5 0 0 0 7.78-7.78l-1.06-1.06L12 2.77 4.22 10.55l-1.06 1.06a5.5 5.5 0 0 0 0 7.78z"></path>
            </svg>
          </button>

          <button 
            className="action-btn share-btn"
            onClick={onShare}
            title="Share"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
              <polyline points="16 6 12 2 8 6"></polyline>
              <line x1="12" y1="2" x2="12" y2="15"></line>
            </svg>
          </button>

          <button 
            className="action-btn subscribe-btn"
            onClick={onSubscribe}
            title="Subscribe"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"></path>
              <polyline points="9 9 12 12 15 9"></polyline>
            </svg>
          </button>

          <button 
            className="action-btn download-btn"
            onClick={onDownload}
            title="Download"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </button>
        </div>

        <div className="volume-control">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          </svg>
          <input type="range" min="0" max="100" defaultValue="70" className="volume-slider" />
        </div>
      </div>
    </div>
  );
};

export default Player;
