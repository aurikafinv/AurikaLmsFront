import React from "react";
import logo from "../assets/images/logos/aurika-logo.png";

// The one place for the company's name and logo.
const name = "Aurika";

const brand = {
  name,
  title: `${name} LMS`,
  Logo: () => <img src={logo} alt={name} />,
};

export default brand;
