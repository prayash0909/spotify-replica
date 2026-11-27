import { useState } from "react";
import { Home, Search, Library, Plus, Heart } from "lucide-react";

import { usePlayer } from "../context/usePlayer";

function Sidebar({ onLikedSongs, onOpenPlaylist }) {
  const { customPlaylists, createPlaylist } = usePlayer();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [playlistName, setPlaylistName] = useState("");

  const handleCreatePlaylist = (event) => {
    event.preventDefault();

    const name = playlistName.trim();

    if (!name) return;

    const newPlaylist = createPlaylist(name);

    setPlaylistName("");
    setShowCreateForm(false);

    onLikedSongs(false);
    onOpenPlaylist(newPlaylist.id);
  };

  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="logo-icon">◉</span>
        <h2>Spotify</h2>
      </div>

      <nav className="main-nav">
        <a href="#home" className="active" onClick={() => onLikedSongs(false)}>
          <Home size={22} />
          <span>Home</span>
        </a>

        <a href="#search">
          <Search size={22} />
          <span>Search</span>
        </a>
      </nav>

      <div className="library-heading">
        <div>
          <Library size={22} />
          <span>Your Library</span>
        </div>

        <button
          type="button"
          aria-label="Create playlist"
          onClick={() => setShowCreateForm((previous) => !previous)}
        >
          <Plus size={21} />
        </button>
      </div>

      {showCreateForm && (
        <form className="create-playlist-form" onSubmit={handleCreatePlaylist}>
          <input
            type="text"
            placeholder="Enter playlist name"
            value={playlistName}
            onChange={(event) => setPlaylistName(event.target.value)}
            maxLength={40}
            autoFocus
          />

          <div>
            <button type="submit">Create</button>
            <button
              type="button"
              onClick={() => {
                setShowCreateForm(false);
                setPlaylistName("");
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="library-card">
        <h4>Create your first playlist</h4>
        <p>It's easy, we'll help you</p>
        <button onClick={() => setShowCreateForm(true)}>Create playlist</button>
      </div>

      <div className="library-card">
        <h4>Find some podcasts to follow</h4>
        <p>We'll keep you updated on new episodes</p>
        <button type="button">Browse podcasts</button>
      </div>

      {customPlaylists.length > 0 && (
        <div className="custom-playlist-list">
          <p className="custom-playlist-heading">Your Playlists</p>

          {customPlaylists.map((playlist) => (
            <button
              className="sidebar-playlist"
              key={playlist.id}
              onClick={() => {
                onLikedSongs(false);
                onOpenPlaylist(playlist.id);
              }}
            >
              <img src={playlist.image} alt="" />

              <span>
                <strong>{playlist.title}</strong>
                <small>Playlist · {playlist.songIds.length} songs</small>
              </span>
            </button>
          ))}
        </div>
      )}

      <button className="sidebar-footer" onClick={() => onLikedSongs(true)}>
        <Heart size={17} fill="currentColor" />
        <span>Liked Songs</span>
      </button>
    </aside>
  );
}

export default Sidebar;
