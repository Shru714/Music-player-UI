import React, { useState } from 'react';
import Player from './components/Player';
import Playlist from './components/Playlist';
import './styles/App.css';

const App = () => {
  const [songs] = useState([
    {
      id: 1,
      title: 'Lofi Hip Hop Study Mix',
      artist: 'ChilledCow',
      duration: '24:32',
      cover: 'https://i.ytimg.com/vi/XhcYrIDo3Lc/maxresdefault.jpg',
      youtubeId: 'XhcYrIDo3Lc'
    },
    {
      id: 2,
      title: 'Chill Beats Lo-fi',
      artist: 'Lofi Girl',
      duration: '28:45',
      cover: 'https://i.ytimg.com/vi/bVNJVB10C6w/maxresdefault.jpg',
      youtubeId: 'bVNJVB10C6w'
    },
    {
      id: 3,
      title: 'Deep Focus Music',
      artist: 'Music For Work',
      duration: '32:18',
      cover: 'https://i.ytimg.com/vi/KVh4KtUSW3A/maxresdefault.jpg',
      youtubeId: 'KVh4KtUSW3A'
    },
    {
      id: 4,
      title: 'Peaceful Piano',
      artist: 'Relaxing Music',
      duration: '45:23',
      cover: 'https://i.ytimg.com/vi/YIucrdfR6rI/maxresdefault.jpg',
      youtubeId: 'YIucrdfR6rI'
    },
    {
      id: 5,
      title: 'Ambient Study Session',
      artist: 'Focus Music',
      duration: '38:50',
      cover: 'https://i.ytimg.com/vi/BHlCNUyu5EU/maxresdefault.jpg',
      youtubeId: 'BHlCNUyu5EU'
    },
    {
      id: 6,
      title: 'Jazz Night',
      artist: 'Jazz Studio',
      duration: '42:15',
      cover: 'https://i.ytimg.com/vi/8uz4erxs8xs/maxresdefault.jpg',
      youtubeId: '8uz4erxs8xs'
    },
    {
      id: 7,
      title: 'Indie Chill Mix',
      artist: 'Indie Playlist',
      duration: '35:40',
      cover: 'https://i.ytimg.com/vi/7lfFZs50JHM/maxresdefault.jpg',
      youtubeId: '7lfFZs50JHM'
    },
    {
      id: 8,
      title: 'Electronic Beats',
      artist: 'Electronic Mix',
      duration: '39:22',
      cover: 'https://i.ytimg.com/vi/zing4uQ3dR4/maxresdefault.jpg',
      youtubeId: 'zing4uQ3dR4'
    },
    {
      id: 9,
      title: 'Midnight Sessions',
      artist: 'Night Study',
      duration: '41:08',
      cover: 'https://i.ytimg.com/vi/atVof3pjT-I/maxresdefault.jpg',
      youtubeId: 'atVof3pjT-I'
    },
    {
      id: 10,
      title: 'Dreamy Vibes',
      artist: 'Lo-Fi Dreams',
      duration: '36:25',
      cover: 'https://i.ytimg.com/vi/1--qqQrimMA/maxresdefault.jpg',
      youtubeId: '1--qqQrimMA'
    },
    {
      id: 11,
      title: 'Urban Chill Beats',
      artist: 'City Lo-Fi',
      duration: '43:18',
      cover: 'https://i.ytimg.com/vi/G_cPeALjy0s/maxresdefault.jpg',
      youtubeId: 'G_cPeALjy0s'
    }
  ]);

  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [likes, setLikes] = useState({});
  const [dislikes, setDislikes] = useState({});

  const currentSong = songs[currentSongIndex];

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
  };

  const handlePrevious = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
  };

  const handleSongSelect = (index) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
  };

  const handleProgressChange = (value) => {
    setProgress(value);
  };

  const handleLike = () => {
    setLikes({
      ...likes,
      [currentSongIndex]: !likes[currentSongIndex]
    });
    if (dislikes[currentSongIndex]) {
      setDislikes({
        ...dislikes,
        [currentSongIndex]: false
      });
    }
  };

  const handleDislike = () => {
    setDislikes({
      ...dislikes,
      [currentSongIndex]: !dislikes[currentSongIndex]
    });
    if (likes[currentSongIndex]) {
      setLikes({
        ...likes,
        [currentSongIndex]: false
      });
    }
  };

  const handleShare = () => {
    const song = currentSong;
    const text = `Check out "${song.title}" by ${song.artist}!`;
    if (navigator.share) {
      navigator.share({
        title: 'Music Player',
        text: text,
        url: window.location.href
      }).catch(err => console.log('Share cancelled:', err));
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(text).then(() => {
        alert('Song info copied to clipboard!');
      });
    }
  };

  const handleSubscribe = () => {
    alert(`Subscribed to ${currentSong.artist}! 🎵`);
  };

  const handleDownload = () => {
    alert(`Downloading "${currentSong.title}"...`);
  };

  return (
    <div className="app">
      <div className="app-container">
        <Player
          song={currentSong}
          isPlaying={isPlaying}
          onPlayPause={handlePlayPause}
          onNext={handleNext}
          onPrevious={handlePrevious}
          progress={progress}
          onProgressChange={handleProgressChange}
          isLiked={likes[currentSongIndex]}
          isDisliked={dislikes[currentSongIndex]}
          onLike={handleLike}
          onDislike={handleDislike}
          onShare={handleShare}
          onSubscribe={handleSubscribe}
          onDownload={handleDownload}
        />
        <Playlist
          songs={songs}
          currentSongIndex={currentSongIndex}
          onSongSelect={handleSongSelect}
        />
      </div>
    </div>
  );
};

export default App;
