// src/Pages/Homepage.jsx
import React, { useEffect } from "react";

export default function Homepage() {
  // disable tilt on mobile - remove event listeners if touch device
  useEffect(() => {
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch) return; // skip tilt/interactive effects on mobile
  }, []);

  return (
    <>
      {/* HERO */}
      <section id="hero">
        <div className="container hero-container">
          <div className="hero-text">
            <h1>Ashutosh Kumar</h1>
            <h2>Frontend Developer</h2>
            <p>React Enthusiast | UI Designer</p>
            <a href="#projects" className="hero-btn">
              View My Work
            </a>
          </div>

          <div className="hero-image">
            {/* Replace path with your actual image, put file in public/images/your-image.png */}
            <img src="https://www.pngall.com/wp-content/uploads/8/Man-PNG-Free-Download.png" alt="Ashutosh" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-5">
        <div className="container text-center">
          <h2 className="section-title">About Me</h2>
          <p className="lead about-lead">
            I’m a passionate frontend developer skilled in building clean and
            responsive web applications using HTML, CSS, JavaScript, and React.
            I love learning new technologies and solving design-to-code
            challenges.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-5 bg-light">
  <div className="container">
    <h2 className="section-title text-center mb-5">Skills</h2>

    <div className="skills-wrapper">
      <div className="skill-box">
        <i className="fab fa-html5"></i>
        <h6>HTML5</h6>
      </div>

      <div className="skill-box">
        <i className="fab fa-css3-alt"></i>
        <h6>CSS3</h6>
      </div>

      <div className="skill-box">
        <i className="fab fa-js"></i>
        <h6>JavaScript</h6>
      </div>

      <div className="skill-box">
        <i className="fab fa-react"></i>
        <h6>React</h6>
      </div>
    </div>
  </div>
</section>

      {/* PROJECTS */}
      <section id="projects" className="py-5">
        <div className="container">
          <h2 className="section-title text-center mb-4">Projects</h2>

          <div className="row row-cols-1 row-cols-md-3 g-4">
            <div className="col">
              <div className="card h-100 shadow-sm project-card">
                <img
                  src="AC img.png"
                  className="card-img-top"
                  alt="Portfolio Website"
                />
                <div className="card-body">
                  <h5 className="card-title">Educational Website</h5>
                  <p className="card-text">
                    Built using HTML, CSS, and Bootstrap to create a responsive and modern educational platform.
                  </p>
                  <a href="https://ak-khcykctom-ashutosh-kumars-projects-1d222840.vercel.app/" className="btn btn-primary btn-sm">
                    Live Demo
                  </a>
                  <a href="https://github.com/ashutoshk2005/Ak" className="btn btn-outline-primary btn-sm ms-2">
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            <div className="col">
  <div className="card h-100 shadow-sm project-card">
    <img src="Ecom img.png" className="card-img-top" alt="E-Commerce Platform" />
    <div className="card-body">
      <h5 className="card-title">E-Commerce Platform</h5>
      <p className="card-text">
        An online shopping website with product catalog, cart, and dynamic UI.
      </p>

      {/* LIVE DEMO BUTTON */}
      <a
        href="https://ecommerce-project-bixfun1dg-ashutosh-kumars-projects-1d222840.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary btn-sm"
      >
        Live Demo
      </a>

      {/* GITHUB BUTTON */}
      <a
        href="https://github.com/ashutoshk2005/ecommerce-project"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline-primary btn-sm ms-2"
      >
        GitHub
      </a>
    </div>
  </div>
</div>


            <div className="col">
  <div className="card h-100 shadow-sm project-card">
    <img src="Local News img.png" className="card-img-top" alt="Local News" />
    <div className="card-body">
      <h5 className="card-title">News Web Apllication</h5>
      <p className="card-text">
         i build this using API that's why you may not appear cuz of API .
      </p>

      {/* LIVE DEMO BUTTON */}
      <a
        href="https://news-app-rouge-seven.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary btn-sm"
      >
        Live Demo
      </a>

      {/* GITHUB BUTTON */}
      <a
        href="https://github.com/ashutoshk2005/News-APP"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline-primary btn-sm ms-2"
      >
        GitHub
      </a>
    
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONNECT / CONTACT */}
      <section id="contact" className="text-center py-5 bg-light">
        <div className="container">
          <h2 className="section-title mb-3">Connect with Me</h2>
          <div className="d-flex justify-content-center gap-4 social-icons">
            <a
              href="https://www.linkedin.com/in/ashutosh-kumar-80b40a2b6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-linkedin fa-2x"></i>
            </a>
            <a
              href="https://github.com/ashutoshk2005"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-github fa-2x"></i>
            </a>
            <a
              href="https://www.instagram.com/ashu_kr11/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram fa-2x"></i>
            </a>
            <a href="mailto:ashutoshkumar67046@gmail.com">
              <i className="far fa-envelope fa-2x"></i>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
