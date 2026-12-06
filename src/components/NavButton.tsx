import { useLocation, useNavigate } from "react-router";
import { Button } from "./Button";

interface NavButtonProps {
    to: string;
    label: string;
}

export const NavButton = (props: NavButtonProps) => {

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