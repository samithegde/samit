import { useEffect, useRef, useState } from 'react'

const themes = [
  { id: 'current', label: 'Basic', colors: ['#f5f5f5', '#171717'] },
  { id: 'dark', label: 'Inversion', colors: ['#151a1c', '#53d8df'] },
  { id: 'pink', label: 'Pink + White', colors: ['#fff9fc', '#e88bb1'] },
  { id: 'sakura-evening', label: 'Vice City', colors: ['#241b24', '#efacc4'] },
  { id: 'sage-garden', label: 'Matcha', colors: ['#f5f4ec', '#81976e'] },
  { id: 'NYChange', label: 'N Y Change', colors: ['#000000', '#ec0f0f'] },
  { id: 'masala', label: 'Masala', colors: ['#c07229', '#251200'] },
] as const

type ThemeId = (typeof themes)[number]['id']
const storageKey = 'samit-portfolio-theme'

const trackFiles = [
  {
    filename: 'Daniel Caesar - Who Knows.mp3',
    album: 'Son of Spergy',
    coverFile: 'daniel-caesar-son-of-spergy.jpg',
    albumUrl: 'https://open.spotify.com/search/Daniel%20Caesar%20Who%20Knows',
    spotifyUrl: 'https://open.spotify.com/search/Daniel%20Caesar%20Who%20Knows',
  },
  {
    filename: 'Justice - Flower In A Hurricane.mp3',
    album: 'Flower in a Hurricane',
    coverFile: 'justice-flower-in-a-hurricane.jpg',
    albumUrl: 'https://open.spotify.com/search/Justice%20Flower%20In%20A%20Hurricane',
    spotifyUrl: 'https://open.spotify.com/search/Justice%20Flower%20In%20A%20Hurricane',
  },
  {
    filename: 'underscores - Music.mp3',
    album: 'U',
    coverFile: 'underscores-u.jpg',
    albumUrl: 'https://open.spotify.com/search/underscores%20Music',
    spotifyUrl: 'https://open.spotify.com/search/underscores%20Music',
  },
  {
    filename: 'YUKI MONROE - désolé.mp3',
    album: 'N Y CHANGE',
    coverFile: 'yuki-monroe-ny-change.jpg',
    albumUrl: 'https://www.deezer.com/album/880490552',
    spotifyUrl: 'https://open.spotify.com/search/YUKI%20MONROE%20d%C3%A9sol%C3%A9',
  },
  {
    filename: 'MAVI - the giver.mp3',
    album: 'shadowbox',
    coverFile: 'mavi-shadowbox.jpg',
    albumUrl: 'https://www.deezer.com/album/623188651',
    spotifyUrl: 'https://open.spotify.com/search/MAVI%20the%20giver',
  },
  {
    filename: 'Frank Ocean - Pink and White.mp3',
    title: 'Pink + White',
    album: 'Blonde',
    coverFile: 'frank-ocean-blonde.jpg',
    albumUrl: 'https://music.apple.com/us/album/blonde/1146195596',
    spotifyUrl: 'https://open.spotify.com/track/3xKsf9qdS1CyvXSMEid6g8',
  },
  {
    filename: 'Don Toliver - Excavator.mp3',
    album: 'OCTANE',
    coverFile: 'don-toliver-octane.jpg',
    albumUrl: 'https://music.apple.com/us/album/excavator/1873328276?i=1873328330',
    spotifyUrl: 'https://open.spotify.com/search/Don%20Toliver%20Excavator',
  },
]

const tracks = trackFiles.map(({ filename, title: titleOverride, album, coverFile, albumUrl, spotifyUrl }) => {
  const [artist, ...titleParts] = filename.replace(/\.mp3$/i, '').split(' - ')
  return {
    artist,
    title: titleOverride || titleParts.join(' - ') || artist,
    src: `/mp3/${encodeURIComponent(filename)}`,
    album,
    coverSrc: coverFile ? `/mp3/covers/${coverFile}` : '/logo.png',
    albumUrl,
    spotifyUrl,
  }
})

const defaultTrackIndex = Math.max(0, tracks.findIndex(track => track.artist === 'Frank Ocean' && track.title === 'Pink + White'))

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
}

