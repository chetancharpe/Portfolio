import { useState, useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward, MdArrowOutward } from "react-icons/md";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "CyberGuard",
    category: "AI Cybersecurity Assistant",
    tools: "Python, Flask, Scikit-learn, SQLite, OpenCV, VirusTotal & HIBP APIs",
    image: "/images/cyberguard.jpg",
    link: "https://ai-cyber-security-assistant-hyi7.onrender.com/",
  },
  {
    title: "DRISHTI",
    category: "Accessible Examination Platform for Visually Impaired",
    tools: "React, TypeScript, FastAPI, PostgreSQL, JWT, RBAC, Text-to-Speech",
    image: "/images/drishti.png",
    link: "https://github.com/chetancharpe",
  },
  {
    title: "Google Cloud & GfG",
    category: "6 Cloud Skill Badges & Campus Mantri",
    tools: "Cloud Computing, Gemini Enterprise, Generative AI, 100+ Contest Sign-ups",
    image: "/images/gcloud-gfg.png",
    link: "https://www.linkedin.com/in/chetan-charpe/",
  },
  {
    title: "Edunet AI & ML",
    category: "AI Internship & Data Science",
    tools: "Python, TensorFlow, Pandas, NumPy, Model Training & Data Preprocessing",
    image: "/images/edunet-ai.png",
    link: "https://github.com/chetancharpe",
  },
];

