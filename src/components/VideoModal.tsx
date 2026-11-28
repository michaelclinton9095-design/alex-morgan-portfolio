import React, { useEffect, useRef, useState } from 'react';
import { X, Play, Download, CheckCircle, ExternalLink, ShieldCheck } from 'lucide-react';

export interface VideoPlaylistItem {
  id: string;
  title: string;
  url: string;
  badge?: string;
  subtitle?: string;
}

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  title: string;
  subtitle?: string;
  badges?: { label: string; color?: string }[];
  playlist?: VideoPlaylistItem[];
}

export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  onClose,
  videoUrl,
  title,
  subtitle,
  badges,
  playlist
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentUrl, setCurrentUrl] = useState(videoUrl);
  const [currentTitle, setCurrentTitle] = useState(title);
  const [currentSubtitle, setCurrentSubtitle] = useState(subtitle);

  useEffect(() => {
    setCurrentUrl(videoUrl);
    setCurrentTitle(title);
    setCurrentSubtitle(subtitle);
  }, [videoUrl, title, subtitle, isOpen]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      // Attempt auto-play when modal opens
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().catch(() => {
            // Autoplay policy fallback (user can click play)
          });
        }
      }, 150);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 text-white rounded-2xl max-w-4xl w-full max-h-[95vh] overflow-hidden shadow-2xl border border-slate-700/80 flex flex-col relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center shadow-md">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <span>{currentTitle}</span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950/90 text-emerald-400 border border-emerald-800">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Verified 1080p Playable</span>
                </span>
              </h3>
              {currentSubtitle && (
                <p className="text-xs text-slate-400 font-medium">
                  {currentSubtitle}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 transition-colors"
            aria-label="Close video player"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Stage */}
        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
          <video
            ref={videoRef}
            key={currentUrl}
            src={currentUrl}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
          >
            Your browser does not support HTML5 video playback.
          </video>
        </div>

        {/* Playlist switcher if multiple master videos provided */}
        {playlist && playlist.length > 0 && (
          <div className="bg-slate-950 px-4 py-3 border-t border-slate-800">
            <div className="text-[11px] font-semibold text-slate-400 mb-2 uppercase tracking-wider flex items-center justify-between">
              <span>Master Demos Showcase Playlist:</span>
              <span className="text-[10px] text-sky-400 font-normal">Click to switch video</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
              {playlist.map((item) => {
                const isActive = currentUrl === item.url;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentUrl(item.url);
                      setCurrentTitle(item.title);
                      if (item.subtitle) setCurrentSubtitle(item.subtitle);
                    }}
                    className={`flex items-start gap-2.5 p-2 rounded-xl text-left transition-all border cursor-pointer ${
                      isActive
                        ? 'bg-sky-950/80 border-sky-500 text-white shadow-md shadow-sky-950/60 ring-1 ring-sky-500'
                        : 'bg-slate-900 hover:bg-slate-800/80 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      isActive ? 'bg-sky-500 text-white shadow-sm' : 'bg-slate-800 text-slate-400'
                    }`}>
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold truncate">
                          {item.title}
                        </span>
                      </div>
                      {item.badge && (
                        <span className="inline-block text-[10px] text-sky-400 font-medium truncate">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer info & controls */}
        <div className="px-5 py-4 bg-slate-900/95 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 font-mono text-[11px] border border-slate-700">
              Format: H.264 / AVC1 MP4
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 font-mono text-[11px] border border-slate-700">
              Hardware Decoded • 60 FPS
            </span>
            {badges?.map((b, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md bg-sky-950/80 text-sky-300 font-medium text-[11px] border border-sky-800"
              >
                {b.label}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <a
              href={currentUrl}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition-colors border border-slate-700 text-xs shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download MP4</span>
            </a>
            <button
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold transition-colors text-xs shadow-sm"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
