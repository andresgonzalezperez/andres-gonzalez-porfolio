import ProjectsGrid from "../components/ProjectsGrid";
import CornerMenu from "../components/CornerMenu";

function Projects() {
  return (
    <>
      {/* CORNER MENU */}
      <CornerMenu />
      <section>
        {/* Intro section */}
        <div className="projects-section">
          <h1>My Projects</h1>
          <p>
            Here you can find out about some of the projects I have worked on as a web developer.
          </p>
        </div>
        <ProjectsGrid />
      </section>
    </>
  );
}

export default Projects;
