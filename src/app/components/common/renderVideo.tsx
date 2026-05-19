"use client";

import { useEffect, useRef, useState } from "react";

interface VideoThumbnail {
  url: string;
  alt: string;
}

interface VideoData {
  url: string;
  title: string;
  isYoutube: boolean;
  description: string;
  thumbnail: VideoThumbnail;
}

// Props for a component using this data
interface VideoComponentProps {
  data: VideoData;
  className: string;
  videoClassName: string;
}

export default function RenderVideo({
  data,
  className,
  videoClassName,
}: VideoComponentProps) {
  const { url, title, isYoutube, thumbnail } = data;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad || !containerRef.current) return;

    // Defer video loading until near the viewport to avoid offscreen work.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={containerRef} className={className}>
      {isYoutube ? (
        <iframe
          src={
            shouldLoad
              ? `${url}?rel=0&amp;autoplay=1&mute=1&controls=0&loop=1`
              : undefined
          }
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className={videoClassName}
        />
      ) : (
        <video
          className={videoClassName}
          controls
          muted
          loop
          playsInline
          preload={shouldLoad ? "metadata" : "none"}
          autoPlay={shouldLoad}
          poster={thumbnail?.url}
        >
          {shouldLoad ? <source src={url} type="video/mp4" /> : null}
        </video>
      )}
    </div>
  );
}
