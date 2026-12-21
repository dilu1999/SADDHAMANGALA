"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Play, Sparkles } from "lucide-react";
import { type TeledramaWork } from "@/data/works";
import { NOIR_BLUR_DATA_URL } from "@/lib/blur";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface WorkCardProps {
  work: TeledramaWork;
}

/**
 * Teledrama card featuring abstract typographic poster art, dark gradient overlay,
 * subtle 3D tilt on hover, blue glow border, and animated layout transitions.
 */
export function WorkCard({ work }: WorkCardProps) {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [playing, setPlaying] = useState(false);

  const canEmbed = Boolean(work.youtubeId || work.youtubePlaylistId);
  const embedSrc = work.youtubeId
    ? `https://www.youtube.com/embed/${work.youtubeId}?autoplay=1`
    : work.youtubePlaylistId
      ? `https://www.youtube.com/embed/videoseries?list=${work.youtubePlaylistId}&autoplay=1`
      : null;

  const thumbnailSrc = work.youtubeId
    ? `https://i.ytimg.com/vi/${work.youtubeId}/hqdefault.jpg`
    : work.posterImage;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: py * -7, ry: px * 7 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.article
      layout
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }
      }
      className="clinical-card group relative flex flex-col overflow-hidden transition-transform duration-300 hover:scale-[1.04]"
      data-cursor="interactive"
    >
      {/* Poster / YouTube Thumbnail or Embedded Player */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.06]">
        {playing && embedSrc ? (
          <iframe
            src={embedSrc}
            title={`${work.title} on YouTube`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <>
            <Image
              src={thumbnailSrc}
              alt={`${work.title} (${work.yearLabel})`}
              fill
              unoptimized={Boolean(work.youtubeId)}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              placeholder="blur"
              blurDataURL={NOIR_BLUR_DATA_URL}
              className="object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-115"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/35 to-transparent"
            />

            {canEmbed && (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Play ${work.title} embedded video`}
                className="absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#2E9BFF]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#2E9BFF]/80 bg-[#050B14]/75 text-white shadow-[0_0_24px_rgba(46,155,255,0.45)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#2E9BFF]">
                  <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                </span>
              </button>
            )}
          </>
        )}

        {/* Top badges */}
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
          <span className="rounded-md border border-[#2E9BFF]/40 bg-[#050B14]/80 px-2.5 py-1 font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.2em] text-[#5CB3FF] uppercase backdrop-blur-sm">
            {work.yearLabel}
          </span>

          {work.featured && (
            <span className="inline-flex items-center gap-1 rounded-md border border-[#2E9BFF]/60 bg-[#2E9BFF]/20 px-2 py-1 font-[family-name:var(--font-montserrat)] text-[9px] font-medium tracking-[0.22em] text-white uppercase backdrop-blur-sm">
              <Sparkles className="h-3 w-3 text-[#5CB3FF]" aria-hidden="true" />
              FEATURED
            </span>
          )}
        </div>
      </div>

      {/* Metadata block */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.28em] text-[#2E9BFF] uppercase">
              {work.channel}
            </span>
          </div>
          <h3 className="mt-1.5 font-[family-name:var(--font-montserrat)] text-sm font-medium tracking-[0.16em] text-white uppercase transition-colors group-hover:text-[#5CB3FF]">
            {work.title}
          </h3>
          <p className="mt-2 text-xs font-light text-[#8FA3B8]">
            {work.roleLabel}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
          <span className="text-[11px] font-light text-[#4A6580]">
            {work.director ?? work.channel}
          </span>
          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
              `${work.title} ${work.channel} teledrama`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${work.title} on YouTube`}
            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-montserrat)] text-[9px] font-medium tracking-[0.2em] text-[#2E9BFF] uppercase transition-colors hover:text-[#5CB3FF]"
          >
            <span>YOUTUBE</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
