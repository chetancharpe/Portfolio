import "./styles/Career.css";

const careerEntries = [
  {
    title: "01. Campus Mantri",
    organization: "GeeksforGeeks (GFG)",
    year: "2026",
    description:
      "Representing GeeksforGeeks on campus by promoting coding culture, encouraging peer learning, and connecting students with technical resources and developer opportunities.",
    skills: "Community Building · Leadership · Technical Outreach",
  },
  {
    title: "02. AI/ML Intern",
    organization: "Edunet Foundation",
    year: "2026",
    description:
      "Exploring practical applications of Artificial Intelligence and Machine Learning through structured learning and hands-on technical activities while strengthening technical and analytical skills.",
    skills: "Artificial Intelligence · Machine Learning · Python · Problem Solving",
  },
  {
    title: "03. ML Intern",
    organization: "BharatCares",
    year: "2026",
    description:
      "Working on machine learning concepts and their practical applications, gaining hands-on exposure to data-driven problem-solving and strengthening skills in developing intelligent solutions.",
    skills: "Machine Learning · Python · Data Analysis · Model Development",
  },
  {
    title: "04. Campus Ambassador",
    organization: "MyGov India",
    year: "2026",
    description:
      "Representing MyGov initiatives among the student community, creating awareness about government-led campaigns, and encouraging youth participation in digital engagement and public initiatives.",
    skills: "Communication · Youth Engagement · Public Outreach",
  },
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&amp;</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {careerEntries.map((entry) => (
            <div className="career-info-box" key={entry.title}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{entry.title}</h4>
                  <h5>{entry.organization}</h5>
                </div>
                <h3>{entry.year}</h3>
              </div>
              <p>
                {entry.description}
                <span
                  style={{
                    display: "block",
                    marginTop: "10px",
                    color: "var(--accentColor)",
                    fontSize: "0.9em",
                    fontWeight: 500,
                  }}
                >
                  <strong>Skills:</strong> {entry.skills}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
