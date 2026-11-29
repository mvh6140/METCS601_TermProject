import { Button } from "../components/Button";
import { Navbar } from "./Navbar";

export const Header = () => {
    return (
        <div className="header-section">
            <h1 style={{"textAlign": "center"}}>CS601 Term Project</h1>
            <Navbar>
                <Button text="Home" navLink="/"/>
                <Button text="Resume" navLink="/resume"/>
                <Button text="Interests" navLink="/interests"/>
                <Button text="Contact" navLink="/contact"/>
                <Button text="Biography" navLink="/bio"/>
            </Navbar>
        </div>
    );
}