'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

type Stats = {
  total: number;
  genuine: number;
  duplicate: number;
};

type QRItem = {
  code: string;
  scan_count: number;
  created_at: string;
};

export default function AdminPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [list, setList] = useState<QRItem[]>([]);
  const [qrImage, setQrImage] = useState<string | null>(null);

  useEffect(() => {
    fetchStats();
    fetchList();
  }, []);

  async function fetchStats() {
    const res = await fetch('/api/admin/stats');
    setStats(await res.json());
  }

  async function fetchList() {
    const res = await fetch('/api/admin/list');
    setList(await res.json());
  }

  async function generateQR() {
    const res = await fetch('/api/admin/generate', { method: 'POST' });
    const data = await res.json();

    const url = `${window.location.origin}/scan?code=${data.code}`;
    const img = await QRCode.toDataURL(url);
    setQrImage(img);

    fetchStats();
    fetchList();
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login';
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <button onClick={logout} className="text-red-600 font-semibold">
            Logout
          </button>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <StatCard title="Total QR Codes" value={stats.total} />
            <StatCard title="Genuine Scans" value={stats.genuine} />
            <StatCard title="Duplicate Scans" value={stats.duplicate} />
          </div>
        )}

        {/* Generate */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Generate New QR</h2>
          <button
            onClick={generateQR}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg"
          >
            Generate QR Code
          </button>

          {qrImage && (
            <img src={qrImage} alt="QR" className="mt-4 w-40" />
          )}
        </div>

        {/* Table */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Recent QR Codes</h2>
          <table className="w-full text-left border">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2">Code</th>
                <th className="p-2">Scans</th>
                <th className="p-2">Created</th>
              </tr>
            </thead>
            <tbody>
              {list.map((q) => (
                <tr key={q.code} className="border-t">
                  <td className="p-2 font-mono text-sm">{q.code}</td>
                  <td className="p-2">{q.scan_count}</td>
                  <td className="p-2 text-sm">
                    {new Date(q.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </main>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-500">{title}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}
