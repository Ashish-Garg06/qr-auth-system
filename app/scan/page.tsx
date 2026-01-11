'use client';

import { useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { Camera, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ScanPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scannedData, setScannedData] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        scanLoop();
      }
    } catch (err) {
      setError('Camera access denied or not available');
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const verifyCode = async (data: string) => {
  try {
    const url = new URL(data);
    const code = url.searchParams.get('code');

    const res = await fetch('/api/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });

    const result = await res.json();
    setScannedData(result.status);
  } catch {
    setScannedData('fake');
  }
};

  const scanLoop = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scan = () => {
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code) {
          verifyCode(code.data);
          stopCamera();
          return;
        }
      }
      requestAnimationFrame(scan);
    };

    scan();
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4 py-6">
      <button
        onClick={() => router.push('/')}
        className="flex items-center gap-2 text-gray-700 mb-4"
      >
        <ArrowLeft /> Back
      </button>

      <h1 className="text-3xl font-bold text-center mb-6">
        Scan Product QR Code
      </h1>

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4 text-center">
          {error}
        </div>
      )}

      {!scannedData ? (
        <div className="bg-white p-6 rounded-xl shadow-lg max-w-xl mx-auto">
          <div className="text-center mb-4">
            <Camera className="w-16 h-16 mx-auto text-indigo-600 mb-2" />
            <p className="text-gray-600">
              Point your camera at the QR code
            </p>
          </div>

          <video
            ref={videoRef}
            className="w-full rounded-lg border"
            playsInline
          />
          <canvas ref={canvasRef} className="hidden" />
        </div>
      ) : (
        <div className="bg-white p-6 rounded-xl shadow-lg max-w-xl mx-auto text-center">
          <h2 className="text-xl font-semibold mb-2 text-green-600">
            QR Code Detected
          </h2>

          <div className="bg-gray-100 p-4 rounded-lg text-sm break-all">
            {scannedData === 'genuine' && 'Genuine Product'}
            {scannedData === 'duplicate' && 'Duplicate / Already Scanned'}
            {scannedData === 'fake' && 'Fake Product'}

          </div>

          <button
            onClick={() => {
              setScannedData(null);
              startCamera();
            }}
            className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Scan Another
          </button>
        </div>
      )}
    </main>
  );
}
