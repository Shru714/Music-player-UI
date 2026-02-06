# 🎵 Music Player UI - React

A beautiful, modern music player UI built with React featuring a responsive design, smooth animations, and an intuitive interface.

## Features

✨ **Beautiful Design**
- Modern glassmorphism UI with gradient backgrounds
- Smooth animations and transitions
- Fully responsive layout

🎧 **Playback Controls**
- Play/Pause functionality
- Next/Previous track navigation
- Progress bar with seek capability
- Volume control

📋 **Playlist Management**
- Display all songs with album art
- Visual indicator for currently playing song
- Click to select and play any song
- Show song count

🎨 **Visual Effects**
- Spinning album art when playing
- Animated bouncing visualizer
- Glassmorphism card effects
- Gradient accents and smooth transitions

## Installation

1. **Clone the repository** (or extract the files):
```bash
cd Music-player-UI
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm start
```

Your music player will open in your browser at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Player.js          # Main player display component
│   ├── Playlist.js        # Playlist display component
│   └── Controls.js        # Playback controls component
├── styles/
│   ├── index.css          # Global styles
│   ├── App.css            # App layout styles
│   ├── Player.css         # Player component styles
│   ├── Playlist.css       # Playlist component styles
│   └── Controls.css       # Controls component styles
├── App.js                 # Main app component with state management
└── index.js               # React entry point
public/
└── index.html             # HTML template
```

## Usage

### Basic Functionality

- **Play/Pause**: Click the center play button to play or pause the current track
- **Navigate Tracks**: Use the previous/next buttons to navigate through the playlist
- **Select Track**: Click any song in the playlist to play it immediately
- **Seek**: Drag the progress bar to seek to a specific time
- **Volume**: Use the volume slider at the bottom to adjust playback volume

### Adding Songs

To add more songs to the playlist, edit the songs array in src/App.js:

```javascript
const [songs] = useState([
  {
    id: 1,
    title: 'Song Title',
    artist: 'Artist Name',
    duration: '3:45',
    cover: 'image-url-or-path'
  },
  // Add more songs...
]);
```

## Customization

### Colors & Theme
Edit the CSS files in src/styles/ to customize:
- Gradient colors in index.css
- Component backgrounds in respective CSS files
- Accent colors (currently pink/purple)

### Album Art
Replace the image URLs in the songs array with your own:
- Use public image URLs
- Or place images in public/ folder and reference them as /image-name.jpg

## Available Scripts

- npm start - Run development server
- npm build - Build for production
- npm test - Run tests
- npm eject - Eject configuration (irreversible)

## Technologies Used

- React - UI library
- CSS3 - Styling with animations and transitions
- JavaScript ES6+ - Modern JavaScript

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Audio playback with actual music files
- Persistent playlist storage
- Search and filter functionality
- Favorite songs feature
- Mobile app version
- Shuffle and repeat modes
- Visualization effects

## License

This project is open source and available under the MIT License.

## Author

Created with love using React

---

Enjoy your music!