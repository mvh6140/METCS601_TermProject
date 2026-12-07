import type { ChangeEventHandler } from "react";
import { FormGroup } from "./FormGroup";

interface InputFormGroupProps {
    id: string;
    label: string;
    value?: string;
    errorMessage?: string;
    showError?: boolean
    onChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
}

// form component for text input
export const InputFormGroup = ({
    id,
    label,
    value,
    errorMessage,
    showError = false,
    onChange,
}: InputFormGroupProps) => {

    return (
        <FormGroup className="input-form-group-component">
            <div>
                <label>{label}</label>
                <input 
                    type="text"
                    id={id}
                    value={value}
                    onChange={onChange}
                >
                </input>
            </div>
            <span className={(showError) ? "shown" : ""}>{errorMessage}</span>
        </FormGroup>
    );
}