import CornerMenu from "../components/CornerMenu";

import mailLogo from "../assets/logos_contact/mail-logo.svg";
import linkedinLogo from "../assets/logos_contact/linkedin-logo.svg";
import githubLogo from "../assets/Logos_Stack_Tech/github-logo.svg";

function Contact() {
  return (
    <div className="contact-fullscreen">

      {/* CORNER MENU */}
      <CornerMenu />

      {/* CENTER CONTENT */}
      <div className="contact-main">


        {/* TITLE) */}
        <div className="contact-row">
          <h1 className="contact-big-title">LET'S TALK!</h1>


        </div>

{/* CONTACT LIST */}
<ul className="contact-list contact-centered">

  {/* EMAIL */}
  <li>
    <a href="mailto:andresmgp97@gmail.com">andresmgp97@gmail.com</a>
  </li>

  {/* SOCIAL ICONS ROW */}
  <li className="contact-social-row">
    <a
      href="https://www.linkedin.com/in/andres-fullstackdeveloper/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img src={linkedinLogo} alt="LinkedIn" className="contact-social-icon" />
    </a>

            <a
      href="mailto:andresmgp97@gmail.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img src={mailLogo} alt="Email" className="contact-social-icon" />
    </a>

    <a
      href="https://github.com/andresgonzalezperez?tab=repositories"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img src={githubLogo} alt="GitHub" className="contact-social-icon" />
    </a>

  </li>

</ul>


      </div>

    </div>
  );
}

export default Contact;
