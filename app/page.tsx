'use client';

import { Shield, Camera, QrCode } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <Shield className="w-24 h-24 text-indigo-600 mb-6" />

      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
        QR-Based Product Authentication
      </h1>

      <p className="text-gray-600 text-lg text-center max-w-xl mb-10">
        Verify product authenticity using secure, unique QR codes. 
        Scan instantly and detect counterfeit products.
      </p>

      <div className="flex flex-col md:flex-row gap-6">
        <button
          onClick={() => router.push('/scan')}
          className="flex items-center gap-3 bg-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition border-2 border-transparent hover:border-indigo-500"
        >
          <Camera className="w-6 h-6 text-indigo-600" />
          <span className="font-semibold text-gray-800">Scan Product</span>
        </button>

        <button
          onClick={() => router.push('/admin')}
          className="flex items-center gap-3 bg-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition border-2 border-transparent hover:border-indigo-500"
        >
          <QrCode className="w-6 h-6 text-indigo-600" />
          <span className="font-semibold text-gray-800">Admin Portal</span>
        </button>
      </div>
    </main>
  );
}
