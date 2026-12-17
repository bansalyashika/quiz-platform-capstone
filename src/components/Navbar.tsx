import { Button } from "@mui/material";
import { NavLink } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";

const links = [
  { label: "Home", to: "/" },
  { label: "My Quizes", to: "/my-quiz" },
  { label: "Play Quiz", to: "/auth" },
];

export default function Navbar() {
  const fullName = useAppSelector((state) => state.user.fullName);

  return (
    <header className="navbar-qp">
      <nav className="navbar-qp__inner d-flex flex-wrap align-items-center justify-content-between">
        {/* Replace the two spans with <img src={logo} /> once the Figma logo is exported */}
        <NavLink
          to="/"
          className="navbar-qp__brand d-flex align-items-center text-decoration-none"
        >
          <span className="navbar-qp__logo-mark">AI</span>
          <span className="navbar-qp__logo-text">maBetter</span>
        </NavLink>

        <div className="navbar-qp__links d-flex flex-wrap align-items-center gap-1">
          {links.map((link) => (
            <Button
              key={link.label}
              component={NavLink}
              to={link.to}
              end={link.to === "/"}
              className="navbar-qp__link"
            >
              {link.label}
            </Button>
          ))}
          {fullName && <span className="navbar-qp__user">{fullName}</span>}
        </div>
      </nav>
    </header>
  );
}
