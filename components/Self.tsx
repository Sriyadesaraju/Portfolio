"use client";

import "@/styles/Self.css";

interface SelfProps {
  section: number;
}

function Self({ section }: SelfProps) {
  return (
    <section id="self" className="self-section">
      <div className="self-container">
        <div className="self-header">
          <span className="section-number">{String(section).padStart(2, "0")}/</span>
          <span className="section-label">SELF</span>
        </div>

        <div className="self-content">
          <div className="self-intro">
            <p className="intro-line-1">
              LET&apos;S KEEP IT SHORT AND SWEET. I ENJOY CREATING THINGS.
            </p>
            <p className="intro-line-2">
              WHEN I&apos;M NOT CREATING. I AM PRODUCING, VISITING THE BEACH, OR HAVING A FUN NIGHT OUT WITH FRIENDS.
            </p>
          </div>

          <div className="why-me-section">
            <div className="why-me-left">
              <h2 className="why-me-title">
                SO WHY
                <br />
                ME?
              </h2>
            </div>
            <div className="why-me-right">
              <p className="why-me-text">
                With a strong background in UX design, I bring a unique perspective to frontend development. My understanding of user behavior, empathy-driven approach, and focus on creating intuitive designs allows me to craft experiences that are not only functional but also delight and engage users.
              </p>
              <p className="why-me-text">
                I excel in collaborating seamlessly with all other development teams, fostering a harmonious environment and ensuring a smooth integration of frontend elements with back-end systems and functionalities.
              </p>
              <a href="#about" className="more-about-link">
                More about me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Self;

