import { Link } from "react-router-dom";
import brand from "../config/brand";

const Logo = () => (
  <Link to="/">
    <brand.Logo />
  </Link>
);

export default Logo;
