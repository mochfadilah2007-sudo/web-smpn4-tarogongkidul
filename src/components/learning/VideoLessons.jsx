import React, { useState } from 'react';
import {
  Play,
  Film,
  ExternalLink,
  X,
  CheckCircle2,
  Clock,
  Atom,
  Calculator,
  Sparkles
} from 'lucide-react';
import { videoLessonsData } from '../../data/coursesData';

export default function VideoLessons() {
  const [selectedSubject, setSelectedSubject] = useState('Semua');
  const [selectedGrade, setSelectedGrade] = useState('Semua');
  const [activeVideo, setActiveVideo] = useState(null);

  const subjectOptions = [
    { id: 'Semua', label: 'Semua Mapel' },
    { id: 'ipa', label: 'IPA (Sains)' },
    { id: 'matematika', label: 'Matematika (MTK)' },
  ];

  const gradeOptions = ['Semua', '7', '8', '9'];

  // Filter video berdasarkan mapel dan kelas
  const filteredVideos = videoLessonsData.filter((v) => {
    const matchSubject = selectedSubject === 'Semua' || v.subjectId === selectedSubject;
    const matchGrade = selectedGrade === 'Semua' || v.gradeNumber === selectedGrade;
    return matchSubject && matchGrade;
  });

  return (
    <section
      id="video"
      className="py-16 md:py-24 relative bg-gradient-to-br from-slate-950 via-teal-950 to-slate-900 text-white overflow-hidden border-t border-slate-800/80"
    >
      {/* Subtle Cinema Ambient Glow */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Editorial Split Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/10 text-emerald-300 border border-white/15 mb-3 backdrop-blur-md">
              <Film className="w-3.5 h-3.5 text-amber-400" />
              <span>Cinema Belajar • Video Animasi Interaktif</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Belajar Lebih Hidup Lewat Video Animasi
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
              Visualisasi materi <strong className="text-white font-semibold">IPA</strong> &{' '}
              <strong className="text-amber-300 font-semibold">Matematika</strong> untuk jenjang Kelas 7, 8, dan 9 SMPN 4 Tarogong Kidul. Putar langsung dalam mode teater!
            </p>
          </div>

          {/* Filter Controls Bar (Dark Glass) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Filter Mapel */}
            <div className="flex items-center p-1.5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15">
              {subjectOptions.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubject(sub.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                    selectedSubject === sub.id
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>

            {/* Filter Kelas */}
            <div className="flex items-center p-1.5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15">
              <span className="text-[11px] font-bold text-slate-400 px-2.5 uppercase tracking-wider">
                Kelas:
              </span>
              {gradeOptions.map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGrade(g)}
                  className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                    selectedGrade === g
                      ? 'bg-amber-400 text-slate-950 shadow-md'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {g === 'Semua' ? 'Semua' : `${g}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Video Cinema Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => {
            const isIpa = video.subjectId === 'ipa';
            return (
              <div
                key={video.id}
                className="rounded-2xl overflow-hidden bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-emerald-400/45 hover:bg-white/[0.09] shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
              >
                <div>
                  {/* Video Thumbnail Container with Play Overlay */}
                  <div
                    onClick={() => setActiveVideo(video)}
                    className="relative aspect-video bg-slate-950 cursor-pointer overflow-hidden group/thumb"
                  >
                    <img
                      src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-500 opacity-90 group-hover/thumb:opacity-100"
                      loading="lazy"
                    />

                    {/* Gradient Scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/20"></div>

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                      <span
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold backdrop-blur-md shadow-xs ${
                          isIpa
                            ? 'bg-teal-950/85 text-emerald-300 border border-emerald-400/35'
                            : 'bg-amber-950/85 text-amber-300 border border-amber-400/35'
                        }`}
                      >
                        {video.grade}
                      </span>
                      <span className="px-2.5 py-1 rounded-xl text-[10px] font-bold bg-slate-950/75 text-white backdrop-blur-md flex items-center gap-1 border border-white/15">
                        <Clock className="w-3 h-3 text-amber-400" />
                        <span>Animasi</span>
                      </span>
                    </div>

                    {/* Center Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-2xl bg-emerald-500/95 text-slate-950 flex items-center justify-center shadow-xl shadow-black/50 border border-white/30 group-hover/thumb:scale-110 group-hover/thumb:bg-amber-400 transition-all duration-300">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </div>
                    </div>

                    {/* Bottom Topic on Thumbnail */}
                    <div className="absolute bottom-2.5 left-3 right-3 text-white pointer-events-none flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-200 block truncate">
                        Topik: {video.topic}
                      </span>
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 flex-shrink-0 opacity-80" />
                    </div>
                  </div>

                  {/* Card Content Info */}
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold">
                      {isIpa ? (
                        <span className="text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded-lg border border-emerald-400/25 flex items-center gap-1">
                          <Atom className="w-3 h-3 text-emerald-400" />
                          <span>IPA</span>
                        </span>
                      ) : (
                        <span className="text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-lg border border-amber-400/25 flex items-center gap-1">
                          <Calculator className="w-3 h-3 text-amber-400" />
                          <span>Matematika</span>
                        </span>
                      )}
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400">{video.badge}</span>
                    </div>

                    <h3 className="font-display text-base font-bold text-white group-hover:text-emerald-300 transition-colors line-clamp-2 leading-snug">
                      {video.title}
                    </h3>

                    <p className="text-xs text-slate-300/80 leading-relaxed line-clamp-2">
                      {video.description}
                    </p>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => setActiveVideo(video)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white bg-white/10 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-500 hover:text-slate-950 border border-white/15 hover:border-transparent transition-all duration-200"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Putar Video Animasi</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredVideos.length === 0 && (
          <div className="text-center py-12 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 max-w-md mx-auto p-8">
            <Film className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h4 className="font-display text-base font-bold text-white">Tidak Ada Video Ditemukan</h4>
            <p className="text-xs text-slate-300 mt-1">
              Coba sesuaikan kombinasi filter mata pelajaran atau jenjang kelas di atas.
            </p>
            <button
              onClick={() => { setSelectedSubject('Semua'); setSelectedGrade('Semua'); }}
              className="mt-4 px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors"
            >
              Reset Filter
            </button>
          </div>
        )}

      </div>

      {/* Responsive Interactive Video Modal Player */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-slate-900 rounded-2xl max-w-4xl w-full border border-slate-700/80 shadow-2xl overflow-hidden text-white relative">

            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/95">
              <div className="flex items-center gap-2.5 pr-4 min-w-0">
                <span className="px-2.5 py-1 rounded-xl text-[10px] font-bold bg-teal-500/20 text-emerald-300 border border-emerald-500/30 flex-shrink-0">
                  {activeVideo.grade}
                </span>
                <span className="text-xs sm:text-sm font-bold text-white truncate">
                  {activeVideo.title}
                </span>
              </div>

              <button
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex-shrink-0"
                aria-label="Tutup Pemutar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 16:9 Responsive YouTube Embed Iframe */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`${activeVideo.embedUrl}?autoplay=1&rel=0`}
                title={activeVideo.title}
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>

            {/* Modal Bottom Detail Info */}
            <div className="p-5 sm:p-6 space-y-3 bg-slate-900">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-white">
                    {activeVideo.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Mata Pelajaran: <strong className="text-emerald-300 font-semibold">{activeVideo.subjectName}</strong> • {activeVideo.grade}
                  </p>
                </div>

                <a
                  href={activeVideo.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors w-fit"
                >
                  <span>Buka di YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeVideo.description}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Media Pembelajaran Resmi PATARKID</span>
                </span>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white transition-all"
                >
                  Tutup & Lanjut Belajar
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
