import linkedinLogo from "../assets/logos_contact/linkedin-logo.svg";
import githubLogo from "../assets/Logos_Stack_Tech/github-logo.svg";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-icons">
        <a 
          href="https://www.linkedin.com/in/andres-fullstackdeveloper/" 
          target="_blank" 
          rel="noreferrer"
        >
          <img src={linkedinLogo} alt="LinkedIn" />
        </a>

        <a 
          href="https://github.com/andresgonzalezperez?tab=repositories" 
          target="_blank" 
          rel="noreferrer"
        >
          <img src={githubLogo} alt="GitHub" />
        </a>
      </div>

      <p className="footer-text">
        © Andrés González – Full Stack Web Developer
      </p>

    </footer>
  )
}

export default Footer
