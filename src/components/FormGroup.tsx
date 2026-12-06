import type { ReactNode } from "react";

interface FormGroup {
    children: ReactNode;
    className?: string;
}

export const FormGroup = ({ 
    children, 
    className = "form-group-component" 
}: FormGroup) => {
    return (
        <div className={className}>
            {children}
        </div>
    );
}