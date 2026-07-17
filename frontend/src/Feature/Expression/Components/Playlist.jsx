import { useEffect, useRef, useState } from 'react';
import { usesong } from '../Hook/song';
import '../Style/playlist.scss';

export default function Playlist({ externalEmotion }) {
  // Agar koi emotion bahar se na mile, toh 'sad' default rahega
  const currentEmotion = externalEmotion ? externalEmotion.toLowerCase() : 'sad';

  const context = usesong();
  const { handlegetsong, loading, song = [] } = context; // Fallback to empty array

  const mood = currentEmotion;

  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(70);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);

  const moodColors = {
    happy: '#ffd700',
    sad: '#1e90ff',
    shocked: '#ff4500',
    surprised: '#dc143c',
    chill: '#00fa9a',
    latenight: '#8a2be2',
  };

  // Dummy music array sirf buttons dikhane ke liye intact rakha hai
  const music = [
    { id: 'happy', title: 'Happy Beats' },
    { id: 'sad', title: 'Sad & Melancholy' },
    { id: 'surprised', title: 'Angry Mode' },
  ];

  const matchedSongs = Array.isArray(song) ? song.filter((item) => item?.mood?.toLowerCase() === currentEmotion) : [];

  const activeSongsList = matchedSongs.length > 0 ? matchedSongs : Array.isArray(song) ? song : [];

  const currentSong = activeSongsList[currentSongIndex] || activeSongsList[0] || null;

  // IMPORTANT: Jab bhi AI background mein mood badlega, playlist pehle gaane par reset hogi aur play ho jayegi
  useEffect(() => {
    setCurrentSongIndex(0);
    setIsPlaying(true);
    handlegetsong(mood);
  }, [currentEmotion]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    // Aapke data mein 'url' key hai audio track ke liye
    audio.src = currentSong.url;
    audio.load();
    audio.volume = volume / 100;

    if (isPlaying) {
      audio.play().catch((err) => console.log('Audio play blocked by browser:', err));
    }
  }, [currentSong]);

  // LIVE TIME & DURATION UPDATE
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    // Jab gana khatam ho jaye toh auto next chalane ke liye
    const handleEnded = () => {
      handleNext();
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentSongIndex, activeSongsList]);

  // VOLUME CONTROL SYNC
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  const handleSongSelect = (index) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch((err) => console.log(err));
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    const next = currentSongIndex === activeSongsList.length - 1 ? 0 : currentSongIndex + 1;
    setCurrentSongIndex(next);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    const prev = currentSongIndex === 0 ? activeSongsList.length - 1 : currentSongIndex - 1;
    setCurrentSongIndex(prev);
    setIsPlaying(true);
  };

  const formatTime = (time) => {
    if (!time) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!currentSong) {
    return (
      <div className="spotify-container" style={{ color: '#060505', padding: '20px' }}>
        {loading ? 'Loading songs...' : 'No songs available for this mood.'}
      </div>
    );
  }

  return (
    <div
      className="spotify-container"
      style={{
        '--mood-accent': moodColors[currentEmotion] || '#6366f1',
      }}
    >
      <audio ref={audioRef} />

      {/* Manual Mood Buttons */}
      <div className="mood-selector">
        {music.map((p) => (
          <button
            key={p.id}
            className={`mood-btn ${currentEmotion === p.id ? 'active' : ''}`}
            disabled={true}
            style={{ opacity: 0.8, cursor: 'default' }}
          >
            {p.id.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="playlist-wrapper">
        <div className="playlist-header">
          <div className="playlist-cover">
            {currentSong.posterUrl ? (
              <img
                src={currentSong.posterUrl}
                alt="Cover"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }}
              />
            ) : (
              <span>🎵</span>
            )}
          </div>
          <div className="playlist-info">
            <span className="subtitle">PLAYLIST</span>
            <h1>{currentEmotion.toUpperCase()} HITS</h1>
            <p className="meta">{activeSongsList.length} tracks</p>
          </div>
        </div>

        {/* SONG LIST BLOCK */}
        <div className="song-list">
          {activeSongsList.map((track, index) => (
            <div
              key={track._id || index}
              className={`song-row ${currentSongIndex === index ? 'playing' : ''}`}
              onClick={() => handleSongSelect(index)}
            >
              <div className="song-index-col">
                {currentSongIndex === index && isPlaying ? (
                  <span className="playing-pulse">⚡</span>
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>

              <div className="song-title-col">
                <h3>{track.title}</h3>
                <p>{track.mood ? `Mood: ${track.mood}` : 'Bollywood Track'}</p>
              </div>

              {/* Yahan par pure track ki length show karne ke liye duration data se le sakte hain */}
              <span className="song-duration">{track.duration || '--:--'}</span>
            </div>
          ))}
        </div>
      </div>

      {/* PLAYER FOOTER */}
      <footer className="player">
        <div className="song-details">
          <h3>{currentSong.title}</h3>
          <p>{currentSong.mood ? `Mood: ${currentSong.mood}` : 'Bollywood Track'}</p>
        </div>

        <div className="middle">
          <div className="controls">
            <button className="control-btn" onClick={handlePrev}>
              ⏮
            </button>
            <button className="control-btn play-btn" onClick={handlePlayPause}>
              {isPlaying ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M14 19V5h4v14zm-8 0V5h4v14z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="38"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 6l10 6l-10 6Z"
                  >
                    <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.5s" values="38;0" />
                  </path>
                </svg>
              )}
            </button>
            <button className="control-btn" onClick={handleNext}>
              ⏭
            </button>
          </div>

          <div className="progress-container">
            <span className="time">{formatTime(currentTime)}</span>
            <div className="slider-wrapper">
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={(e) => {
                  const time = Number(e.target.value);
                  audioRef.current.currentTime = time;
                  setCurrentTime(time);
                }}
                className="progress-bar"
              />
            </div>
            <span className="time">{formatTime(duration)}</span>
          </div>
        </div>

        {/* RIGHT SIDE: VOLUME CONTROLLER ADDED HERE */}
        <div
          className="player-right-volume"
          style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '120px', justifyContent: 'flex-end' }}
        >
          <span style={{ fontSize: '1.2em', color: '#b3b3b3' }}>{volume === 0 ? '🔇' : volume < 40 ? '🔈' : '🔊'}</span>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            style={{
              width: '80px',
              accentColor: 'var(--mood-accent, #6366f1)',
              cursor: 'pointer',
            }}
          />
        </div>
      </footer>
    </div>
  );
}
