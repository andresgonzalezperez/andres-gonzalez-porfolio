import ProjectCard from "./ProjectCard"
import linerNotesPhoto from "../assets/projects_photos/liner-notes-photo.png"
import whackTheVillainPhoto from "../assets/projects_photos/whack-the-villain-photo.png"
import harryPotterAppPhoto from "../assets/projects_photos/harry-potter-app-photo.png"

const projects = [
  {
    title: "Liner Notes",
    description: "Social network for music discussion and discovery.",
    image: linerNotesPhoto,
    url: "https://liner-notes-app.netlify.app/"
  },
  {
    title: "Whack the Villain",
    description: "Arcade game where players must hit villains as they appear from random holes.",
    image: whackTheVillainPhoto,
    url: "https://andresgonzalezperez.github.io/whack-the-villain/"
  },
  {
    title: "Harry Potter App",
    description: "Students organisation app inspired by the Wizarding World.",
    image: harryPotterAppPhoto,
    url: "https://harry-potter-react-app.netlify.app/"
  },
]

function ProjectsGrid({ limit }) {
  const visibleProjects = limit ? projects.slice(0, limit) : projects
  return (
    <div className="projects-grid">
      {visibleProjects.map((project, index) => (
        <ProjectCard key={index} {...project} />
      ))}
    </div>
  )
}

export default ProjectsGrid

