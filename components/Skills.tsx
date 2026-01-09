"use client";

import "@/styles/Skills.css";

interface SkillsProps {
  section: number;
}

function Skills({ section }: SkillsProps) {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <div className="skills-header">
          <span className="section-number">{String(section).padStart(2, "0")}/</span>
          <span className="section-label">SKILLS</span>
        </div>

        <div className="skills-content">
          <div className="skills-left">
            <h2 className="skills-title">
              WHAT I
              <br />
              BRING TO
              <br />
              THE TABLE
            </h2>
          </div>

          <div className="skills-right">
            <div className="skills-category">
              <h3 className="category-title">PROGRAMMING:</h3>
              <p className="category-list">
                DSA, PYTHON, JAVA, SQL, TYPESCRIPT, JAVASCRIPT, HTML, CSS, TAILWIND.
              </p>
            </div>

            <div className="skills-category">
              <h3 className="category-title">FRAMEWORKS/TOOLS:</h3>
              <p className="category-list">
                REACTJS, NEXT.JS, RESTAPI, SPRING BOOT, GIT, GITHUB, MICROSOFT AZURE.
              </p>
            </div>

            <div className="skills-category">
              <h3 className="category-title">SOFT SKILLS:</h3>
              <p className="category-list">
                COMMUNICATION, PROBLEM SOLVING, CREATIVITY AND DESIGN SENSIBILITY, AGILE TIME MANAGEMENT, ADAPTABILITY AND CONTINUOUS LEARNING
              </p>
            </div>

            <button className="contact-button">
              CONTACT ME
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;

