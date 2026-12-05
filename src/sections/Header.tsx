import { NavButton } from "../components/NavButton";
import { Navbar } from "./Navbar";

export const Header = () => {
    return (
        <div className="header-section">
            <div className="title-div">
                <h1>CS601 Term Project</h1>
            </div>
            <Navbar>
                <NavButton label="Home" to="/"/>
                <NavButton label="Resume" to="/resume"/>
                <NavButton label="Interests" to="/interests"/>
                <NavButton label="Contact" to="/contact"/>
                <NavButton label="Photos" to="/photos"/>
            </Navbar>
        </div>
    );
}