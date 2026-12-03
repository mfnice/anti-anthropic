"use client";

import { useState } from "react";
import styles from "./HomePage.module.css";

export default function VideoFeature({ title, action }: { title: string; action: string }) {
  const [playing, setPlaying] = useState(false);

  return playing ? (
    <iframe
      className={styles.videoFrame}
      title={title}
      src="https://www.youtube-nocookie.com/embed/wjZofJX0v4M?autoplay=1"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen
    />
  ) : (
    <button className={styles.play} type="button" onClick={() => setPlaying(true)}>
      <span aria-hidden>▶</span> {action}
    </button>
  );
}
