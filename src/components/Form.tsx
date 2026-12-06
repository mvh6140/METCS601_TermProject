import './Form.css';
import type { ReactNode, SubmitEventHandler } from "react";

interface FormProps {
    children: ReactNode;
    onSubmit: SubmitEventHandler<HTMLFormElement>;
    id: string;
    title?: string;
}

export const Form = (props: FormProps) => {
    return (
        <form 
            className="form-component" 
            onSubmit={props.onSubmit} 
            id={props.id}
        >
            {props.title && (
                <h2>{props.title}</h2>
            )}
            {props.children}
        </form>
    );
}