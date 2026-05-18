import { useParams } from "react-router-dom";
import projects from "../data/projects";
import CornerMenu from "./CornerMenu";

// Stack Logos
import reactLogo from "../assets/Logos_Stack_Tech/react-logo.svg";
import jsLogo from "../assets/Logos_Stack_Tech/javascript-logo.svg";
import nodeLogo from "../assets/Logos_Stack_Tech/nodejs-logo.svg";
import expressLogo from "../assets/Logos_Stack_Tech/expressJS-logo.svg";
import mongoLogo from "../assets/Logos_Stack_Tech/mongodb-logo.svg";
import restApiLogo from "../assets/Logos_Stack_Tech/rest-api-logo.svg";
import jwtLogo from "../assets/Logos_Stack_Tech/jwt-auth-logo.svg";
import gitLogo from "../assets/Logos_Stack_Tech/git-logo.svg";
import githubLogo from "../assets/Logos_Stack_Tech/github-logo.svg";
import htmlLogo from "../assets/Logos_Stack_Tech/html5-logo.svg";
import cssLogo from "../assets/Logos_Stack_Tech/css-logo.svg";

const techLogos = {
  react: reactLogo,
  javascript: jsLogo,
  node: nodeLogo,
  express: expressLogo,
  mongodb: mongoLogo,
  restapi: restApiLogo,
  jwt: jwtLogo,
  git: gitLogo,
  github: githubLogo,
  html: htmlLogo,
  css: cssLogo,
};

function ProjectDetail() {
  const { projectId } = useParams();

  const project = projects.find((p) => p.id === projectId);

  if (!project) return <h2>Project not found</h2>;

  return (
    <>
      {/* CORNER MENU */}
      <CornerMenu />
      <div className="project-detail">
        <h1>{project.title}</h1>
        <p>{project.description}</p>

        <h2>Tech Stack</h2>
        <div className="tech-row">
          {project.techStack.map((tech, index) => (
            <div className="tech-item" key={index}>
              <img src={techLogos[tech]} alt={tech} />
              <span>{tech}</span>
            </div>
          ))}
        </div>

        <div className="project-links">
          <a href={project.website} target="_blank">
            Visit Website
          </a>
          <a href={project.repo} target="_blank">
            View Repository
          </a>
        </div>
        <a href="/projects" className="back-btn">
          ← Back to Projects
        </a>
      </div>
    </>
  );
}

export default ProjectDetail;
