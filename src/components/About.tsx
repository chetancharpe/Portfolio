import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p
          className="para"
          style={{
            fontSize: "clamp(17px, 1.5vw, 24px)",
            lineHeight: 1.4,
            marginBottom: "1rem",
          }}
        >
          I&apos;m Chetan Charpe, an AI &amp; ML engineering student with a
          strong interest in building technology that solves real-world
          problems. I enjoy turning ideas into practical applications, exploring
          emerging technologies, and continuously pushing myself beyond what I
          already know.
        </p>
        <p
          className="para"
          style={{
            fontSize: "clamp(17px, 1.5vw, 24px)",
            lineHeight: 1.4,
            marginBottom: "1rem",
          }}
        >
          My journey involves working across AI/ML, full-stack development, and
          cybersecurity, with projects like CyberGuard and DRISHTI reflecting my
          approach to learning through building. Beyond academics, I actively
          participate in developer communities, technical challenges, and
          collaborative initiatives that help me grow as an engineer.
        </p>
        <p
          className="para"
          style={{
            fontSize: "clamp(17px, 1.5vw, 24px)",
            lineHeight: 1.4,
          }}
        >
          I believe meaningful progress comes from curiosity, consistency, and
          the willingness to build, experiment, and improve. I&apos;m always
          looking for opportunities to learn from others, contribute to
          impactful projects, and turn ambitious ideas into something real.
        </p>
      </div>
    </div>
  );
};

export default About;
