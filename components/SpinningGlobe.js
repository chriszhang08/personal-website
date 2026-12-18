import { useEffect, useMemo, useRef, useState } from "react";
import Globe from "react-globe.gl";
import * as THREE from "three";
import cities, { citiesById } from "../constants/cities";
import CityPopup from "./CityPopup";

const PALETTE = {
  ocean: "#1d3a3d",
  land: "#95bf74",
  edge: "#659b5e",
  atmosphere: "#99ddc8",
};

const COUNTRIES_URL =
  "https://unpkg.com/three-globe/example/country-polygons/ne_110m_admin_0_countries.geojson";

const PIN_SIZE = 16;
const HOME_SIZE = 24;
const LOGO_SIZE = 28;
// Invisible hit area around each marker so pins are easy to click and tap.
const HIT_SIZE = 36;

// Original pin icons: gold star for home, black dots for work, blue dots for
// travel, the Michigan M for school. A white ring keeps the dots legible over
// the dark ocean and the willow-green land.
const PIN_STYLES = {
  work: { fill: "#000000", ring: "#ffffff" },
  travel: { fill: "#1e90ff", ring: "#ffffff" },
};

const MICHIGAN_M_SRC = "/michigan-m.png";

function dotMarkup({ fill, ring }, size) {
  return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${fill};border:2.5px solid ${ring};box-sizing:border-box;box-shadow:0 2px 6px rgba(0,0,0,.5);transition:transform .15s;transform-origin:center;"></div>`;
}

function starMarkup(size) {
  // Inline SVG star — drop shadow + white stroke so it pops against land/ocean.
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" style="display:block;filter:drop-shadow(0 2px 4px rgba(0,0,0,.55));transition:transform .15s;transform-origin:center;"><path d="M12 2.5l2.95 6 6.6.96-4.78 4.66 1.13 6.58L12 17.6l-5.9 3.1 1.13-6.58L2.45 9.46l6.6-.96L12 2.5z" fill="#f5c542" stroke="rgba(255,255,255,.9)" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
}

function logoMarkup(src, size) {
  return `<img src="${src}" alt="" width="${size}" height="${size}" style="display:block;width:${size}px;height:${size}px;object-fit:contain;filter:drop-shadow(0 2px 4px rgba(0,0,0,.55));transition:transform .15s;transform-origin:center;" />`;
}

function buildPinElement(city, onClick) {
  // react-globe.gl writes `transform` on this wrapper every frame to
  // position the pin — do NOT mutate transform/opacity here.
  const wrap = document.createElement("div");

  let innerHTML;
  let size = PIN_SIZE;
  if (city.kind === "school") {
    size = LOGO_SIZE;
    innerHTML = logoMarkup(MICHIGAN_M_SRC, size);
  } else if (city.kind === "home") {
    size = HOME_SIZE;
    innerHTML = starMarkup(size);
  } else if (city.kind === "travel") {
    innerHTML = dotMarkup(PIN_STYLES.travel, size);
  } else {
    innerHTML = dotMarkup(PIN_STYLES.work, size);
  }

  wrap.dataset.cityId = city.id;
  wrap.style.cssText = `width:${HIT_SIZE}px;height:${HIT_SIZE}px;display:flex;align-items:center;justify-content:center;cursor:pointer;pointer-events:auto;border-radius:50%;`;
  wrap.innerHTML = innerHTML;
  wrap.tabIndex = 0;
  wrap.setAttribute("role", "button");
  wrap.setAttribute("aria-label", city.label || city.id);
  wrap.title = city.label || "";
  const marker = wrap.firstElementChild;

  wrap.addEventListener("mouseenter", () => {
    if (marker) marker.style.transform = "scale(1.25)";
  });
  wrap.addEventListener("mouseleave", () => {
    if (marker) marker.style.transform = "scale(1)";
  });
  wrap.addEventListener("click", (e) => {
    e.stopPropagation();
    onClick(city.id);
  });
  wrap.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick(city.id);
    }
  });

  return wrap;
}

