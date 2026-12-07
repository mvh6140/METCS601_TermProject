import type { ReactNode } from "react";

interface FormGroup {
    children: ReactNode;
    className?: string;
}

// Component to group together items in a form component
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