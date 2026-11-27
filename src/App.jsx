import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import MainContent from "./components/MainContent";
import PlayerBar from "./components/PlayerBar";
import { PlayerProvider } from "./context/PlayerContext";

import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showLikedSongs, setShowLikedSongs] = useState(false);
  const [selectedCustomPlaylistId, setSelectedCustomPlaylistId] =
    useState(null);

  const handleLikedSongs = (show) => {
    setShowLikedSongs(show);
    setSearchTerm("");
    setSelectedCustomPlaylistId(null);
  };

  const handleOpenCustomPlaylist = (playlistId) => {
    setSelectedCustomPlaylistId(playlistId);
    setShowLikedSongs(false);
    setSearchTerm("");
  };

  const handleBackHome = () => {
    setShowLikedSongs(false);
    setSelectedCustomPlaylistId(null);
  };

  return (
    <PlayerProvider>
      <div className="app-container">
        <div className="app-body">
          <Sidebar
            onLikedSongs={handleLikedSongs}
            onOpenPlaylist={handleOpenCustomPlaylist}
          />

          <main className="main-container">
            <Topbar
              searchTerm={searchTerm}
              onSearch={(value) => {
                setSearchTerm(value);
                setSelectedCustomPlaylistId(null);
                setShowLikedSongs(false);
              }}
            />

            <MainContent
              searchTerm={searchTerm}
              showLikedSongs={showLikedSongs}
              onBackHome={handleBackHome}
              selectedCustomPlaylistId={selectedCustomPlaylistId}
            />
          </main>
        </div>

        <PlayerBar />
      </div>
    </PlayerProvider>
  );
}

export default App;
