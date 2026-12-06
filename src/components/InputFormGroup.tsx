import type { ChangeEventHandler } from "react";
import { FormGroup } from "./FormGroup";

interface InputFormGroupProps {
    id: string;
    label: string;
    value?: string;
    onChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
}

export const InputFormGroup = (props: InputFormGroupProps) => {

    return (
        <FormGroup>
            <label>{props.label}</label>
            <input 
                type="text"
                id={props.id}
                value={props.value}
                onChange={props.onChange}
            >
            </input>
            <span></span>
        </FormGroup>
    );
}