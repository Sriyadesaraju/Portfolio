"use client";

import "@/styles/About.css";

interface AboutProps {
  section: number;
}

function About({ section }: AboutProps) {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-header">
          <span className="section-number">{String(section).padStart(2, "0")}/</span>
          <span className="section-label">ABOUT</span>
        </div>

        <div className="about-content">
          <div className="about-left">
            <div className="illustration-container">
              <img
                className="person-illustration"
                src="../docs/girl.png"
                alt="Illustration of a person"
              />
            </div>
          </div>

          <div className="about-right">
            <h1 className="about-greeting">Hey!</h1>


            <div className="about-sections">
              <h2 className="about-section-title">I'm Sreesriya Desaraju.</h2>

              <h3 className="about-section-subtitle">A CREATIVE</h3>
              <h3 className="about-section-subtitle">FULL STACK ENGINEER</h3>
            </div>

            <p className="about-text">
              I&apos;m a final-year Computer Science student specializing in AI & Machine Learning, focused on developing products that are both technically sound and intuitive to use. I enjoy solving complex problems through code and turning ideas into reliable, scalable systems. To me, the best digital products are effortless — created when strong engineering foundations meet clear creative intent.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

