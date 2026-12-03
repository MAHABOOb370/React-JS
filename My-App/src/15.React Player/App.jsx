import React,{useState} from 'react'
import ReactPlayer from 'react-player'
import './App.scss'

const App = () => {
    const[isPlaying,setIsPlaying] = useState(false) 
    const[isMuted,setIsMuted] = useState(false)
    const[volume,setVolume] = useState(0.8)
    const[duration,setDuration] = useState(0)

    function handlePlayPause(){
        setIsPlaying(!isPlaying)
    }

    function handleMuteUnmuted(){
        setIsMuted(!isMuted)
    }

    function handleVolumeChange(e){
        setVolume(e.target.value)
    }

    function handleDurationChange(e){
        setDuration(Math.ceil(e.target.duration));
    }

    function formatTime(seconds){
        const min = Math.floor(seconds/60);
        const sec = seconds % 60;
        return `${min}:${String(sec).padStart(2,"0")}`;
    }

  return (
    <div>
      <ReactPlayer
      src='https://youtu.be/iulDFgiGngQ?si=-RCFwd0Rm0UVAlgP'
      width={'100%'}
      height={'500px'}
      playing={isPlaying}
      muted={isMuted}
      volume={volume}
      onDurationChange={handleDurationChange}
      />
      <article>
        <span>0</span>
        <input type="range" width={'100%'} />
        <span>{formatTime(duration)}</span>
      </article>
      <section>
        <div className="left">
            <button onClick={handleMuteUnmuted}>{isMuted ? "Unmute":"Mute"}</button>
            <input value={volume} onChange={handleVolumeChange} max={1} step={0.1} min={0} type="range" />
        </div>

        <div className="middle">
            <button onClick={handlePlayPause}>{isPlaying ? "pause" : 'play'}</button>
        </div>

        <div className='right'>
            <button>Fullscreen</button>
        </div>
      </section>
    </div>
  )
}

export default App
