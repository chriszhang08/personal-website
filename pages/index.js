import Head from "next/head";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";

const SpinningGlobe = dynamic(() => import("../components/SpinningGlobe"), {
  ssr: false,
});

function Stars({ count = 180 }) {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const colors = [
      "#ffffff",
      "#ffffff",
      "#ffffff",
      "#dff3ea",
      "#e9f2d6",
      "#99ddc8",
    ];
    setStars(
      Array.from({ length: count }, () => {
        const size = (Math.random() * 1.8 + 0.6).toFixed(2);
        return {
          left: (Math.random() * 100).toFixed(2),
          top: (Math.random() * 100).toFixed(2),
          size,
          duration: (1.8 + Math.random() * 3.4).toFixed(2),
          delay: (Math.random() * 4).toFixed(2),
          color: colors[(Math.random() * colors.length) | 0],
        };
      })
    );
  }, [count]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
      }}
    >
      {stars.map((s, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            borderRadius: "50%",
            background: s.color,
            boxShadow: `0 0 ${(s.size * 2).toFixed(1)}px ${s.color}`,
            animation: `tw ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

const STAR_PATH =
  "M12 2.5l2.95 6 6.6.96-4.78 4.66 1.13 6.58L12 17.6l-5.9 3.1 1.13-6.58L2.45 9.46l6.6-.96L12 2.5z";

function Legend() {
  const dot = (fill) => (
    <span
      aria-hidden="true"
      style={{
        width: 12,
        height: 12,
        borderRadius: "50%",
        background: fill,
        border: "2px solid #fff",
        boxSizing: "border-box",
        flex: "none",
      }}
    />
  );
  const items = [
    {
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d={STAR_PATH}
            fill="#f5c542"
            stroke="#fff"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "Home now",
    },
    { icon: dot("#000000"), label: "Work" },
    { icon: dot("#1e90ff"), label: "Travel" },
    {
      icon: (
        <img
          src="/michigan-m.png"
          alt=""
          width="16"
          height="16"
          style={{ width: 16, height: 16, objectFit: "contain" }}
        />
      ),
      label: "School",
    },
  ];
  return (
    <div className="home-legend">
      <ul>
        {items.map((it) => (
          <li key={it.label}>
            {it.icon}
            {it.label}
          </li>
        ))}
      </ul>
      <div className="home-eyebrow home-drag">Drag to spin</div>
    </div>
  );
}

function ClimateClock() {
  const [mounted, setMounted] = useState(false);
  const stripRef = useRef(null);
  useEffect(() => setMounted(true), []);

  // The widget sizes itself once its script loads, so measure the strip and
  // publish the space it takes. The globe, legend and panel sit above it.
  useEffect(() => {
    const el = stripRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const root = document.documentElement;
    const update = () => {
      const bottom = parseFloat(getComputedStyle(el).bottom) || 0;
      root.style.setProperty(
        "--clock-space",
        `${Math.ceil(el.offsetHeight + bottom + 12)}px`
      );
    };
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    update();
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      root.style.removeProperty("--clock-space");
    };
  }, []);

  return (
    <section ref={stripRef} className="climate-strip" aria-label="Climate Clock">
      <div className="climate-strip-label">
        <div className="home-eyebrow">Climate Clock</div>
        <div className="climate-strip-sub">
          Time left to limit warming to 1.5°C.
        </div>
      </div>
      <div className="climate-strip-widget">
        {mounted && (
          <>
            <Script
              src="https://climateclock.world/widget-v2.js"
              strategy="afterInteractive"
            />
            <climate-clock />
          </>
        )}
      </div>
      <a
        className="climate-strip-link"
        href="https://climateclock.world"
        target="_blank"
        rel="noopener noreferrer"
      >
        climateclock.world
      </a>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>Gaia · Chris Zhang</title>
        <meta
          name="description"
          content="Gaia — the Earth named as a living body, and what that asks of us now."
        />
      </Head>

      <div
        style={{
          position: "fixed",
          inset: 0,
          overflow: "hidden",
          fontFamily: "var(--font-sans)",
          background:
            "radial-gradient(ellipse 120% 90% at 50% 22%, #223633 0%, #1b2b28 42%, #142220 72%, #0f1a18 100%)",
        }}
      >
        <Stars />

        <div className="globe-glow" />

        <SpinningGlobe />

        <div className="home-intro">
          <h1>Gaia</h1>
          <p>
            Gaia is the literary form of the Greek word for earth, personified
            as a mother, who bore the sky, the sea, and the mountains from
            herself. The Greeks swore their oaths by her, gave their dead back
            to her, and told that Delphi had been hers before Apollo. Today
            the word is a duty - one climate, one body, one source - the
            mother everyone still relies on.
          </p>
        </div>

        <Legend />

        <ClimateClock />
      </div>
    </>
  );
}