function getSavedTheme(): ThemeId {
  try {
    const saved = window.localStorage.getItem(storageKey)
    const savedTheme = themes.find(theme => theme.id === saved)?.id
    return savedTheme && savedTheme !== 'current' ? savedTheme : 'sakura-evening'
  } catch {
    return 'sakura-evening'
  }
}

export default function ThemePicker() {
  const [theme, setTheme] = useState<ThemeId>(getSavedTheme)
  const [isOpen, setIsOpen] = useState(false)
  const [isJukeboxOpen, setIsJukeboxOpen] = useState(false)
  const [selectedTrackIndex, setSelectedTrackIndex] = useState(defaultTrackIndex)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isShuffle, setIsShuffle] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [playbackError, setPlaybackError] = useState('')
  const pickerRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const activeTrack = tracks[selectedTrackIndex]

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  const playTrack = (index: number, shouldPlay: boolean) => {
    const audio = audioRef.current
    const track = tracks[index]
    if (!audio || !track) return

    setSelectedTrackIndex(index)
    setCurrentTime(0)
    setDuration(0)
    setPlaybackError('')
    audio.pause()
    audio.src = track.src
    audio.load()

    if (shouldPlay) {
      void audio.play().then(() => setIsPlaying(true)).catch(() => {
        setIsPlaying(false)
        setPlaybackError(`Couldn't play "${track.title}".`)
      })
    } else {
      setIsPlaying(false)
    }
  }

  const playNextTrack = (shouldPlay = isPlaying) => {
    const offset = isShuffle && tracks.length > 1
      ? Math.floor(Math.random() * (tracks.length - 1)) + 1
      : 1
    playTrack((selectedTrackIndex + offset) % tracks.length, shouldPlay)
  }

  const playPreviousTrack = () => {
    const audio = audioRef.current
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0
      setCurrentTime(0)
      return
    }
    playTrack((selectedTrackIndex - 1 + tracks.length) % tracks.length, isPlaying)
  }

  const togglePlayback = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    setPlaybackError('')
    void audio.play().then(() => setIsPlaying(true)).catch(() => {
      setIsPlaying(false)
      setPlaybackError(`Couldn't play "${activeTrack.title}".`)
    })
  }

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'current') root.removeAttribute('data-theme')
    else root.dataset.theme = theme

    try {
      window.localStorage.setItem(storageKey, theme)
    } catch {
      // Keep the selected theme active for this session when storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    if (!isOpen && !isJukeboxOpen) return

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !pickerRef.current?.contains(event.target)) {
        setIsOpen(false)
        setIsJukeboxOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        setIsJukeboxOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen, isJukeboxOpen])

  return (
    <div className="theme-picker" ref={pickerRef}>
      <audio
        ref={audioRef}
        className="jukebox-audio"
        src={activeTrack.src}
        preload="none"
        onTimeUpdate={event => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
        onEnded={() => playNextTrack(true)}
        onPlay={() => setIsPlaying(true)}
        onError={() => {
          setIsPlaying(false)
          setPlaybackError(`Couldn't load "${activeTrack.title}".`)
        }}
      />
      {isJukeboxOpen && (
        <div className="jukebox-panel" role="dialog" aria-label="Jukebox">
          <div className="jukebox-header">
            <p className="theme-menu-title">Jukebox</p>
            <button type="button" className="jukebox-close" aria-label="Close jukebox" onClick={() => setIsJukeboxOpen(false)}>×</button>
          </div>
          <a
            className="jukebox-cover"
            href={activeTrack.albumUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${activeTrack.album} by ${activeTrack.artist}`}
          >
            <img src={activeTrack.coverSrc} alt={`${activeTrack.album} cover by ${activeTrack.artist}`} />
          </a>
          <div className="jukebox-song">
            <p className="jukebox-track-title" title={activeTrack.title}>{activeTrack.title}</p>
            <p className="jukebox-track-artist">{activeTrack.artist}</p>
            <p className="jukebox-track-album">{activeTrack.album}</p>
          </div>
          <div className="jukebox-progress">
            <span>{formatTime(currentTime)}</span>
            <input
              type="range"
              aria-label="Seek through track"
              min="0"
              max={duration || 0}
              step="1"
              value={Math.min(currentTime, duration || 0)}
              disabled={!duration}
              onChange={event => {
                const time = Number(event.currentTarget.value)
                if (audioRef.current) audioRef.current.currentTime = time
                setCurrentTime(time)
              }}
            />
            <span>{formatTime(duration)}</span>
            <a
              className="jukebox-spotify-link"
              href={activeTrack.spotifyUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Find ${activeTrack.title} on Spotify`}
              title="Find on Spotify"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="12" fill="#1ed760" />
                <path d="M5.2 9c4.3-1.3 9.6-.9 13.6 1.2M6.3 12c3.5-1 7.8-.7 11 1.1M7.2 14.8c2.8-.8 6.1-.5 8.6.7" fill="none" stroke="#101010" strokeLinecap="round" strokeWidth="1.7" />
              </svg>
            </a>
          </div>
          <div className="jukebox-volume">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              {volume === 0 ? (
                <path d="M11 5 6 9H3v6h3l5 4zM16 9l5 6m0-6-5 6" />
              ) : (
                <path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7m2.5-9.5a8.5 8.5 0 0 1 0 12" />
              )}
            </svg>
            <input
              type="range"
              aria-label="Volume"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={event => setVolume(Number(event.currentTarget.value))}
            />
            <span>{Math.round(volume * 100)}%</span>
          </div>
          <div className="jukebox-controls">
            <button
              type="button"
              className={`jukebox-control jukebox-shuffle${isShuffle ? ' is-active' : ''}`}
              aria-label="Shuffle"
              aria-pressed={isShuffle}
              onClick={() => setIsShuffle(shuffle => !shuffle)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M16 3h5v5M4 20 20.8 3.2M21 16v5h-5M4 4l5 5m3 3 6 6" />
              </svg>
            </button>
            <button type="button" className="jukebox-control" aria-label="Previous track" onClick={playPreviousTrack}>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path className="jukebox-stroke" d="M6 5v14" />
                <path d="M19 5 7 12l12 7z" />
              </svg>
            </button>
            <button type="button" className="jukebox-control jukebox-play" aria-label={isPlaying ? 'Pause' : 'Play'} onClick={togglePlayback}>
              {isPlaying ? (
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM15 5h4v14h-4z" /></svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m8 5 12 7-12 7z" /></svg>
              )}
            </button>
            <button type="button" className="jukebox-control" aria-label="Next track" onClick={() => playNextTrack()}>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path className="jukebox-stroke" d="M18 5v14" />
                <path d="M5 5 17 12 5 19z" />
              </svg>
            </button>
          </div>
          <p className="jukebox-count">{String(selectedTrackIndex + 1).padStart(2, '0')} / {String(tracks.length).padStart(2, '0')}</p>
          {playbackError && <p className="jukebox-error" role="alert">{playbackError}</p>}
        </div>
      )}
      <button
        type="button"
        className="jukebox-toggle"
        aria-haspopup="dialog"
        aria-expanded={isJukeboxOpen}
        onClick={() => {
          setIsOpen(false)
          setIsJukeboxOpen(open => !open)
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
        Jukebox
      </button>
      {isOpen && (
        <div className="theme-menu" role="menu" aria-label="Choose a color theme">
          <p className="theme-menu-title">Color theme</p>
          {themes.map(option => (
            <button
              key={option.id}
              type="button"
              role="menuitemradio"
              aria-checked={theme === option.id}
              className={`theme-option${theme === option.id ? ' is-selected' : ''}`}
              onClick={() => {
                setTheme(option.id)
                setIsOpen(false)
                setIsJukeboxOpen(false)
              }}
            >
              <span className="theme-swatches" aria-hidden="true">
                {option.colors.map(color => <i key={color} style={{ backgroundColor: color }} />)}
              </span>
              <span>{option.label}</span>
              {theme === option.id && <span className="theme-check" aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        className="theme-toggle"
        aria-label="Choose color theme"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => {
          setIsJukeboxOpen(false)
          setIsOpen(open => !open)
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
          <path d="M10 2.4a7.6 7.6 0 1 0 0 15.2h1.1c1.1 0 1.8-1.1 1.3-2.1-.4-.8.2-1.7 1.1-1.7H15a2.6 2.6 0 0 0 2.6-2.6A8.8 8.8 0 0 0 10 2.4Z" />
          <circle cx="6.4" cy="8" r=".8" />
          <circle cx="9.5" cy="5.8" r=".8" />
          <circle cx="13" cy="7" r=".8" />
        </svg>
        <span>Theme</span>
      </button>
    </div>
  )
}
