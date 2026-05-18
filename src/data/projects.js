import linerNotePhoto from "../assets/projects_photos/liner-notes-photo.png"
import whackTheVillainPhoto from "../assets/projects_photos/whack-the-villain-photo.png"
import harryPotterAppPhoto from "../assets/projects_photos/harry-potter-app-photo.png"

const projects = [
  {
    id: "liner-notes",
    title: "Liner Notes",
    description: "Liner Notes is a full‑stack music discovery platform where users can explore artists and albums, write reviews, save favorites, and manage their personal music profile. Admins can manage the entire catalog through a dedicated panel.Try the admin experience login with these keys:\n\nUser: admin@example.com\nPassword: Admin1234",
    techStack: ["react", "javascript", "node", "express", "mongodb", "restapi"],
    website: "https://liner-notes-app.netlify.app/",
    repo: "https://github.com/andresgonzalezperez/liner-notes-app-backend"
  },
  {
    id: "whack-the-villain",
    title: "Whack the Villain",
    description: "Whack the Villain is a Spider-Man themed game where players must hit villains as they appear from random holes. The objective is to score as many points as possible by clicking on villains. However, if the player accidentally hits Aunt May, the game ends immediately. The final score is calculated based on the number of villains successfully hit before the game over.",
    image: whackTheVillainPhoto,
    techStack: ["javascript", "html", "css"],
    website: "https://andresgonzalezperez.github.io/whack-the-villain/",
    repo: "https://github.com/andresgonzalezperez/whack-the-villain"
  },
    {
    id: "harry-potter-app",
    title: "Harry Potter App",
    description: "A React application that allows users to explore, create, edit, and manage Hogwarts students, featuring house filters, a favorites system, and themed pages inspired by the Wizarding World. This is an academic project developed for learning and practice purposes.",
    image: harryPotterAppPhoto,
    techStack: ["react", "javascript", "node", "express"],
    website: "https://harry-potter-react-app.netlify.app/",
    repo: "https://github.com/andresgonzalezperez/harry-potter-react-app"
  }
]

export default projects
