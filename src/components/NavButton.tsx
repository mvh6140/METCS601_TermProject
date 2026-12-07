import { useLocation, useNavigate } from "react-router";
import { Button } from "./Button";

interface NavButtonProps {
    to: string;
    label: string;
}

// custom Button that uses the Button component and adds a navlink layer
export const NavButton = (props: NavButtonProps) => {

    // methods to use in the component
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <Button 
            text={props.label} 
            onClick={() => navigate(props.to)} 
            active={location.pathname === props.to}
            className="nav-button"
        />
    );
}