import { NavButton } from "../components/NavButton";
import { Navbar } from "./Navbar";

/**
 * The header contains a title and the navbar
 * 
 * @returns The header component
 */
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
                <NavButton label="Photos" to="/photos"/>
            </Navbar>
        </div>
    );
}