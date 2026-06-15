import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { Server as SocketIOServer } from "socket.io";
import http from "http";

// Types
interface Drone {
  id: string;
  status: 'active' | 'charging' | 'offline' | 'maintenance';
  battery: number;
  lat: number;
  lng: number;
  altitude: number;
  speed: number;
  lastUpdated: string;
}

// Mock Database
const drones: Record<string, Drone> = {
  'DRN-Alpha': { id: 'DRN-Alpha', status: 'active', battery: 85, lat: 48.8566, lng: 2.3522, altitude: 120, speed: 45, lastUpdated: new Date().toISOString() },
  'DRN-Beta': { id: 'DRN-Beta', status: 'active', battery: 42, lat: 48.8600, lng: 2.3400, altitude: 80, speed: 30, lastUpdated: new Date().toISOString() },
  'DRN-Gamma': { id: 'DRN-Gamma', status: 'charging', battery: 12, lat: 48.8500, lng: 2.3600, altitude: 0, speed: 0, lastUpdated: new Date().toISOString() },
  'DRN-Delta': { id: 'DRN-Delta', status: 'offline', battery: 0, lat: 48.8700, lng: 2.3300, altitude: 0, speed: 0, lastUpdated: new Date().toISOString() },
};

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const io = new SocketIOServer(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/drones", (req, res) => {
    res.json(Object.values(drones));
  });

  app.get("/api/drones/:id", (req, res) => {
    const drone = drones[req.params.id];
    if (drone) res.json(drone);
    else res.status(404).json({ error: "Drone not found" });
  });

  app.post("/api/drones/:id/command", (req, res) => {
    const { command } = req.body;
    const drone = drones[req.params.id];
    if (!drone) return res.status(404).json({ error: "Drone not found" });
    
    // Process command
    if (command === 'RTL') drone.status = 'charging'; // Return to launch
    if (command === 'LAUNCH' && drone.battery > 20) drone.status = 'active';
    
    io.emit('drone_update', drone);
    res.json({ success: true, drone });
  });

  io.on('connection', (socket) => {
    console.log('[KHAELOS_CORE] Client connected:', socket.id);
    socket.emit('initial_drones', Object.values(drones));
    
    socket.on('disconnect', () => {
      console.log('[KHAELOS_CORE] Client disconnected:', socket.id);
    });
  });

  // Simulation Loop
  setInterval(() => {
    let updated = false;
    Object.values(drones).forEach(drone => {
      if (drone.status === 'active') {
        drone.lat += (Math.random() - 0.5) * 0.001;
        drone.lng += (Math.random() - 0.5) * 0.001;
        drone.battery = Math.max(0, drone.battery - 0.1);
        drone.altitude += (Math.random() - 0.5) * 2;
        if (drone.battery < 15) drone.status = 'charging';
        updated = true;
      } else if (drone.status === 'charging') {
        drone.battery = Math.min(100, drone.battery + 1);
        if (drone.battery > 90) drone.status = 'active';
        updated = true;
      }
      drone.lastUpdated = new Date().toISOString();
    });
    
    if (updated) {
      io.emit('drones_update', Object.values(drones));
    }
  }, 1000);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`[KHAELOS_CORE] Server running on port ${PORT}`);
  });
}

startServer();
