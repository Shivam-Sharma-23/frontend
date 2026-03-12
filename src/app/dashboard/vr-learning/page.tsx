"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BoxSelect, 
  Users, 
  BookOpen, 
  MonitorPlay,
  ArrowRight,
  Mic,
  MicOff,
  Video,
  LogOut
} from "lucide-react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Box, Sphere, Grid, Text } from "@react-three/drei";

// --- 3D Components ---

function Avatar({ position, color = "hotpink", label = "User" }: any) {
  return (
    <group position={position}>
      {/* Head */}
      <Sphere args={[0.3, 32, 32]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color={color} />
      </Sphere>
      {/* Body */}
      <Box args={[0.7, 1, 0.4]} position={[0, 0.7, 0]}>
        <meshStandardMaterial color={color} />
      </Box>
      {/* Name Tag */}
      <Text position={[0, 2, 0]} fontSize={0.2} color="white" anchorX="center" anchorY="middle">
        {label}
      </Text>
    </group>
  );
}

function VirtualClassroom() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} castShadow />
      <Environment preset="city" />

      {/* Floor Grid */}
      <Grid infiniteGrid fadeDistance={50} sectionColor="#4f46e5" cellColor="#818cf8" position={[0, -0.01, 0]} />
      
      {/* Interactive Whiteboard */}
      <Box args={[8, 4, 0.2]} position={[0, 2.5, -5]}>
        <meshStandardMaterial color="#f8fafc" roughness={0.2} />
      </Box>
      <Text position={[0, 2.5, -4.89]} fontSize={0.4} color="#1e293b" anchorX="center" anchorY="middle">
        Advanced Data Structures - Graph Theory
      </Text>
      
      {/* Desks/Podium */}
      <Box args={[2, 1, 1]} position={[0, 0.5, -3]}>
        <meshStandardMaterial color="#334155" />
      </Box>

      {/* Other Users in the Room */}
      <Avatar position={[-2, 0, 0]} color="#ec4899" label="Alice (Mentor)" />
      <Avatar position={[2, 0, 2]} color="#10b981" label="John" />
      <Avatar position={[-3, 0, 3]} color="#f59e0b" label="Sarah" />
      
      <OrbitControls makeDefault maxPolarAngle={Math.PI / 2} minDistance={2} maxDistance={15} />
    </>
  );
}


// --- Main Page UI ---

export default function VRLearningHub() {
  const [activeRoom, setActiveRoom] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  const rooms = [
    { id: "class-101", title: "Virtual Classroom", icon: <MonitorPlay className="w-6 h-6" />, desc: "Join live professor lectures with a shared 3D whiteboard and spatial audio.", color: "indigo" },
    { id: "study-hall", title: "Silent Study Hall", icon: <BookOpen className="w-6 h-6" />, desc: "A calm, ambient virtual environment for focused, distraction-free studying alongside peers.", color: "emerald" },
    { id: "mentor-room", title: "1-on-1 Mentor Space", icon: <Users className="w-6 h-6" />, desc: "Private immersive rooms for career counseling and mock interview practices.", color: "pink" }
  ];

  if (activeRoom) {
    // Render the VR Canvas Engine
    return (
      <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col">
        {/* HUD Overlay */}
        <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start z-10 pointer-events-none">
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 p-4 rounded-2xl pointer-events-auto">
            <h2 className="text-white font-bold flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span> 
              Live WebXR Session
            </h2>
            <p className="text-slate-400 text-sm mt-1">Room ID: {activeRoom}</p>
          </div>

          <div className="flex gap-3 pointer-events-auto">
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className={`p-4 rounded-2xl transition-colors ${isMuted ? 'bg-rose-500/20 text-rose-500 border border-rose-500/50' : 'bg-slate-800/80 text-white border border-slate-700 hover:bg-slate-700'}`}
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>
            <button className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-white hover:bg-slate-700 transition-colors">
              <Video className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setActiveRoom(null)}
              className="px-6 py-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold flex items-center gap-2 transition-colors shadow-lg shadow-rose-900/50"
            >
              <LogOut className="w-5 h-5" /> Leave Room
            </button>
          </div>
        </div>

        {/* Instructions Overlay */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/80 backdrop-blur-md border border-slate-700 px-6 py-3 rounded-full text-white text-sm z-10 font-medium pointer-events-none">
          Click and drag to look around. Scroll to zoom.
        </div>

        {/* 3D Context */}
        <div className="flex-1 w-full h-full cursor-grab active:cursor-grabbing">
          <Canvas camera={{ position: [0, 2, 8], fov: 60 }}>
             <VirtualClassroom />
          </Canvas>
        </div>
      </div>
    );
  }

  // Render the Lounge Selector
  return (
    <div className="max-w-6xl mx-auto pb-10">
      <div className="mb-12">
         <h1 className="text-4xl font-bold text-slate-900 dark:text-white flex items-center gap-3 mb-4">
           <BoxSelect className="w-10 h-10 text-cyan-500" /> WebXR Environments
         </h1>
         <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
           Step into immersive learning. Whether you need a collaborative whiteboard or a silent study hall, our VR capabilities bring the campus to you.
         </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rooms.map((room, idx) => (
          <motion.div
            key={room.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 dark:hover:border-cyan-500/50 transition-all group flex flex-col h-full relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-${room.color}-500/10 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-150`}></div>
            
            <div className={`w-14 h-14 bg-${room.color}-50 dark:bg-${room.color}-900/30 text-${room.color}-600 dark:text-${room.color}-400 rounded-2xl flex items-center justify-center mb-6 shadow-sm relative z-10`}>
              {room.icon}
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 relative z-10">{room.title}</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 flex-1 relative z-10 leading-relaxed">
              {room.desc}
            </p>

            <button 
              onClick={() => setActiveRoom(room.id)}
              className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-lg relative z-10"
            >
              Enter Environment <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        ))}
      </div>
      
      {/* Hardware check banner */}
      <div className="mt-12 glass p-6 rounded-2xl bg-cyan-50/50 dark:bg-cyan-900/10 border border-cyan-100 dark:border-cyan-900/30 flex items-start gap-4">
        <div className="p-3 bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-400 rounded-xl">
          <BoxSelect className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white mb-1">Hardware Compatibility Detected</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Your current browser supports WebXR 3D rendering. A VR headset is <strong>not required</strong>—you can navigate immersive rooms using your mouse and keyboard, but connecting a Meta Quest or Apple Vision Pro will automatically enable fully immersive tracking.
          </p>
        </div>
      </div>
    </div>
  );
}
