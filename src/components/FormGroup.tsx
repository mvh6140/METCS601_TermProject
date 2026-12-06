import type { ReactNode } from "react";

interface FormGroup {
    children: ReactNode;
}

export const FormGroup = (props: FormGroup) => {
    return (
        <div className="form-group-component">
            {props.children}
        </div>
    );
}