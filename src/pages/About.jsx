import CornerMenu from "../components/CornerMenu";

function About() {
  return (
    <>
      {/* CORNER MENU */}
      <CornerMenu />

      <section>

        {/* ROW 1: ABOUT ME + WHAT I'M LOOKING FOR */}
        <div className="about-top-grid">

          {/* About Me */}
          <div className="general-section">
            <h1>About Me</h1>
            <p>
              Full Stack Web Developer, recently graduated from an intensive Bootcamp at Ironhack, 
              where I developed full-cycle applications using the MERN stack. I combine this new technical expertise with my career in digital project coordination, 
              bringing professional maturity and a problem-solving mindset to the tech industry.
            </p>
          </div>

          {/* What I'm Looking For */}
          <div className="general-section">
            <h2>What I'm Looking For</h2>
            <p>
              A Junior Full Stack Developer role within a product-driven team. 
              Interested in startups or growing companies building real products where ownership, clean code, and quality matter. 
              Looking to contribute to real-world systems while continuing to grow in a collaborative environment.
            </p>
          </div>

        </div>

        {/* ROW 2: PROFESSIONAL EXPERIENCE (full width) */}
        <div className="general-section">
          <h2>Professional Experience</h2>
          <ul>
            <li>
              <b>DIGITAL CONSULTANT</b><br />
              <b>Freelance | Sep 2024 – Now (Barcelona)</b><br />
              Digital Consultant who has worked with various agencies, brands and local businesses 
              to develop digital strategies for social media and other digital platforms. This has enabled 
              me to be involved in all sorts of projects, gaining experience and becoming more independent in my work.
            </li>

            <li>
              <b>DIGITAL STRATEGY COORDINATOR</b><br />
              <b>IDEATIK | Jul 2023 – Sep 2024 (Barcelona)</b><br />
              I was the coordinator of digital actions developed for different clients of the agency. 
              Development and management of websites, social networks, CRM and other digital platforms and applications.
            </li>

            <li>
              <b>DIGITAL STRATEGY COORDINATOR</b><br />
              <b>Delegación de Canarias en Madrid | Sep 2021 – Jun 2023 (Madrid)</b><br />
              I collaborated in the development of the space’s cultural area coordinating different digital platforms 
              (web, CRM and online communication channels).
            </li>

            <li>
              <b>DIGITAL MANAGER</b><br />
              <b>Real Madrid Campus Experience | 2021 edition (Tenerife)</b><br />
              Football campus in which I coordinated different aspects of the event’s digital communication.
            </li>
          </ul>
        </div>

        {/* ROW 3: EDUCATION + LANGUAGES */}
        <div className="about-bottom-grid">

          {/* Education */}
          <div className="general-section">
            <h2>Education</h2>
            <ul>
              <li>
                <b>Ironhack</b> | <b>2026</b><br />
                Intensive web development bootcamp
              </li>

              <li>
                <b>Tokio School</b> | <b>2024</b><br />
                Python coding course with Specialization in AI
              </li>

              <li>
                <b>Harvard Manage Mentor</b> | <b>2021</b><br />
                Strategy, planning and execution course<br />
                Strategic Thinking course<br />
                Customer Focus course
              </li>

              <li>
                <b>ESDEN Business School</b> | <b>2020 - 2021</b><br />
                Master in Digital Communication
              </li>
            </ul>
          </div>

          {/* Languages */}
          <div className="general-section">
            <h2>Languages</h2>
            <ul>
              <li><b>Spanish:</b> Native</li>
              <li><b>English:</b> Fluent</li>
              <li><b>Italian:</b> Beginner</li>
            </ul>
          </div>

        </div>

      </section>
    </>
  );
}

export default About;


