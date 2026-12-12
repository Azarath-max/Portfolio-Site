import { useRef } from "react";
import { skillGroups, learningSkills } from "../data/portfolioData.js";
import usePointerGlow from "../hooks/usePointerGlow.js";
import "./Skills.css";

export default function Skills() {
  const gridRef = useRef(null);
  usePointerGlow(gridRef, ".skills-card", "skills");

  return (
    <section id="skills" className="section reveal">
      <div className="container-wide">
        <h1 className="section-heading">Skills</h1>

        <div className="skills-grid" ref={gridRef}>
          {skillGroups.map((group, index) => (
            <div
              className="skills-card glow-card stagger-item"
              style={{ "--i": index }}
              key={group.category}
            >
              <h3 className="skills-category">{group.category}</h3>
              <div className="skills-tags">
                {group.skills.map((skill) => (
                  <span className="skills-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {learningSkills?.length > 0 && (
          <div className="skills-learning">
            <h3 className="skills-category">Currently learning</h3>
            <div className="skills-tags">
              {learningSkills.map((skill) => (
                <span className="skills-tag skills-tag--learning" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
