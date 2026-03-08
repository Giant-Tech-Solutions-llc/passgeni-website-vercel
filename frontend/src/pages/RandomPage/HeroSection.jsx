import React from "react";
import "./HeroSection.scss";

const HeroSection = () => {
  const links = [
    {
      name: "Hit & Generate",
      path: "#randompassword",
    },
  ];

  return (
    <div className="home">
      <div className="max__width home__container">
        {/* Text Section */}
        <div className="home-detail">
          <h1 className="welcome">Unbreakable Security Just One Click Away!</h1>
          <h2>
            Secure Your Digital Identity with the Strong Random Password
            Generator
          </h2>
          <div className="button-group">
            {links.map((link, i) => (
              <a
                href={link.path}
                className={`btn-generate ${
                  i % 2 === 0 ? "btn-dark" : "btn-light"
                }`}
                key={i}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Image Section */}
        <div className="home-img">
          <img
            src="/assets/images/small_screen_vector.svg"
            alt="Secure Password Generator"
            className="img-fluid"
          />
        </div>
      </div>

      {/* Powered By Section */}
      <div className="power">
        <div className="power__flex">
          <p className="flex">AI-Powered, Ultra-Secure</p>
          
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
