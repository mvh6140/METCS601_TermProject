import type { HTMLAttributes } from 'react';
import './Dropzone.css';

interface DropzoneProps extends HTMLAttributes<HTMLDivElement> {
    label: string;
}

// custom Dropzone component
export const Dropzone = (props: DropzoneProps) => {
    return (
        <div className="dropzone-area" {...props} >
            <h2>{props.label}</h2>
        </div>
    );
}