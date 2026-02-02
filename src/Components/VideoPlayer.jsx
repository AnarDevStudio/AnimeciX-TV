import ReactPlayer from 'react-player';

import { FaPlay, FaPause, FaVolumeUp } from "react-icons/fa";
import { PiScreencastBold } from "react-icons/pi";
import { useState, useRef } from 'react';
import { FaVolumeMute } from "react-icons/fa";
import { BsFullscreen } from "react-icons/bs";
import { useEffect } from 'react';

//bu video oynatiyi PerdeArxasi ADinda olan bir pojemden aldim **https://perdearxasi.onrender.com**

export default function VideoPlayer(props) {
  const [isPlay, setIsPlay] = useState(false);
  const [volume, setVolume] = useState(0.5); 
  const [playedSeconds, setPlayedSeconds] = useState(0);
  const [IsMuted, setIsMuted] = useState(false)
  const [Duration, setDuration] = useState(0)
  const [canSeek, setCanSeek] = useState(false)

  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const rangeRef = useRef(null);

  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds === 0) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' + s : s}`;
  };

  const TogglePlay = () => {
    setIsPlay(prev => !prev);
  };

  const ToogleMuted = () => {
    setIsMuted(prev => !prev);
  };

  const ToggleFullscreen = () => {
    if (typeof window.ReactNativeWebView === "undefined") {
      const elem = videoRef.current;
      if (elem.requestFullscreen) {
        elem.requestFullscreen();
      } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen(); 
      } else if (elem.msRequestFullscreen) {
        elem.msRequestFullscreen(); 
      }
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock("landscape").catch(() => {});
      }
    } else {
      window.ReactNativeWebView.postMessage("fullscreen");
    }
  };

  useEffect(() => {
    window.TogglePlay = TogglePlay;
    window.ToogleMuted = ToogleMuted;
    window.ToggleFullscreen = ToggleFullscreen;
    window.EnableSeek = () => setCanSeek(true);
    window.DisableSeek = () => setCanSeek(false);

    const handleKey = (e) => {
      if (!canSeek) return;
      if (document.activeElement !== rangeRef.current) return;

      if (e.key === "ArrowRight") {
        const next = Math.min(playedSeconds + 10, Duration);
        setPlayedSeconds(next);
        playerRef.current.seekTo(next, 'seconds');
      }

      if (e.key === "ArrowLeft") {
        const prev = Math.max(playedSeconds - 10, 0);
        setPlayedSeconds(prev);
        playerRef.current.seekTo(prev, 'seconds');
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      delete window.TogglePlay;
      delete window.ToogleMuted;
      delete window.ToggleFullscreen;
      delete window.EnableSeek;
      delete window.DisableSeek;
      window.removeEventListener("keydown", handleKey);
    };
  }, [canSeek, playedSeconds, Duration]);

  return (
    <>
    <div className='h-full w-full bg-black select-none'>
      <div className="md:h-[600px] h-[300px] flex justify-center p-2" ref={videoRef}>
          <ReactPlayer
            ref={playerRef}
            url={props.videoURL}
            width="100%"
            height="100%"
            controls={false}
            playing={isPlay}
            volume={volume}
            muted={IsMuted}
            onDuration={(Duration) => setDuration(Duration)}
            onProgress={({ playedSeconds }) => setPlayedSeconds(playedSeconds)}
            config={{
              youtube: {
                playerVars: {
                  controls: 0,
                  modestbranding: 1,
                  rel: 0
                }
              }
            }}
          />
      </div>

      <div className='w-full flex justify-center items-center h-[40px] accent-white p-2'>
        <h1 className='text-2xl text-white pr-3 '>{formatTime(playedSeconds)}</h1>
        <input
          ref={rangeRef}
          type="range"
          tv-focus="true"
          tv-focused="EnableSeek()"
          tv-blur="DisableSeek()"
          tabIndex={0}
          className='w-full p-2 mr-2 focus:outline-pink-500'
          min={0}
          max={Duration}
          value={playedSeconds}
          onChange={(e) => {
            const newPlayed = Number(e.target.value);
            setPlayedSeconds(newPlayed);
            playerRef.current.seekTo(newPlayed, 'seconds');
          }}
          disabled={Duration === 0}
        />
      </div>

      <div className='justify-evenly flex items-center h-[70px]'>
        <div tv-focus="true" tv-enter="TogglePlay()" tabIndex={0} onClick={TogglePlay} className='cursor-pointer outline-0 focus:scale-125 transition-all focus:text-pink-600 text-white md:text-4xl text-3xl'>
          {isPlay ? <FaPause /> : <FaPlay />}
        </div>

        <PiScreencastBold tv-focus="true" tabIndex={0} className='cursor-pointer focus:scale-125 outline-0 transition-all focus:text-pink-600 text-white md:text-5xl text-2xl'/>
        <BsFullscreen tv-focus="true" tv-enter="ToggleFullscreen()" tabIndex={0} className='cursor-pointer focus:scale-125 outline-0 transition-all focus:text-pink-600 text-white md:text-4xl text-2xl' onClick={ToggleFullscreen}/>
        
        <div className='flex justify-center items-center'>
          <div tv-focus="true" tv-enter="ToogleMuted()" onClick={ToogleMuted} tabIndex={0} className='cursor-pointer outline-0 focus:scale-150 transition-all focus:text-pink-600 text-white md:text-4xl text-3xl'>
            {IsMuted ? <FaVolumeMute/> : <FaVolumeUp/>}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
