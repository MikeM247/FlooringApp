'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { computeMeasurement } from '@repo/shared';
import { signOut } from 'next-auth/react';

type IdObj = { id: string; name: string };

type Material = { id: string; name: string; textureUrl: string };

type Point = { x: number; y: number };

export default function DashboardPage() {
  const [projectName, setProjectName] = useState('Living Room Renovation');
  const [roomName, setRoomName] = useState('Main Room');
  const [project, setProject] = useState<IdObj | null>(null);
  const [room, setRoom] = useState<IdObj | null>(null);
  const [captureId, setCaptureId] = useState<string | null>(null);
  const [captureUrl, setCaptureUrl] = useState<string | null>(null);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [materialId, setMaterialId] = useState('');
  const [points, setPoints] = useState<Point[]>([]);
  const [measurement, setMeasurement] = useState<any>(null);
  const [vizId, setVizId] = useState<string | null>(null);
  const [vizStatus, setVizStatus] = useState<string>('');
  const [vizOutputUrl, setVizOutputUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    fetch('/api/materials')
      .then((r) => r.json())
      .then((data) => {
        setMaterials(data.materials ?? []);
        if (data.materials?.[0]) setMaterialId(data.materials[0].id);
      });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fafaf9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (points.length > 0) {
      const first = points[0];
      if (!first) return;
      ctx.beginPath();
      ctx.moveTo(first.x, first.y);
      for (const point of points.slice(1)) ctx.lineTo(point.x, point.y);
      ctx.strokeStyle = '#047857';
      ctx.lineWidth = 2;
      ctx.stroke();
      for (const point of points) {
        ctx.fillStyle = '#047857';
        ctx.beginPath();
        ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [points]);

  useEffect(() => {
    if (!vizId) return;
    const timer = setInterval(async () => {
      const response = await fetch(`/api/visualizations/${vizId}/status`);
      const json = await response.json();
      setVizStatus(json.visualization.status);
      if (json.visualization.outputUrl) {
        setVizOutputUrl(json.visualization.outputUrl);
      }
    }, 1200);
    return () => clearInterval(timer);
  }, [vizId]);

  const previewStyle = useMemo(() => {
    const selected = materials.find((m) => m.id === materialId);
    if (!selected) return undefined;
    return {
      backgroundImage: `url(${selected.textureUrl})`,
      backgroundSize: 'cover',
      clipPath: 'polygon(10% 70%, 90% 65%, 95% 95%, 5% 95%)',
    } as React.CSSProperties;
  }, [materials, materialId]);

  async function createProject() {
    const response = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: projectName }),
    });
    const json = await response.json();
    setProject(json.project);
  }

  async function createRoom() {
    if (!project) return;
    const response = await fetch('/api/rooms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId: project.id, name: roomName }),
    });
    const json = await response.json();
    setRoom(json.room);
  }

  async function onUpload(event: React.ChangeEvent<HTMLInputElement>) {
    if (!room) return;
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const photoDataUrl = String(reader.result);
      setCaptureUrl(photoDataUrl);
      const response = await fetch('/api/captures', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId: room.id, photoDataUrl }),
      });
      const json = await response.json();
      setCaptureId(json.capture.id);
    };
    reader.readAsDataURL(file);
  }

  async function savePlanAndMeasure() {
    if (!room || !captureId || points.length < 3) return;
    const calibration = { preset: 'MANUAL', pixels: 100, meters: 1 };

    await fetch('/api/plans', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomId: room.id, captureId, polygon: points, calibration, wastePercent: 10 }),
    });

    const response = await fetch('/api/measurements/compute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ polygon: points, calibration: { pixels: 100, meters: 1 }, wastePercent: 10 }),
    });
    const json = await response.json();
    setMeasurement(json.measurement);
  }

  async function createVisualization() {
    if (!room || !captureId || !materialId) return;
    const maskPolygon = [
      { x: 10, y: 70 },
      { x: 90, y: 65 },
      { x: 95, y: 95 },
      { x: 5, y: 95 },
    ];
    const response = await fetch('/api/visualizations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomId: room.id, captureId, materialId, maskPolygon }),
    });
    const json = await response.json();
    setVizId(json.visualization.id);
    setVizStatus(json.visualization.status);
  }

  async function favoriteVisualization() {
    if (!vizId) return;
    await fetch(`/api/visualizations/${vizId}/favorite`, { method: 'POST' });
  }

  function onCanvasClick(event: React.MouseEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setPoints((prev) => [...prev, { x: event.clientX - rect.left, y: event.clientY - rect.top }]);
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Flooring Dashboard</h1>
        <button className="rounded border px-3 py-2" onClick={() => signOut({ callbackUrl: '/login' })}>Sign out</button>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded bg-white p-4 shadow">
          <h2 className="text-xl font-medium">Measure Mode</h2>
          <input className="mt-3 w-full rounded border p-2" value={projectName} onChange={(e) => setProjectName(e.target.value)} />
          <button className="mt-2 rounded bg-emerald-700 px-3 py-2 text-white" onClick={createProject}>Create Project</button>

          <input className="mt-3 w-full rounded border p-2" value={roomName} onChange={(e) => setRoomName(e.target.value)} />
          <button className="mt-2 rounded bg-emerald-700 px-3 py-2 text-white" disabled={!project} onClick={createRoom}>Add Room</button>

          <input className="mt-3" type="file" accept="image/*" onChange={onUpload} disabled={!room} />
          <p className="mt-2 text-xs text-stone-600">Calibration presets supported in API: A4, CREDIT_CARD, MANUAL.</p>

          <canvas
            className="mt-3 w-full rounded border"
            ref={canvasRef}
            width={480}
            height={300}
            onClick={onCanvasClick}
          />
          <div className="mt-2 flex gap-2">
            <button className="rounded bg-stone-800 px-3 py-2 text-white" onClick={savePlanAndMeasure}>Save Plan + Compute</button>
            <button className="rounded border px-3 py-2" onClick={() => setPoints([])}>Clear Polygon</button>
          </div>
          {measurement ? (
            <div className="mt-3 rounded border bg-stone-50 p-3 text-sm">
              <p>Area: {measurement.areaSqM.toFixed(2)} m²</p>
              <p>Perimeter: {measurement.perimeterM.toFixed(2)} m</p>
              <p>With Waste: {measurement.areaWithWasteSqM.toFixed(2)} m²</p>
            </div>
          ) : null}
        </div>

        <div className="rounded bg-white p-4 shadow">
          <h2 className="text-xl font-medium">Visualize Mode</h2>
          <label className="mt-3 block text-sm">Material</label>
          <select className="mt-1 w-full rounded border p-2" value={materialId} onChange={(e) => setMaterialId(e.target.value)}>
            {materials.map((material) => (
              <option key={material.id} value={material.id}>{material.name}</option>
            ))}
          </select>

          <div className="relative mt-3 h-48 overflow-hidden rounded border bg-stone-100">
            {captureUrl ? <img src={captureUrl} className="h-full w-full object-cover" alt="capture" /> : null}
            <div className="absolute inset-0 opacity-70" style={previewStyle} />
          </div>

          <button className="mt-3 rounded bg-emerald-700 px-3 py-2 text-white" disabled={!captureId} onClick={createVisualization}>Create HQ Render Job</button>
          <p className="mt-2 text-sm">Status: {vizStatus || 'idle'}</p>
          {vizOutputUrl ? <img src={vizOutputUrl} alt="HQ render" className="mt-2 rounded border" /> : null}
          <button className="mt-2 rounded border px-3 py-2" disabled={!vizId} onClick={favoriteVisualization}>Save Favorite</button>
        </div>
      </section>
    </main>
  );
}

