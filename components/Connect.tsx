"use client";

import "@/styles/Connect.css";

interface ConnectProps {
  section: number;
}

function Connect({ section }: ConnectProps) {
  const interests = [
    "FULL STACK DEVELOPMENT",
    "BACKEND SYSTEMS",
    "MACHINE LEARNING",
    "PRODUCTIVITY SYSTEMS",
    "BOOKS",
    "GRAPHIC DESIGNING",
    "APP/WEB DEVELOPMENT ",
    "PLANTS",
  ];

  return (
    <section id="connect" className="connect-section">
      <div className="connect-container">
        <div className="connect-header">
          <span className="section-number">{String(section).padStart(2, "0")}/</span>
        </div>

        <div className="connect-content">
          <div className="connect-left">
            <h2 className="connect-title">
              LET&apos;S
              <br />
              CONNECT
            </h2>
          </div>

          <div className="connect-right">
            <h3 className="connect-prompt">WANT TO WORK TOGETHER?</h3>
            <p className="connect-intro">I&apos;M ALWAYS INTERESTED IN</p>
            <div className="interests-grid">
              {interests.map((interest, index) => (
                <div key={index} className="interest-tag">
                  {interest}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Connect;

