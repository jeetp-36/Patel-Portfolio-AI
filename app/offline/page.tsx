'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { WifiOff, RefreshCw } from 'lucide-react';

export default function OfflinePage() {
  useEffect(() => {
    const checkOnline = () => {
      if (navigator.onLine) window.location.href = '/dashboard';
    };
    window.addEventListener('online', checkOnline);
    return () => window.removeEventListener('online', checkOnline);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-fade opacity-20" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
        className="relative glass-strong rounded-2xl p-8 max-w-md w-full text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-warning/15 flex items-center justify-center mx-auto mb-6">
          <WifiOff className="w-8 h-8 text-warning" />
        </div>
        <h1 className="font-display text-xl font-bold mb-2">You're Offline</h1>
        <p className="text-sm text-muted-foreground mb-6">
          Patel Portfolio AI is working in offline mode. Cached content is available.
          You'll be automatically redirected when your connection returns.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg gradient-primary text-white text-sm font-semibold glow-sm hover:glow-md transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
      </motion.div>
    </div>
  );
}
