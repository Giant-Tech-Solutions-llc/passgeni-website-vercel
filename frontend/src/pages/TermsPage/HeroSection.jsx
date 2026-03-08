import React from "react";
import "../../custom/home/_home.scss";
const HeroSection = () => {
  const links = [
    {
      name: "Generate Random Password",
      path: "#generator",
    },
  ];
  return (
    <div className="home">
      <div className="max__width home__container">
        <div className="home-detail">
          <h1 className="welcome">
            Welcome to PassGeni - Your AI Password Generator
          </h1>
          <h2>
            Generate Strong and Secure Passwords with OpenAI-Powered Password
            Generator
          </h2>
          <p>
            Protect Your Online Accounts with AI-Powered Password Generator. No
            More Weak, Forgettable, and Random Passwords. PassGeni's
            cutting-edge OpenAI technology crafts personalized, strong, and
            secure passphrases, redefining online protection.
          </p>
        </div>
        <div className="home-img">
          <img
            src="/assets/images/Security-bro.svg"
            alt="svg"
            className="img-fluid"
          />
        </div>
      </div>
      <div className="power">
        <div className="power__flex">
          <p className="flex">powered By:</p>
          <img src="/assets/images/openAI.svg" alt="openAI" />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
