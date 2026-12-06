import type { ReactNode, SubmitEventHandler } from "react";

interface FormProps {
    children: ReactNode;
    onSubmit: SubmitEventHandler<HTMLFormElement>;
    id: string;
}

export const Form = (props: FormProps) => {
    return (
        <form 
            className="form-component" 
            onSubmit={props.onSubmit} 
            id={props.id}
        >
            {props.children}
        </form>
    );
}