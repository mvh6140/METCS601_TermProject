import './Button.css';

interface ButtonProps {
    text: string;
    onClick?: () => void;
    active?: boolean;
};

export const Button = (props: ButtonProps) => {

    const activeClassname = (props.active ?? false) ? "active-button" : ""

    return (
        <button className={`app-button ${activeClassname}`} onClick={props.onClick}>{props.text}</button>
    );
}