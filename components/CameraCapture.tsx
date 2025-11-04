import React, { useState, useRef, useEffect, useCallback } from 'react';

interface CameraCaptureProps {
  setImageFile: (file: File | null) => void;
  imagePreview: string | null;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ setImageFile, imagePreview }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    try {
      setError(null);
      setImageFile(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      if (err instanceof Error) {
        if(err.name === 'NotAllowedError') {
            setError("Camera permission denied. Please allow camera access in your browser settings.");
        } else {
            setError(`Could not access the camera: ${err.message}`);
        }
      } else {
        setError("An unknown error occurred while accessing the camera.");
      }
      setStream(null);
    }
  }, [setImageFile]);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  }, [stream]);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [startCamera, stopCamera]);


  const takePicture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'parking-sign.jpg', { type: 'image/jpeg' });
            setImageFile(file);
            stopCamera();
          }
        }, 'image/jpeg', 0.95);
      }
    }
  };

  const retakePicture = () => {
      setImageFile(null);
      startCamera();
  }

  if (imagePreview) {
    return (
        <div className="w-full relative">
            <img src={imagePreview} alt="Captured parking sign" className="h-48 w-full object-contain rounded-lg bg-black/20" />
            <button
                onClick={retakePicture}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/80 text-slate-800 font-semibold py-2 px-4 rounded-full hover:bg-white transition backdrop-blur-sm"
            >
                Retake
            </button>
        </div>
    )
  }

  if (error) {
    return (
        <div className="w-full h-48 flex flex-col items-center justify-center bg-red-900/50 border border-red-500/50 text-red-200 rounded-lg p-4 text-center">
            <p className="font-semibold">Camera Error</p>
            <p className="text-sm">{error}</p>
            <button onClick={startCamera} className="mt-4 bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition">
                Try Again
            </button>
        </div>
    )
  }

  return (
    <div className="w-full relative h-48 bg-black/20 rounded-lg overflow-hidden flex items-center justify-center">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`w-full h-full object-cover ${stream ? 'block' : 'hidden'}`}
      />
      <canvas ref={canvasRef} className="hidden" />
      {!stream && <div className="text-slate-400">Starting camera...</div>}
      {stream && (
        <button
          onClick={takePicture}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full border-4 border-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-400/50 transition"
          aria-label="Take picture"
        >
          <div className="w-full h-full rounded-full bg-white active:bg-slate-200"></div>
        </button>
      )}
    </div>
  );
};

export default CameraCapture;