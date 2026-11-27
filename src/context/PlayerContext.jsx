import { useRef, useState, useEffect } from "react";
import { songs } from "../data/songs";
import { PlayerContext } from "./player-context";

function getSavedData(key) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function PlayerProvider({ children }) {
  const audioRef = useRef(new Audio());

  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  const [likedSongs, setLikedSongs] = useState(() =>
    getSavedData("spotify-liked-songs"),
  );

  const [customPlaylists, setCustomPlaylists] = useState(() =>
    getSavedData("spotify-custom-playlists"),
  );

  useEffect(() => {
    const audio = audioRef.current;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration || 0);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
    };
  }, []);

  useEffect(() => {
    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    localStorage.setItem("spotify-liked-songs", JSON.stringify(likedSongs));
  }, [likedSongs]);

  useEffect(() => {
    localStorage.setItem(
      "spotify-custom-playlists",
      JSON.stringify(customPlaylists),
    );
  }, [customPlaylists]);

  const playSong = async (song) => {
    const audio = audioRef.current;

    audio.pause();
    audio.src = song.audio;
    audio.load();

    setCurrentSong(song);
    setCurrentTime(0);
    setDuration(0);

    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      setIsPlaying(false);
      console.error("Playback failed:", error);
    }
  };

  const nextSong = () => {
    if (!currentSong || songs.length === 0) return;

    const index = songs.findIndex((song) => song.id === currentSong.id);

    const nextIndex = index === -1 ? 0 : (index + 1) % songs.length;

    playSong(songs[nextIndex]);
  };

  const previousSong = () => {
    if (!currentSong || songs.length === 0) return;

    const index = songs.findIndex((song) => song.id === currentSong.id);

    const previousIndex =
      index === -1 ? 0 : (index - 1 + songs.length) % songs.length;

    playSong(songs[previousIndex]);
  };

  const togglePlay = async () => {
    const audio = audioRef.current;

    if (!currentSong) return;

    try {
      if (audio.paused) {
        await audio.play();
        setIsPlaying(true);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    } catch (error) {
      console.error("Playback failed:", error);
    }
  };

  const seekSong = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const changeVolume = (value) => {
    const newVolume = Number(value);
    audioRef.current.volume = newVolume;
    setVolume(newVolume);
  };

  const toggleLike = (song) => {
    setLikedSongs((previous) => {
      const alreadyLiked = previous.some(
        (likedSong) => likedSong.id === song.id,
      );

      if (alreadyLiked) {
        return previous.filter((likedSong) => likedSong.id !== song.id);
      }

      return [...previous, song];
    });
  };

  const isLiked = (songId) => {
    return likedSongs.some((song) => song.id === songId);
  };

  // Create a custom playlist
  const createPlaylist = (name) => {
    const newPlaylist = {
      id: `custom-${Date.now()}`,
      title: name.trim(),
      description: "Created by you",
      image:
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500",
      songIds: [],
    };

    setCustomPlaylists((previous) => [...previous, newPlaylist]);

    return newPlaylist;
  };

  // Add a song to a playlist
  const addSongToPlaylist = (playlistId, song) => {
    setCustomPlaylists((previous) =>
      previous.map((playlist) => {
        if (playlist.id !== playlistId) return playlist;

        if (playlist.songIds.includes(song.id)) {
          return playlist;
        }

        return {
          ...playlist,
          songIds: [...playlist.songIds, song.id],
        };
      }),
    );
  };

  // Remove a song from a playlist
  const removeSongFromPlaylist = (playlistId, songId) => {
    setCustomPlaylists((previous) =>
      previous.map((playlist) => {
        if (playlist.id !== playlistId) return playlist;

        return {
          ...playlist,
          songIds: playlist.songIds.filter((id) => id !== songId),
        };
      }),
    );
  };

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        currentTime,
        duration,
        volume,
        likedSongs,
        playSong,
        nextSong,
        previousSong,
        togglePlay,
        seekSong,
        changeVolume,
        toggleLike,
        isLiked,

        customPlaylists,
        createPlaylist,
        addSongToPlaylist,
        removeSongFromPlaylist,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}
