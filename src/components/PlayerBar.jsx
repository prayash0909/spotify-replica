import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";

import { usePlayer } from "../context/usePlayer";

function PlayerBar() {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    togglePlay,
    seekSong,
    changeVolume,
    nextSong,
    previousSong,
  } = usePlayer();

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <footer className="player-bar">
      <div className="player-song">
        {currentSong ? (
          <>
            <img src={currentSong.image} alt={currentSong.title} />
            <div>
              <h4>{currentSong.title}</h4>
              <p>{currentSong.artist}</p>
            </div>
          </>
        ) : (
          <p className="empty-player">Select a song to start listening</p>
        )}
      </div>

      <div className="player-controls">
        <div className="control-buttons">
          <button
            aria-label="Previous song"
            onClick={previousSong}
            disabled={!currentSong}
          >
            <SkipBack size={20} />
          </button>

          <button
            className="play-button"
            onClick={togglePlay}
            disabled={!currentSong}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause size={20} fill="black" />
            ) : (
              <Play size={20} fill="black" />
            )}
          </button>

          <button
            aria-label="Next song"
            onClick={nextSong}
            disabled={!currentSong}
          >
            <SkipForward size={20} />
          </button>
        </div>

        <div className="progress-container">
          <span>{formatTime(currentTime)}</span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            value={Math.min(currentTime, duration || 0)}
            onChange={(event) => seekSong(Number(event.target.value))}
            disabled={!currentSong || !duration}
          />

          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="volume-control">
        <Volume2 size={20} />

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => changeVolume(event.target.value)}
        />
      </div>
    </footer>
  );
}

export default PlayerBar;
