import { useEffect, useRef, useState } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const whatIDoItems = [
  {
    number: "01.",
    title: "AI & Machine Learning",
    description:
      "Building intelligent applications using machine learning, data-driven approaches, and AI-powered solutions that address real-world challenges.",
    skills: ["Python", "Scikit-learn", "NLP", "OpenCV"],
  },
  {
    number: "02.",
    title: "Full-Stack Development",
    description:
      "Developing responsive, scalable web applications with clean interfaces, reliable backends, and practical functionality.",
    skills: ["React", "TypeScript", "Python", "Flask", "FastAPI"],
  },
  {
    number: "03.",
    title: "Cybersecurity & AI",
    description:
      "Exploring intelligent security solutions, threat detection, phishing identification, and building applications that make digital environments safer.",
    skills: ["Cybersecurity", "Threat Detection", "ML"],
  },
  {
    number: "04.",
    title: "Research & Problem Solving",
    description:
      "Exploring new technologies, experimenting with ideas, participating in hackathons, and transforming complex problems into practical solutions.",
    skills: ["Innovation", "Research", "DSA", "Collaboration"],
  },
];

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    const cleanups: (() => void)[] = [];
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (!container) return;
        container.classList.remove("what-noTouch");
        const onClick = () => handleClick(container);
        container.addEventListener("click", onClick);
        cleanups.push(() => container.removeEventListener("click", onClick));
      });
    }
    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="whatIDO" style={{ height: "auto", minHeight: "100vh", padding: "60px 0" }}>
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box" style={{ height: "auto" }}>
        <div
          className="what-box-in"
          style={{
            height: "auto",
            width: "min(540px, 100%)",
            marginLeft: "0",
          }}
        >
          <div className="what-border2" style={{ height: "100%" }}>
            <svg width="100%" height="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>

          {whatIDoItems.map((item, idx) => {
            const isHighlighted = activeIdx === idx;
            return (
              <div
                key={item.number}
                className="what-content what-noTouch"
                ref={(el) => setRef(el, idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
                style={{
                  width: "100%",
                  height: "auto",
                  minHeight: "auto",
                  padding: "18px 26px",
                  transition: "background-color 0.3s ease, padding 0.3s ease",
                  backgroundColor: isHighlighted
                    ? "rgba(94, 234, 212, 0.06)"
                    : "transparent",
                }}
              >
                <div className="what-border1">
                  <svg height="100%" width="100%" style={{ width: "100%" }}>
                    {idx === 0 && (
                      <line
                        x1="0"
                        y1="0"
                        x2="100%"
                        y2="0"
                        stroke="white"
                        strokeWidth="2"
                        strokeDasharray="6,6"
                      />
                    )}
                    <line
                      x1="0"
                      y1="100%"
                      x2="100%"
                      y2="100%"
                      stroke="white"
                      strokeWidth="2"
                      strokeDasharray="6,6"
                    />
                  </svg>
                </div>
                <div className="what-corner"></div>

                <div className="what-content-in" style={{ height: "auto" }}>
                  <h3 style={{ fontSize: "clamp(19px, 1.55vw, 24px)", lineHeight: 1.2 }}>
                    <span style={{ color: "var(--accentColor)", marginRight: "8px" }}>
                      {item.number}
                    </span>
                    {item.title}
                  </h3>
                  <p style={{ margin: "8px 0 10px", fontSize: "13.5px", lineHeight: 1.45 }}>
                    {item.description}
                  </p>
                  <div
                    className="what-content-flex"
                    style={{
                      opacity: 1,
                      alignItems: "center",
                      gap: "6px",
                      color: "var(--accentColor)",
                      fontSize: "12.5px",
                      fontWeight: 500,
                    }}
                  >
                    <span>{item.skills.join(" · ")}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
