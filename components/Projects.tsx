"use client";

import "@/styles/Projects.css";

interface ProjectsProps {
  section: number;
}

function Projects({ section }: ProjectsProps) {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="projects-header">
          <span className="section-number">{String(section).padStart(2, "0")}/</span>
          <span className="section-label">PROJECTS</span>
        </div>

        <div className="projects-content">
          <div className="project-item">
            <div className="project-title-container">
              <h2 className="project-title underline">
                PORTFO
                <br />
                LIO
              </h2>
            </div>
            <div className="project-info">
              <p className="project-description">
                THIS IS MY PERSONAL WEBSITE WHICH CONTAINS A PORTFOLIO, RESUME, AND A BIT ABOUT ME. I BUILT IT WITH MANY FRESH{" "}
                <a href="https://react.dev/" className="project-link" target="_blank" rel="noopener noreferrer">
                  REACT & NEXT.JS
                </a>{" "}
                FEATURES SUCH AS CUSTOM{" "}
                <strong>HOOKS</strong> AND{" "}
                <strong>TAILWINDCSS</strong> FOR STYLING.
              </p>
              <div className="project-buttons">
                <a
                  href="https://www.sreesriya.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-button"
                >
                  LIVE DEMO
                </a>
                <a
                  href="https://github.com/Sriyadesaraju/Portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-button"
                >
                  GITHUB
                </a>
              </div>
            </div>
          </div>
          <div className="project-item">
            <div className="project-title-container">
              <h2 className="project-title underline">
                SLEEP
                <br />
                APP
              </h2>
            </div>

            <div className="project-info">
              <p className="project-description">
                BUILT A PYTHON + FASTAPI BACKEND TO PREDICT SLEEP QUALITY FROM APPLE HEALTH–STYLE SLEEP DATA USING A RANDOM FOREST REGRESSION MODEL (R² = 0.88). USED SUPABASE (POSTGRESQL) TO STORE USER SLEEP RECORDS AND PREDICTION RESULTS FOR FUTURE ANALYSIS AND TRACKING. DESIGNED THE SYSTEM WITH A FULL-STACK IOS APP IN MIND, WITH PLANNED INTEGRATION OF SWIFT AND APPLE HEALTHKIT FOR REAL
                USER DATA.
              </p>
              <div className="project-buttons">
                <a
                  href="https://www.sreesriya.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-button"
                >
                  LIVE DEMO
                </a>
                <a
                  href="https://github.com/Sriyadesaraju/Sleep-App"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-button"
                >
                  GITHUB
                </a>
              </div>
            </div>
          </div>

          <div className="project-item">
            <div className="project-title-container">
              <h2 className="project-title underline">
                POMODO
                <br />
                RO APP
              </h2>
            </div>
            <div className="project-info">
              <p className="project-description">
                BUILT A CROSS-PLATFORM DESKTOP POMODORO TIMER USING REACT, TYPESCRIPT, AND ELECTRON TO HELP USERS MANAGE FOCUSED WORK AND BREAK SESSIONS, IMPLEMENTING CORE TIMER FUNCTIONALITY WITH REACT HOOKS <strong>(USESTATE, USEEFFECT)</strong> INCLUDING COUNTDOWN LOGIC, PLAY/PAUSE, AND WORK–BREAK MODE SWITCHING, AND DESIGNING A SIMPLE AND ENGAGING UI WITH DYNAMIC VISUALS, ANIMATIONS, AND SOUND ALERTS TO PROVIDE CLEAR FEEDBACK DURING DIFFERENT TIMER STATES.
              </p>
              <div className="project-buttons">
                <a
                  href="https://www.sreesriya.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-button"
                >
                  LIVE DEMO
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-button"
                >
                  GITHUB
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;