export default function SpinningGlobe() {
  const globeRef = useRef(null);
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [countries, setCountries] = useState([]);
  const [activeId, setActiveId] = useState(null);
  // Set once the visitor picks a place, so the default London panel on
  // desktop never overrides a real choice.
  const pickedRef = useRef(false);

  // Stable click handler exposed to vanilla DOM events.
  const handlersRef = useRef({ onPinClick: () => {} });
  handlersRef.current.onPinClick = (id) => {
    const c = citiesById[id];
    if (!c) return;
    pickedRef.current = true;
    setActiveId(id);
    const g = globeRef.current;
    if (g) {
      const controls = g.controls && g.controls();
      if (controls) controls.autoRotate = false;
      if (typeof g.pointOfView === "function") {
        g.pointOfView({ lat: c.lat, lng: c.lon, altitude: 2.4 }, 800);
      }
    }
  };

  const closePopup = () => {
    pickedRef.current = true;
    setActiveId(null);
    const g = globeRef.current;
    if (g) {
      const controls = g.controls && g.controls();
      if (controls) controls.autoRotate = true;
    }
  };

  useEffect(() => {
    let cancelled = false;
    fetch(COUNTRIES_URL)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setCountries(data.features || []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        setSize({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const globeMaterial = useMemo(
    () =>
      new THREE.MeshPhongMaterial({
        color: new THREE.Color(PALETTE.ocean),
        shininess: 8,
      }),
    []
  );

  const handleReady = () => {
    const g = globeRef.current;
    if (!g || typeof g.controls !== "function") return;
    const controls = g.controls();
    if (controls) {
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.5;
      controls.enableZoom = false;
    }
    g.pointOfView({ lat: 20, lng: 20, altitude: 2.4 }, 0);
    // On wide screens the panel has room beside the globe, so open it on
    // London (home now). On phones it would cover the globe, so wait for a tap.
    if (!pickedRef.current && window.matchMedia("(min-width: 901px)").matches) {
      setActiveId("london");
    }
  };

  // Ring the selected pin. react-globe.gl owns each wrapper's transform, so
  // only touch box-shadow here.
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    root.querySelectorAll("[data-city-id]").forEach((el) => {
      el.style.boxShadow =
        el.dataset.cityId === activeId
          ? "0 0 0 3px rgba(153,221,200,.6)"
          : "none";
    });
  }, [activeId, size.width]);

  const activeCity = activeId ? citiesById[activeId] : null;

  return (
    <>
      <div ref={containerRef} className="globe-stage">
        {size.width > 0 && (
          <Globe
            ref={globeRef}
            width={size.width}
            height={size.height}
            backgroundColor="rgba(0,0,0,0)"
            showAtmosphere
            atmosphereColor={PALETTE.atmosphere}
            atmosphereAltitude={0.18}
            showGlobe
            globeMaterial={globeMaterial}
            polygonsData={countries}
            polygonAltitude={0.005}
            polygonCapColor={() => PALETTE.land}
            polygonSideColor={() => "rgba(0,0,0,0)"}
            polygonStrokeColor={() => PALETTE.edge}
            htmlElementsData={cities}
            htmlLat={(d) => d.lat}
            htmlLng={(d) => d.lon}
            htmlAltitude={0.01}
            htmlElement={(d) =>
              buildPinElement(d, (id) => handlersRef.current.onPinClick(id))
            }
            htmlElementVisibilityModifier={(el, isVisible) => {
              el.style.opacity = isVisible ? "1" : "0";
              el.style.pointerEvents = isVisible ? "auto" : "none";
              el.tabIndex = isVisible ? 0 : -1;
              el.setAttribute("aria-hidden", isVisible ? "false" : "true");
            }}
            onGlobeReady={handleReady}
          />
        )}
      </div>

      <CityPopup city={activeCity} onClose={closePopup} />
    </>
  );
}
