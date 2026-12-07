import './Button.css';

interface ButtonProps {
    text: string;
    onClick?: () => void;
    active?: boolean;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
};

// custom button component that can be easily extended to another component
export const Button = ({ 
    text, 
    onClick, 
    active = false, 
    type = 'button', 
    className = 'app-button',
}: ButtonProps) => {

    const activeClassname = (active) ? "active-button" : ""

    return (
        <button 
            className={`${className} ${activeClassname}`} 
            onClick={onClick} 
            type={type}
        >
            {text}
        </button>
    );
}