const Work = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pivotRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<HTMLDivElement>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const stateRef = useRef({
    scrollAngle: 0,
    manualAngle: 0,
    targetManualAngle: 0,
    currentTheta: 0,
    pointerX: 0,
    pointerY: 0,
    targetPointerX: 0,
    targetPointerY: 0,
    needleDeg: 0,
    activeIndex: 0,
    paused: false,
  });

  useEffect(() => {
    stateRef.current.paused = isPaused;
  }, [isPaused]);

  const rotateToIndex = useCallback((targetIdx: number) => {
    const count = projects.length;
    const step = (Math.PI * 2) / count;
    const desiredBase = -targetIdx * step;
    const s = stateRef.current;

    // Shortest angular path taking current scrollAngle into account
    const currentTotal = s.scrollAngle + s.targetManualAngle;
    const desiredTotal = desiredBase;
    let delta = (desiredTotal - currentTotal) % (Math.PI * 2);
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;

    s.targetManualAngle += delta;
    setCurrentIndex(targetIdx);
  }, []);

  const goToPrev = useCallback(() => {
    const nextIdx =
      stateRef.current.activeIndex === 0
        ? projects.length - 1
        : stateRef.current.activeIndex - 1;
    rotateToIndex(nextIdx);
  }, [rotateToIndex]);

  const goToNext = useCallback(() => {
    const nextIdx =
      stateRef.current.activeIndex === projects.length - 1
        ? 0
        : stateRef.current.activeIndex + 1;
    rotateToIndex(nextIdx);
  }, [rotateToIndex]);

  // GSAP ScrollTrigger roundup rotation synced with vertical scroll
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
      end: "bottom 25%",
      scrub: true,
      onUpdate: (self) => {
        // Revolve 270 degrees (through all 4 items) as user scrolls through My Work
        stateRef.current.scrollAngle = -self.progress * Math.PI * 1.5;
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  // 60fps orbital roundup loop around the central pointer pivot
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const s = stateRef.current;
      const stage = stageRef.current;

      // Smooth pointer tracking & manual angle easing
      s.pointerX += (s.targetPointerX - s.pointerX) * 0.08;
      s.pointerY += (s.targetPointerY - s.pointerY) * 0.08;
      s.manualAngle += (s.targetManualAngle - s.manualAngle) * 0.08;

      const pointerSteer = -s.pointerX * 0.45;
      const targetTheta = s.scrollAngle + s.manualAngle + pointerSteer;
      s.currentTheta += (targetTheta - s.currentTheta) * 0.1;

      const stageW = stage ? stage.clientWidth : 1000;
      const isMobile = stageW < 640;
      const isTablet = stageW < 1024;
      const radiusX = isMobile
        ? Math.min(125, stageW * 0.28)
        : isTablet
        ? Math.min(230, stageW * 0.3)
        : Math.min(340, stageW * 0.33);
      const radiusY = isMobile ? 70 : isTablet ? 92 : 120;

      // Move central pointer hub subtly toward cursor
      const hubX = s.pointerX * (isMobile ? 12 : 30);
      const hubY = s.pointerY * (isMobile ? 10 : 22);
      if (pivotRef.current) {
        pivotRef.current.style.transform = `translate3d(calc(-50% + ${hubX}px), calc(-50% + ${hubY}px), 0)`;
      }

      if (needleRef.current) {
        const angleRad = Math.atan2(s.pointerY, s.pointerX);
        const targetDeg =
          Math.abs(s.pointerX) + Math.abs(s.pointerY) > 0.05
            ? (angleRad * 180) / Math.PI + 90
            : (-s.currentTheta * 180) / Math.PI;
        s.needleDeg += (targetDeg - s.needleDeg) * 0.12;
        needleRef.current.style.transform = `rotate(${s.needleDeg}deg)`;
      }

      // Position each project element on the 3D ellipse around the pointer hub
      const count = projects.length;
      let bestIdx = 0;
      let bestDepth = -Infinity;

      for (let i = 0; i < count; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        const baseAngle = (i / count) * Math.PI * 2;
        const angle = baseAngle + s.currentTheta;
        const depth = Math.cos(angle); // +1 front, -1 back
        const x = Math.sin(angle) * radiusX + hubX * 0.35;
        const y = (1 - depth) * -radiusY * 0.52 + hubY * 0.25 + (isMobile ? 18 : 26);

        const norm = (depth + 1) * 0.5; // 0..1
        const scale = (isMobile ? 0.62 : 0.66) + norm * 0.38;
        const opacity = 0.42 + norm * 0.58;
        const zIndex = Math.round(norm * 20) + 2;
        const tiltY = -Math.sin(angle) * 16;

        card.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) perspective(1000px) rotateY(${tiltY}deg) scale(${scale})`;
        card.style.opacity = `${opacity}`;
        card.style.zIndex = `${zIndex}`;
        card.dataset.front = depth > 0.55 ? "true" : "false";

        if (depth > bestDepth) {
          bestDepth = depth;
          bestIdx = i;
        }
      }

      if (bestIdx !== s.activeIndex) {
        s.activeIndex = bestIdx;
        setCurrentIndex(bestIdx);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    stateRef.current.targetPointerX = Math.max(-1, Math.min(1, nx));
    stateRef.current.targetPointerY = Math.max(-1, Math.min(1, ny));
  };

  const handlePointerLeave = () => {
    stateRef.current.targetPointerX = 0;
    stateRef.current.targetPointerY = 0;
    setIsPaused(false);
  };

  const activeProject = projects[currentIndex] ?? projects[0];

  return (
    <div className="work-section" id="work" ref={sectionRef}>
      <div className="work-container section-container">
        <div className="work-header-row">
          <h2>
            My <span>Work</span>
          </h2>
          <p className="work-orbit-hint">
            Scroll or move pointer around the center hub to orbit projects
          </p>
        </div>

        {/* Roundup Orbital Stage */}
        <div
          className="work-orbit-stage"
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={handlePointerLeave}
        >
          {/* Decorative Orbital Rings */}
          <div className="work-orbit-ring work-orbit-ring-outer" aria-hidden="true" />
          <div className="work-orbit-ring work-orbit-ring-inner" aria-hidden="true" />

          {/* Central Pointer Hub */}
          <div className="work-pointer-hub" ref={pivotRef} aria-hidden="true">
            <div className="work-pointer-needle" ref={needleRef} />
            <div className="work-pointer-core">
              <span>0{currentIndex + 1}</span>
            </div>
          </div>

          {/* Orbiting Project Elements */}
          {projects.map((project, index) => {
            const isFront = index === currentIndex;
            return (
              <div
                key={project.title}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`work-orbit-card ${isFront ? "is-active" : ""}`}
                onClick={(e) => {
                  if (!isFront) {
                    e.preventDefault();
                    rotateToIndex(index);
                  } else if (!(e.target as HTMLElement).closest("a")) {
                    window.open(project.link, "_blank", "noopener,noreferrer");
                  }
                }}
              >
                <div className="work-orbit-card-head">
                  <span className="work-orbit-index">0{index + 1}</span>
                  <span className="work-orbit-title">{project.title}</span>
                </div>
                <div className="work-orbit-card-media">
                  <WorkImage
                    image={project.image}
                    alt={project.title}
                    link={isFront ? project.link : undefined}
                  />
                </div>
              </div>
            );
          })}

          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>
        </div>

        {/* Active Orbit Spotlight Details + Dot Controls */}
        <div className="work-spotlight-bar">
          <div className="work-spotlight-meta">
            <div className="carousel-number">
              <h3>0{currentIndex + 1}</h3>
            </div>
            <div className="carousel-details">
              <h4>{activeProject.title}</h4>
              <p className="carousel-category">{activeProject.category}</p>
              <div className="carousel-tools">
                <span className="tools-label">Tools &amp; Features</span>
                <p>{activeProject.tools}</p>
              </div>
            </div>
          </div>

          <div className="work-spotlight-actions">
            <a
              href={activeProject.link}
              target="_blank"
              rel="noreferrer"
              className="work-visit-pill"
              data-cursor="disable"
            >
              <span>Inspect Project</span>
              <MdArrowOutward />
            </a>

            <div className="carousel-dots">
              {projects.map((proj, index) => (
                <button
                  key={proj.title}
                  className={`carousel-dot ${
                    index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                  onClick={() => rotateToIndex(index)}
                  aria-label={`Orbit to ${proj.title}`}
                  data-cursor="disable"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
