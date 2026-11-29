import { useNavigate } from 'react-router';
import './Button.css';

interface ButtonProps {
    text?: string;
    navLink: string;
};

export const Button = (props: ButtonProps) => {

    const navigate = useNavigate();

    return (
        <button className="app-button" onClick={() => navigate(props.navLink)}>{props.text}</button>
    );
}