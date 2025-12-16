"use client"
import React, { useEffect, useRef, useState } from 'react'
import Hls ,{Level} from 'hls.js';

export default function LiveVideo({ playListUrl }: { playListUrl: string }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const hlsRef = useRef<Hls | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLive, setIsLive] = useState(false);
    const [qualityLevel, setQualityLevel] = useState<Level[]>([]);
    const [currentQuality, setCurrentQuality] = useState<number | null>(-1);
    const [needsInteraction, setNeedsInteraction] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const video = videoRef.current;
        if (Hls.isSupported() && video) {
            const hls = new Hls({
                // enable live streaming optimization (letancy)
                liveSyncDurationCount: 3,
                liveMaxLatencyDurationCount: 5,
                maxBufferLength: 30,
                maxMaxBufferLength: 60,
                lowLatencyMode: true,
                backBufferLength: 90,
                abrEwmaFastLive: 3,
                abrEwmaSlowLive: 9,
                enableWorker: true,
                startLevel: -1,
            });
            hlsRef.current = hls;

            // load live playlist
            hls.loadSource(playListUrl);
            hls.attachMedia(video);

            //when the main playlist is loaded
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                video.muted = true;
                
                setQualityLevel(hls.levels as unknown as Level[])
                setIsLive(true)
                setIsLoading(false)
                setNeedsInteraction(true);
            });


            //to switch quality level
            hls.on(Hls.Events.LEVEL_SWITCHED, (event, data) => {
                console.log(`quality level ===> , ${data.level}`)
                setCurrentQuality(data.level)
            })

            // handles different types of streaming errors
            hls.on(Hls.Events.ERROR, (event, data) => {
                if (data.fatal) {
                    setError(`Stream error: ${data.details}`)
                }
            })

            return () => {
                hls.destroy();
            }
        } else if (video?.canPlayType('application/vnd.apple.mpegurl')) {
            // safari native hls support
            video.src = playListUrl;
            setIsLive(true)
        } else {
            setError("Live streaming not supported in this browser")
        }
    }, [playListUrl]);


    const startVideo = () => {
        const video = videoRef.current;
        if (video && isLive) { 
            video.play().then(() => {
            setNeedsInteraction(false); 
        }).catch(e => {
            setError("Failed to start video after interaction.");
        });
        }
    }

    const stopVideo = () => {
        const video = videoRef.current;
        if (video) { video.pause() }
    }

    const changeQuality = (levelIndex: number) => {
        if (hlsRef.current) {
            hlsRef.current.currentLevel = levelIndex;
        }
    }


    return (
        <>
            <div className='w-1/2 mx-auto'>
                <div className='mb-2 '>
                    <span
                        className={`text-sm font-bold ${isLive ? 'text-green-500' : 'text-red-500'}`}>
                        {isLive ? 'LIVE' : 'OFFLINE'}
                    </span>
                </div>
      {error ? (
                    <div className='text-red-500'>Error: {error}</div>
                ) : (
                    <div>
                        <video
                            ref={videoRef}
                            controls ={!needsInteraction}
                            className='w-full h-auto'
                        />
                       <div>
                         <button
                            key={-1}
                            onClick={() => changeQuality(-1)}
                            className={`${currentQuality === -1 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'} px-2 py-1 mx-1 rounded-md`}>
                            Auto
                        </button>
                        <span className='text-blue-600'> ====* change resolution automatically based on internet speed</span>
                       </div>
                        <div className='mt-2'>
                            {qualityLevel.map((level, index) => (
                                <button key={index} onClick={() => changeQuality(index)} className={`${currentQuality === index ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'} px-2 py-1 mx-1 rounded-md`}>
                                    {level.height}p
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                <div className='mt-2'>
                    <button onClick={startVideo} disabled={!isLive} className='bg-blue-500 text-white px-4 py-2 rounded-md'>
                        Start Watching
                    </button>
                    <button onClick={stopVideo} className='ml-2 bg-red-500 text-white px-4 py-2 rounded-md'>
                        Stop
                    </button>
                </div>
            </div>
        </>
    )
}
