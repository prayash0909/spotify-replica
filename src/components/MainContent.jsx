import { useState } from "react";

import { Clock3, Play, Music2, ArrowLeft, Heart, X } from "lucide-react";

import { playlists, songs } from "../data/songs";
import { usePlayer } from "../context/usePlayer";

function MainContent({
  searchTerm = "",
  showLikedSongs = false,
  onBackHome,
  selectedCustomPlaylistId,
}) {
  const {
    playSong,
    likedSongs,
    toggleLike,
    isLiked,
    customPlaylists,
    addSongToPlaylist,
    removeSongFromPlaylist,
  } = usePlayer();

  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  const search = searchTerm.trim().toLowerCase();

  const playlistSongs = {
    1: [1, 2, 3],
    2: [2, 4, 5],
    3: [3, 5],
    4: [1, 4, 5],
  };

  const activeCustomPlaylist = customPlaylists.find(
    (playlist) => playlist.id === selectedCustomPlaylistId,
  );

  const filteredSongs = songs.filter((song) => {
    return (
      song.title.toLowerCase().includes(search) ||
      song.artist.toLowerCase().includes(search) ||
      song.album.toLowerCase().includes(search)
    );
  });

  const selectedSongs = selectedPlaylist
    ? songs.filter((song) =>
        playlistSongs[selectedPlaylist.id]?.includes(song.id),
      )
    : [];

  const customPlaylistSongs = activeCustomPlaylist
    ? songs.filter((song) => activeCustomPlaylist.songIds.includes(song.id))
    : [];

  const openPlaylist = (playlist) => {
    setSelectedPlaylist(playlist);
  };

  const playPlaylist = (playlist) => {
    const firstSong = songs.find((song) =>
      playlistSongs[playlist.id]?.includes(song.id),
    );

    if (firstSong) {
      playSong(firstSong);
    }
  };

  const playCustomPlaylist = () => {
    if (customPlaylistSongs.length > 0) {
      playSong(customPlaylistSongs[0]);
    }
  };

  const renderSong = (song, customPlaylistId = null) => (
    <div
      className="song-row"
      key={song.id}
      onClick={() => playSong(song)}
      style={{ cursor: "pointer" }}
    >
      <img src={song.image} alt={song.title} />

      <div className="song-details">
        <h4>{song.title}</h4>
        <p>{song.artist}</p>
      </div>

      <span className="song-album">{song.album}</span>

      <span className="song-duration">
        <Clock3 size={16} />
        {song.duration}
      </span>

      <button
        className={`like-song-button ${isLiked(song.id) ? "liked" : ""}`}
        aria-label={
          isLiked(song.id) ? `Unlike ${song.title}` : `Like ${song.title}`
        }
        onClick={(event) => {
          event.stopPropagation();
          toggleLike(song);
        }}
      >
        <Heart size={18} fill={isLiked(song.id) ? "currentColor" : "none"} />
      </button>

      {customPlaylistId ? (
        <button
          className="remove-playlist-song"
          title="Remove from playlist"
          aria-label={`Remove ${song.title} from playlist`}
          onClick={(event) => {
            event.stopPropagation();
            removeSongFromPlaylist(customPlaylistId, song.id);
          }}
        >
          <X size={17} />
        </button>
      ) : (
        <select
          className="add-to-playlist-select"
          defaultValue=""
          aria-label={`Add ${song.title} to playlist`}
          title="Add to playlist"
          onClick={(event) => event.stopPropagation()}
          onChange={(event) => {
            event.stopPropagation();

            if (event.target.value) {
              addSongToPlaylist(event.target.value, song);
              event.target.value = "";
            }
          }}
        >
          <option value="">+ Playlist</option>

          {customPlaylists.map((playlist) => (
            <option key={playlist.id} value={playlist.id}>
              {playlist.title}
            </option>
          ))}
        </select>
      )}

      <button
        aria-label={`Play ${song.title}`}
        onClick={(event) => {
          event.stopPropagation();
          playSong(song);
        }}
      >
        <Play size={17} />
      </button>
    </div>
  );

  if (search) {
    return (
      <div className="main-content">
        <section className="music-section search-results">
          <div className="section-heading">
            <h2>Search Results</h2>
            <span>{filteredSongs.length} songs found</span>
          </div>

          {filteredSongs.length > 0 ? (
            <div className="song-list">
              {filteredSongs.map((song) => renderSong(song))}
            </div>
          ) : (
            <div className="no-results">
              <Music2 size={42} />
              <h3>No results found</h3>
              <p>Try searching for another song, artist or album.</p>
            </div>
          )}
        </section>
      </div>
    );
  }

  if (showLikedSongs) {
    return (
      <div className="main-content">
        <section className="music-section">
          <button className="playlist-back-button" onClick={onBackHome}>
            <ArrowLeft size={18} />
            Back to Home
          </button>

          <div className="playlist-detail-header">
            <div className="liked-songs-cover">
              <Heart size={48} fill="white" />
            </div>

            <div>
              <p>Playlist</p>
              <h1>Liked Songs</h1>
              <span>{likedSongs.length} songs</span>
            </div>
          </div>

          {likedSongs.length > 0 ? (
            <div className="song-list">
              {likedSongs.map((song) => renderSong(song))}
            </div>
          ) : (
            <div className="no-results">
              <Heart size={42} />
              <h3>Songs you like will appear here</h3>
              <p>Tap the heart beside a song to add it to your Liked Songs.</p>
            </div>
          )}
        </section>
      </div>
    );
  }

  if (activeCustomPlaylist) {
    return (
      <div className="main-content">
        <section className="music-section">
          <button className="playlist-back-button" onClick={onBackHome}>
            <ArrowLeft size={18} />
            Back to Home
          </button>

          <div className="playlist-detail-header">
            <img
              src={activeCustomPlaylist.image}
              alt={activeCustomPlaylist.title}
            />

            <div>
              <p>Playlist</p>
              <h1>{activeCustomPlaylist.title}</h1>
              <p>{activeCustomPlaylist.description}</p>
              <span>{customPlaylistSongs.length} songs</span>
            </div>
          </div>

          <div className="playlist-detail-controls">
            <button
              className="playlist-play-button"
              onClick={playCustomPlaylist}
              disabled={customPlaylistSongs.length === 0}
              aria-label={`Play ${activeCustomPlaylist.title}`}
            >
              <Play size={22} fill="black" />
            </button>
          </div>

          {customPlaylistSongs.length > 0 ? (
            <div className="song-list">
              {customPlaylistSongs.map((song) =>
                renderSong(song, activeCustomPlaylist.id),
              )}
            </div>
          ) : (
            <div className="no-results">
              <Music2 size={42} />
              <h3>Your playlist is empty</h3>
              <p>Use the + Playlist option beside a song to add it here.</p>
            </div>
          )}
        </section>
      </div>
    );
  }

  if (selectedPlaylist) {
    return (
      <div className="main-content">
        <section className="music-section">
          <button
            className="playlist-back-button"
            onClick={() => setSelectedPlaylist(null)}
          >
            <ArrowLeft size={18} />
            Back to Home
          </button>

          <div className="playlist-detail-header">
            <img src={selectedPlaylist.image} alt={selectedPlaylist.title} />

            <div>
              <p>Playlist</p>
              <h1>{selectedPlaylist.title}</h1>
              <p>{selectedPlaylist.description}</p>
              <span>{selectedSongs.length} songs</span>
            </div>
          </div>

          <div className="playlist-detail-controls">
            <button
              className="playlist-play-button"
              onClick={() => playPlaylist(selectedPlaylist)}
              disabled={selectedSongs.length === 0}
              aria-label={`Play ${selectedPlaylist.title}`}
            >
              <Play size={22} fill="black" />
            </button>
          </div>

          <div className="song-list">
            {selectedSongs.map((song) => renderSong(song))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="main-content">
      <section>
        <h1>Good evening</h1>

        <div className="quick-grid">
          {playlists.map((playlist) => (
            <div
              className="quick-card"
              key={playlist.id}
              onClick={() => openPlaylist(playlist)}
              style={{ cursor: "pointer" }}
            >
              <img src={playlist.image} alt={playlist.title} />
              <span>{playlist.title}</span>

              <button
                aria-label={`Play ${playlist.title}`}
                onClick={(event) => {
                  event.stopPropagation();
                  playPlaylist(playlist);
                }}
              >
                <Play size={20} fill="black" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="music-section">
        <div className="section-heading">
          <h2>Made For You</h2>
          <span>Show all</span>
        </div>

        <div className="playlist-grid">
          {playlists.map((playlist) => (
            <div
              className="playlist-card"
              key={playlist.id}
              onClick={() => openPlaylist(playlist)}
              style={{ cursor: "pointer" }}
            >
              <img src={playlist.image} alt={playlist.title} />
              <h3>{playlist.title}</h3>
              <p>{playlist.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="music-section">
        <div className="section-heading">
          <h2>Popular Songs</h2>
          <span>Show all</span>
        </div>

        <div className="song-list">{songs.map((song) => renderSong(song))}</div>
      </section>
    </div>
  );
}

export default MainContent;
