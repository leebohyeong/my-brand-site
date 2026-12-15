import React from "react";
import { useTranslation } from "react-i18next";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";
import "./Projects.css";
const projectImage = [
  { img: "/images/project-1.jpg" },
  { img: "/images/news-1.png" },
];

const Projects = () => {
  const { t } = useTranslation();
  const projects = t("projects.items", { returnObjects: true });
  return (
    <section className="section gray projects" id="projects">
      <div className="inner">
        <SectionTitle
          eyebrow="PROJECTS"
          title={t("projects.title")}
          linkText={t("projects.link")}
          linkClass="sm"
        />
        {projects.map((item, index) => (
          <div key={index} className={index % 2 === 1 ? "row reverse" : "row"}>
            <div className="photo">
              <img src={projectImage[index].img} alt="" />
              <div className="photo-text">
                <p>
                  {item.name} <small>{item.meta}</small>
                </p>
              </div>
            </div>
            <div className="desc">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <Button>{t("projects.button")}</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
