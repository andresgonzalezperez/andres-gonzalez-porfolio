import CornerMenu from "../components/CornerMenu";

import cssLogo from "../assets/Logos_Stack_Tech/css-logo.svg";
import expressJSLogo from "../assets/Logos_Stack_Tech/expressJS-logo.svg";
import githubLogo from "../assets/Logos_Stack_Tech/github-logo.svg";
import gitLogo from "../assets/Logos_Stack_Tech/git-logo.svg";
import htmlLogo from "../assets/Logos_Stack_Tech/html5-logo.svg";
import jsLogo from "../assets/Logos_Stack_Tech/javascript-logo.svg";
import jwtLogo from "../assets/Logos_Stack_Tech/jwt-auth-logo.svg";
import mongoLogo from "../assets/Logos_Stack_Tech/mongodb-logo.svg";
import nodeLogo from "../assets/Logos_Stack_Tech/nodejs-logo.svg";
import reactLogo from "../assets/Logos_Stack_Tech/react-logo.svg";
import restApiLogo from "../assets/Logos_Stack_Tech/rest-api-logo.svg";

function Home() {
  return (
    <div className="home-fullscreen">

      {/* CORNER MENU */}
      <CornerMenu />

      {/* CENTER BLOCK */}
      <div className="intro-main">

        {/* TITLE */}
        <div className="intro-row">
          <div className="intro-title-block">
            <p className="intro-word">HELLO WORLD!</p>
          </div>

        </div>

        {/* TEXT BELOW */}
        <p className="intro-description">
          I'm <b>Andrés González</b>, Full Stack Web Developer, recently
          graduated from an intensive Bootcamp at Ironhack, where I developed
          full-cycle applications using the MERN stack. I combine this new
          technical expertise with my career in digital project coordination,
          bringing professional maturity and a problem-solving mindset to the
          tech industry.
        </p>

        {/* TECH STACK MINIMAL BELOW */}
        <div className="tech-minimal">
          <h2 className="tech-title">Technical Stack</h2>

          <div className="tech-stack-marquee">
            <div className="marquee-track">

              {/* First */}
              <div className="tech-item"><img src={reactLogo} /><span>React</span></div>
              <div className="tech-item"><img src={jsLogo} /><span>JavaScript</span></div>
              <div className="tech-item"><img src={nodeLogo} /><span>Node.js</span></div>
              <div className="tech-item"><img src={expressJSLogo} /><span>Express.js</span></div>
              <div className="tech-item"><img src={mongoLogo} /><span>MongoDB</span></div>
              <div className="tech-item"><img src={restApiLogo} /><span>REST API</span></div>
              <div className="tech-item"><img src={jwtLogo} /><span>JWT Auth</span></div>
              <div className="tech-item"><img src={gitLogo} /><span>Git</span></div>
              <div className="tech-item"><img src={githubLogo} /><span>GitHub</span></div>
              <div className="tech-item"><img src={htmlLogo} /><span>HTML5</span></div>
              <div className="tech-item"><img src={cssLogo} /><span>CSS3</span></div>

              {/* Second */}
              <div className="tech-item"><img src={reactLogo} /><span>React</span></div>
              <div className="tech-item"><img src={jsLogo} /><span>JavaScript</span></div>
              <div className="tech-item"><img src={nodeLogo} /><span>Node.js</span></div>
              <div className="tech-item"><img src={expressJSLogo} /><span>Express.js</span></div>
              <div className="tech-item"><img src={mongoLogo} /><span>MongoDB</span></div>
              <div className="tech-item"><img src={restApiLogo} /><span>REST API</span></div>
              <div className="tech-item"><img src={jwtLogo} /><span>JWT Auth</span></div>
              <div className="tech-item"><img src={gitLogo} /><span>Git</span></div>
              <div className="tech-item"><img src={githubLogo} /><span>GitHub</span></div>
              <div className="tech-item"><img src={htmlLogo} /><span>HTML5</span></div>
              <div className="tech-item"><img src={cssLogo} /><span>CSS3</span></div>

              {/* Third */}
              <div className="tech-item"><img src={reactLogo} /><span>React</span></div>
              <div className="tech-item"><img src={jsLogo} /><span>JavaScript</span></div>
              <div className="tech-item"><img src={nodeLogo} /><span>Node.js</span></div>
              <div className="tech-item"><img src={expressJSLogo} /><span>Express.js</span></div>
              <div className="tech-item"><img src={mongoLogo} /><span>MongoDB</span></div>
              <div className="tech-item"><img src={restApiLogo} /><span>REST API</span></div>
              <div className="tech-item"><img src={jwtLogo} /><span>JWT Auth</span></div>
              <div className="tech-item"><img src={gitLogo} /><span>Git</span></div>
              <div className="tech-item"><img src={githubLogo} /><span>GitHub</span></div>
              <div className="tech-item"><img src={htmlLogo} /><span>HTML5</span></div>
              <div className="tech-item"><img src={cssLogo} /><span>CSS3</span></div>

            </div>
          </div>
          {/* STATIC GRID FOR PHONE & TABLET */}
<div className="tech-stack">
  <div className="tech-row">
    <div className="tech-item"><img src={reactLogo} /><span>React</span></div>
    <div className="tech-item"><img src={jsLogo} /><span>JavaScript</span></div>
    <div className="tech-item"><img src={nodeLogo} /><span>Node.js</span></div>
    <div className="tech-item"><img src={expressJSLogo} /><span>Express.js</span></div>
    <div className="tech-item"><img src={mongoLogo} /><span>MongoDB</span></div>
  </div>

  <div className="tech-row">
    <div className="tech-item"><img src={restApiLogo} /><span>REST API</span></div>
    <div className="tech-item"><img src={jwtLogo} /><span>JWT Auth</span></div>
    <div className="tech-item"><img src={gitLogo} /><span>Git</span></div>
    <div className="tech-item"><img src={githubLogo} /><span>GitHub</span></div>
    <div className="tech-item"><img src={htmlLogo} /><span>HTML5</span></div>
    <div className="tech-item"><img src={cssLogo} /><span>CSS3</span></div>
  </div>
</div>

        </div>

      </div>

    </div>
  );
}

export default Home;
