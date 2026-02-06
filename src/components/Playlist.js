import React from 'react';
import '../styles/Playlist.css';

const Playlist = ({ songs, currentSongIndex, onSongSelect }) => {
  const getYouTubeThumbnail = (youtubeId) => {
    return `https://i.ytimg.com/vi/${youtubeId}/default.jpg`;
  };

  return (
    <div className="playlist">
      <div className="playlist-header">
        <h3>Playlist</h3>
        <span className="song-count">{songs.length} songs</span>
      </div>

      <div className="playlist-items">
        {songs.map((song, index) => (
          <div
            key={song.id}
            className={`playlist-item ${index === currentSongIndex ? 'active' : ''}`}
            onClick={() => onSongSelect(index)}
          >
            <div className="item-image">
              <img 
                src={song.youtubeId ? getYouTubeThumbnail(song.youtubeId) : song.cover} 
                alt={song.title} 
              />
              {index === currentSongIndex && (
                <div className="now-playing-indicator">
                  <div className="bar"></div>
                  <div className="bar"></div>
                  <div className="bar"></div>
                </div>
              )}
            </div>

            <div className="item-info">
              <p className="item-title">{song.title}</p>
              <p className="item-artist">{song.artist}</p>
            </div>

            <div className="item-duration">
              {song.duration}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Playlist;
